# The icon of the Windows app: a horned skull in a hunter's red sight. Own pixel art, 32×32 (and a simpler 16×16), written as icon.png (256) and icon.ico
import sys, os
from PIL import Image
P = {'.': None, 'k': (18, 14, 12), 'd': (34, 27, 24), 'r': (178, 44, 36), 'R': (226, 78, 56), 'b': (236, 226, 196), 'B': (255, 248, 226), 's': (188, 170, 132), 'n': (128, 108, 78), 'h': (112, 76, 44), 'H': (164, 118, 66), 'e': (255, 176, 60)}
L = [  # left half, mirrored
 '......kkkkkkkkkk', '....kkddddddddkr', '...kddddddddddkr', '..kdddddrrrrrrkR', '.kkddrrrddddddkr', '.kHkrrdddddddddd', 'kkHHkddddddddddd', 'kHHHkddddddddddd',
 'kHHhkddddddkkkkk', 'kHHhkkddkkkbbbbb', 'kkHHhkkkkbbBBBBB', 'kdkHHhhkbbBBBBBB', 'kdrkHHhkbBBBBBBB', 'kdrdkkkkbBBBBBBB', 'kdrddddkbbkkkkbB', 'krrddddkbkeekkkb',
 'kRRddddkskkeekkb', 'krrddddknskkkksb', 'kdrdddddknsssssb', 'kdrddddddknssbkk', 'kdrdddddddknssks', 'kddrddddddkknsss', 'kddrdddddddksbsb', '.kddrddddddkskbk',
 '.kddrdddddddksks', '..kddrrdddddkkkk', '..kdddrrrddddddd', '...kddddrrrrrrkR', '....kkdddddddddr', '......kkkkddddkr', '..........kkkkkk', '................']
S = ['...kkkkk', '.kkrrrrk', 'kHkdddkR', 'kHhkkkkd', 'kHHhkbbb', 'kkhkbBBB', 'krdkbBBB', 'krdkbkkb', 'kRdkskes', 'krddkssb', 'krddkksk', 'kkrddksb', '.kkrdkkk', '..kkrrrk', '....kkkk', '........']
def pic(rows):
    n = len(rows); im = Image.new('RGBA', (n, n), (0, 0, 0, 0))
    for y, r in enumerate(rows):
        r = r + r[::-1]
        for x, c in enumerate(r):
            if P[c]: im.putpixel((x, y), P[c] + (255,))
    return im
out = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__)); big, small = pic(L), pic(S)
big.resize((256, 256), 0).save(out + '/icon.png')
sizes = [(16, small.resize((16, 16), 0)), (32, big), (48, small.resize((48, 48), 0)), (64, big.resize((64, 64), 0)), (128, big.resize((128, 128), 0)), (256, big.resize((256, 256), 0))]
sizes[-1][1].save(out + '/icon.ico', format='ICO', append_images=[i for _, i in sizes[:-1]], sizes=[(n, n) for n, _ in sizes])
