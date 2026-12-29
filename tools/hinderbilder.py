# Lägger ihop bilderna till hyllan i banbyggaren: python3 tools/hinderbilder.py bild1.png bild2.png ...
import sys; from PIL import Image
L = sys.argv[1:]; S = Image.new('RGB', (8 * 176, 6 * 132), (223, 230, 210))
for i, f in enumerate(L):
    im = Image.open(f).convert('RGB'); w, h = im.size; stor = any(k in f for k in ['kvarn', 'yxa', 'press', 'tornado', 'lucka', 'vulkan', 'plata', 'vagor', 'maskhal', 'ror', 'kulle', 'grop', 'magnet', 'tag', 'skiva', 'karusell', 'band', 'grav', '_is']); cw = w * (.72 if stor else .46); ch = cw * .75; cx, cy = w * .52, h * (.47 if stor else .515)
    S.paste(im.crop((int(cx - cw / 2), int(cy - ch / 2), int(cx + cw / 2), int(cy + ch / 2))).resize((176, 132), Image.LANCZOS), (i % 8 * 176, i // 8 * 132))
S.save('public/assets/hinder.webp', quality=84, method=6)
