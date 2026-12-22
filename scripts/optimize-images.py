"""Resize the site's big CMS images (project/activity thumbnails and banners, hero banners,
section backgrounds) to WebP and write src/config/image-manifest.json.

Run this after adding or replacing images in the CMS, then commit public/img/cms and the manifest:
    python scripts/optimize-images.py

The site looks each image URL up in the manifest (src/utils/image-utils.ts). A URL that is not in
the manifest is served from Supabase unchanged, so a new upload still works before this is re-run.
Needs Python 3 with Pillow (pip install pillow). Gallery photos get one 960 px copy; the
full-size original still opens in the photo viewer.
"""
import hashlib, io, json, os, re, sys, urllib.request
from PIL import Image, ImageOps

KEY = "sb_publishable_zBpJVvLrBXI_-CoV28r75w_hSubLVMx"  # public read-only key, as in the site
API = "https://yttnuerixoafmhpdghdm.supabase.co/functions/v1/"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "img", "cms")
MANIFEST = os.path.join(ROOT, "src", "config", "image-manifest.json")
IMG = re.compile(r"^https://[a-z0-9]+\.supabase\.co/storage/v1/object/public/.*\.(jpe?g|png|webp)$", re.I)
THUMB_WIDTHS = [480, 960]   # cards
GALLERY_WIDTHS = [960]        # project gallery photos, also used inside guides
BANNER_WIDTHS = [960, 1600]  # banners, hero images, section backgrounds


def get(url, headers=None):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", **(headers or {})})
    return urllib.request.urlopen(req, timeout=60).read()


def api(fn):
    return json.loads(get(API + fn, {"apiKey": KEY}))


def collect():
    """URL -> list of widths to make. A thumbnail that is also used as a banner gets both sets."""
    want = {}

    def add(url, widths):
        if isinstance(url, str) and IMG.match(url):
            want[url] = sorted(set(want.get(url, [])) | set(widths))

    for row in api("list-all-projects") + api("list-all-activities"):
        add(row.get("thumbnail"), THUMB_WIDTHS)
        add(row.get("banner"), BANNER_WIDTHS)
        for photo in row.get("photos") or []:
            add(photo, GALLERY_WIDTHS)
    for row in api("list-all-hero-banners") + api("list-all-media"):
        for v in row.values():
            add(v, BANNER_WIDTHS)
    return want


def main():
    os.makedirs(OUT, exist_ok=True)
    manifest = {}
    for url, wanted in sorted(collect().items()):
        h = hashlib.sha1(url.encode()).hexdigest()[:12]
        try:
            im = ImageOps.exif_transpose(Image.open(io.BytesIO(get(url))))
        except Exception as e:  # keep going; the original URL still works
            print("skip", url, e)
            continue
        im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
        widths = []
        for w in wanted:
            if w > im.width and widths:
                break
            target = im if w >= im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            final_w = target.width
            if final_w in widths:
                continue
            target.save(os.path.join(OUT, f"{h}-{final_w}.webp"), "WEBP", quality=74, method=6)
            widths.append(final_w)
        manifest[url] = {"id": h, "w": widths}
        print(h, widths, url[-60:])
    with open(MANIFEST, "w", encoding="utf8") as f:
        json.dump(manifest, f, indent=1, sort_keys=True)
    print(len(manifest), "images")


if __name__ == "__main__":
    sys.exit(main())
