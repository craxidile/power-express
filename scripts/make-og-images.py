"""Social share images (1200x630 JPG) from the site's own photos.

LinkedIn, LINE, Facebook and AI/search previews want a wide JPG well under 5 MB; the CMS
originals are several MB and the resized copies are WebP. For every photo that a page uses
as its lead image this writes public/img/og/<id>.jpg (id from src/config/image-manifest.json),
plus default.jpg (home hero) for pages without a photo. scripts/prerender.js picks them up.
Run after scripts/optimize-images.py when projects or activities are added:
    python scripts/make-og-images.py
"""
import json, os, urllib.request
from PIL import Image, ImageOps

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
API = 'https://yttnuerixoafmhpdghdm.supabase.co/functions/v1/'
KEY = 'sb_publishable_zBpJVvLrBXI_-CoV28r75w_hSubLVMx'  # public, same as the site
OUT = os.path.join(ROOT, 'public', 'img', 'og')
SIZE = (1200, 630)


def load(name):
    req = urllib.request.Request(API + name, headers={'apiKey': KEY, 'User-Agent': 'Mozilla/5.0'})
    return json.load(urllib.request.urlopen(req, timeout=60))


def cfg(name):
    with open(os.path.join(ROOT, 'src', 'config', name), encoding='utf8') as f:
        return json.load(f)


logo = Image.open(os.path.join(ROOT, 'public', 'logo-light.png')).convert('RGBA')
logo = logo.resize((300, round(300 * logo.height / logo.width)), Image.LANCZOS)
shade = Image.new('L', (1, 630))
for y in range(630):
    shade.putpixel((0, y), max(0, int((y - 380) / 250 * 215)))
shade = shade.resize(SIZE)


def make(src, dst):
    im = ImageOps.fit(Image.open(src).convert('RGB'), SIZE, Image.LANCZOS)
    im.paste(Image.new('RGB', SIZE, (15, 26, 18)), (0, 0), shade)
    im.paste(logo, (48, 630 - logo.height - 40), logo)
    im.save(dst, quality=82, optimize=True, progressive=True)


os.makedirs(OUT, exist_ok=True)
make(os.path.join(ROOT, 'public', 'img', 'hero-1707.webp'), os.path.join(OUT, 'default.jpg'))

projects, activities = load('list-all-projects'), load('list-all-activities')
by_id = {int(p['id']): p for p in projects}
urls = {r.get('banner') or r.get('thumbnail') for r in projects + activities}
for g in cfg('guides.json'):
    for ph in [g.get('hero')] + [s.get('photo') for s in g['text']['th']['sections']]:
        pr = ph and by_id.get(ph['project'])
        if not pr:
            continue
        i = ph.get('index', 'banner')
        urls.add((pr.get('banner') or pr['thumbnail']) if i == 'banner' else (pr.get('photos') or [])[i])

manifest, n = cfg('image-manifest.json'), 0
for u in filter(None, urls):
    e = manifest.get(u)
    if not e:
        print('not in image-manifest.json, skipped:', u)
        continue
    make(os.path.join(ROOT, 'public', 'img', 'cms', f"{e['id']}-{e['w'][-1]}.webp"), os.path.join(OUT, f"{e['id']}.jpg"))
    n += 1
print('wrote', n + 1, 'images')
