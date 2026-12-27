// Big Game Hunters as its own app: one window, the same page as dev.html, newest version from GitHub at every start.
// The page has no access to the computer: sandboxed, no node, and only the four small functions of preload.js.
const { app, BrowserWindow, protocol, net, shell, ipcMain, Menu, session, screen } = require('electron');
const fs = require('fs'), path = require('path'), crypto = require('crypto');

const TEST = app.isPackaged ? {} : process.env; // only the unpacked app of a developer listens to these
const REPO = TEST.BGH_REPO || 'https://raw.githubusercontent.com/oapk32/bgh-65422ddaccfc/main/'; // build.json + dev.html
const ORIGIN = 'app://game', T_CHECK = 5000, T_STALL = 12000;
const sha = b => crypto.createHash('sha256').update(b).digest('hex');

protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);
for (const [k, v] of [['autoplay-policy', 'no-user-gesture-required'], ['disable-renderer-backgrounding'], ['disable-background-timer-throttling'], ['disable-backgrounding-occluded-windows'], ['force_high_performance_gpu'], ['disable-component-update']]) v ? app.commandLine.appendSwitch(k, v) : app.commandLine.appendSwitch(k); // a host who switches to another window must not stop the game of the others
if (TEST.BGH_DATA) app.setPath('userData', TEST.BGH_DATA);

let win = null, page = null, skip = null;

// ---------- the two copies of the game: the one inside the app and the newest one downloaded ----------
const HOME = () => path.join(app.getPath('userData'), 'game'), BUNDLE = path.join(__dirname, 'game');
function load(dir) { try { const i = JSON.parse(fs.readFileSync(path.join(dir, 'build.json'), 'utf8')), b = fs.readFileSync(path.join(dir, 'dev.html')); return sha(b) === i.sha256 ? { ...i, html: b } : null; } catch (e) { return null; } }
function mine() { const a = load(BUNDLE), b = load(HOME()); return !b ? a : !a ? b : b.build >= a.build ? b : a; }

const say = (text, k = -1, canSkip = false) => { if (win && !win.isDestroyed()) win.webContents.send('splash', text, k, canSkip); };
async function newest(have) {
  const stop = new AbortController(); skip = () => stop.abort(); let t = setTimeout(() => stop.abort(), T_CHECK);
  try {
    say('Looking for a new version'); const r = await net.fetch(REPO + 'build.json', { cache: 'no-store', signal: stop.signal }); if (!r.ok) return null; const i = await r.json(); clearTimeout(t);
    if (!(i.build >= have.build) || i.sha256 === have.sha256 || !/^[0-9a-f]{64}$/.test(i.sha256) || !(i.size > 1e5 && i.size < 2e8)) return null;
    const alive = () => { clearTimeout(t); t = setTimeout(() => stop.abort(), T_STALL); }; alive(); // gives up only when nothing arrives, not on a slow line
    const q = await net.fetch(REPO + 'dev.html?' + i.sha256.slice(0, 12), { cache: 'no-store', signal: stop.signal }); if (!q.ok) return null; const parts = []; let n = 0;
    for await (const c of q.body) { parts.push(Buffer.from(c)); n += c.length; if (n > i.size) return null; alive(); say('Downloading ' + i.name, n / i.size, true); }
    const html = Buffer.concat(parts); if (sha(html) !== i.sha256) return null; // half a file, or GitHub still serves the old one: next time
    const d = HOME(); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'dev.tmp'), html); fs.rmSync(path.join(d, 'build.json'), { force: true }); fs.renameSync(path.join(d, 'dev.tmp'), path.join(d, 'dev.html')); fs.writeFileSync(path.join(d, 'build.json'), JSON.stringify(i)); return { ...i, html };
  } catch (e) { return null; } finally { clearTimeout(t); skip = null; }
}

function serve(req) {
  const u = new URL(req.url), send = (b, type) => new Response(b, { headers: { 'content-type': type, 'cache-control': 'no-store' } }); if (u.host !== 'game') return new Response('', { status: 404 });
  if (u.pathname === '/' && page) return send(page.html, 'text/html; charset=utf-8');
  if (u.pathname === '/splash') return send(fs.readFileSync(path.join(__dirname, 'splash.html')), 'text/html; charset=utf-8');
  if (u.pathname === '/icon.png') return send(fs.readFileSync(path.join(__dirname, 'icon.png')), 'image/png');
  return new Response('', { status: 404 });
}

// ---------- window ----------
const PLACE = () => path.join(app.getPath('userData'), 'window.json');
function place() { try { const p = JSON.parse(fs.readFileSync(PLACE(), 'utf8')), b = p.bounds; if (b && screen.getAllDisplays().some(d => b.x < d.bounds.x + d.bounds.width - 80 && b.x + b.width > d.bounds.x + 80 && b.y >= d.bounds.y - 20 && b.y < d.bounds.y + d.bounds.height - 80)) return p; } catch (e) {} return { max: true, full: false }; }
function keepPlace() { if (!win || win.isDestroyed()) return; try { fs.writeFileSync(PLACE(), JSON.stringify({ bounds: win.getNormalBounds(), max: win.isMaximized(), full: win.isFullScreen() })); } catch (e) {} }
function full(toggle) { if (!win) return false; if (toggle) { const on = !win.isFullScreen(); win.setFullScreen(on); return on; } return win.isFullScreen(); }

async function start() {
  protocol.handle('app', serve); Menu.setApplicationMenu(null); // no menu, so Ctrl+W, Ctrl+R and the like stay ordinary game keys
  const OK = new Set(['fullscreen', 'pointerLock', 'clipboard-sanitized-write', 'clipboard-read']); session.defaultSession.setPermissionRequestHandler((w, p, cb) => cb(OK.has(p))); session.defaultSession.setPermissionCheckHandler((w, p) => OK.has(p));
  const p = place(); win = new BrowserWindow({ width: 1280, height: 760, minWidth: 820, minHeight: 520, ...(p.bounds || {}), show: false, backgroundColor: '#0b0f0d', title: 'Big Game Hunters', icon: path.join(__dirname, 'icon.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: true, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false, spellcheck: false } });
  if (p.max) win.maximize(); if (p.full) win.setFullScreen(true);
  const W = win.webContents, inside = u => u === ORIGIN + '/' || u.startsWith(ORIGIN + '/');
  W.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; }); W.on('will-navigate', (e, url) => { if (!inside(url)) { e.preventDefault(); if (/^https:\/\//.test(url)) shell.openExternal(url); } });
  W.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && !i.isAutoRepeat && (i.key === 'F11' || (i.key === 'Enter' && i.alt))) { full(true); e.preventDefault(); } });
  W.on('render-process-gone', (e, d) => { if (d.reason !== 'clean-exit' && !win.isDestroyed()) W.reload(); });
  for (const n of ['enter-full-screen', 'leave-full-screen']) win.on(n, () => W.send('full', win.isFullScreen())); win.on('page-title-updated', e => e.preventDefault()); win.on('close', () => { keepPlace(); session.defaultSession.flushStorageData(); }); win.on('closed', () => { win = null; });
  win.once('ready-to-show', () => win && win.show());
  await win.loadURL(ORIGIN + '/splash'); const have = mine(); if (!have) { say('The game file is damaged. Please install the app again.'); return; }
  page = (await newest(have)) || have; if (win) { say('Starting ' + page.name); await win.loadURL(ORIGIN + '/').catch(() => {}); if (win) win.focus(); }
}

const fromGame = e => { try { return new URL(e.senderFrame.url).host === 'game'; } catch (x) { return false; } };
ipcMain.handle('full', (e, t) => fromGame(e) && full(!!t)); ipcMain.on('quit', e => { if (fromGame(e) && win) win.close(); }); ipcMain.on('skip', e => { if (fromGame(e) && skip) skip(); });

if (!app.requestSingleInstanceLock()) app.quit();
else { app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } }); app.whenReady().then(start); app.on('window-all-closed', () => app.quit()); }
