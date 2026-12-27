// All that the page may ask of the app: quit, full screen, and on the first picture the state of the update
const { contextBridge, ipcRenderer } = require('electron');
if (location.protocol === 'app:') contextBridge.exposeInMainWorld('BGH_APP', {
  quit: () => ipcRenderer.send('quit'), full: toggle => ipcRenderer.invoke('full', !!toggle), onFull: f => { ipcRenderer.on('full', (e, on) => f(!!on)); },
  onSplash: f => { ipcRenderer.on('splash', (e, text, k, canSkip) => f(String(text), +k, !!canSkip)); }, skip: () => ipcRenderer.send('skip')
});
