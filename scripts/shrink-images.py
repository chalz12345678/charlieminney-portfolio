# Run after adding photos: /usr/local/bin/python3 scripts/shrink-images.py public/images
import sys, pathlib
from PIL import Image, ImageOps
root = pathlib.Path(sys.argv[1])
before = after = 0
for f in sorted(root.glob('*/*.jp*g')) + sorted(root.glob('*/*.png')):
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    before += f.stat().st_size
    for w in (640, 1200):
        out = f.with_name(f'{f.stem}-{w}.webp')
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(out, 'WEBP', quality=78, method=6)
        if w == 1200: after += out.stat().st_size
print(f'full jpgs {before/1e6:.1f} MB -> 1200 webp {after/1e6:.1f} MB')
