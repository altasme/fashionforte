"""Resize client-supplied photos into responsive WebP sets for the preview.

Usage: python3 -I scripts/process-images.py <source_dir>
Writes public/images/photos/<id>-<width>.webp and src/content/images.generated.json.
Crops are fractions of the source (left, top, right, bottom).
"""
import json, os, sys
from PIL import Image

SRC = sys.argv[1]
OUT = "public/images/photos"
WIDTHS = [480, 800, 1200, 1800]

PHOTOS = {
    "look-white-walk":   ("DSC_4577.webp", None),
    "look-white-detail": ("DSC_4602.webp", None),
    "look-denim-walk":   ("_MG_7467.webp", None),
    "look-white-trio":   ("_MG_7356.webp", None),
    "look-menswear":     ("_MG_7450.webp", None),
    "bow-flowers":       ("DSC_4654.webp", None),
    "lineup":            ("DSC_4791.webp", None),
    "finale":            ("_MG_0437.webp", None),
    "models-walk":       ("DSC_4590.webp", None),
    "designer-sash":     ("DSC_8109.webp", None),
    "hall-full":         ("481092280_2007642186413570_6845577568562170523_n.webp", None),
    "hall-runway":       ("491385233_2053182551859533_6843329706274628338_n.webp", None),
    "hall-blue":         ("715398077_2398174864026965_3392479988289694501_n.webp", None),
    "rehearsal":         ("712963645_2397115034132948_4207222827924908473_n.webp", None),
    "stage-lineup":      ("485359748_2026723024505486_4934918369462941624_n.webp", None),
    "founder":           ("NARDIE PRESA 2.webp", (260/4480, 260/6720, 4200/4480, 6000/6720)),
    "founder-director":  ("NARDIE PRESA AND AUDIE ESPINO.webp", None),
    "programme-1983":    ("104212073_871296373381496_6689657106647156476_n.webp", None),
    "early-navy":        ("608081622_2268653673645752_1801072955239872741_n.webp", None),
    "early-purple":      ("481472176_2013085892535866_5358374915264057554_n.webp", None),
    "editor":            ("VLADIMIR ESTOCADO PICTURE MARKETING PR FASHION FORTE .webp", None),
    "walk-far":          ("DSC_4586.webp", None),
    "walk-near":         ("DSC_4593.webp", None),
    "walk-close":        ("DSC_4603.webp", None),
    "bow-close":         ("DSC_4680.webp", None),
    "portrait-drape":    ("DSC_7951.webp", None),
    "portrait-sheer":    ("DSC_7970.webp", None),
    "portrait-trio":     ("DSC_8033.webp", None),
    "portrait-barong":   ("DSC_8049.webp", None),
    "portrait-pina":     ("DSC_8072.webp", None),
    "portrait-duo":      ("DSC_8138.webp", None),
    "house-dark":        ("481449656_2007640113080444_3763362455520925854_n.webp", None),
    "hall-wide":         ("481912028_2007642199746902_2743502202939898506_n.webp", None),
    "crowd":             ("482324093_2017540425423746_7853728796930945953_n.webp", None),
    "stage-set":         ("IMG_7063.webp", None),
    "cast-group":        ("488850463_2040112906499831_2092346152008368287_n.webp", None),
    "designers-backdrop":("481770098_2013860069125115_248368365338849717_n.webp", None),
    "bouquets-group":    ("488526122_2040112883166500_4767144659155384355_n.webp", None),
    "finale-line":       ("491889087_2053183065192815_7678344567951430847_n.webp", None),
    "curtain-call-2":    ("_MG_0438.webp", None),
    "woven-gown":        ("604722539_2263056987538754_7731507425238092475_n.webp", (0.16, 0.045, 0.84, 0.955)),
}

os.makedirs(OUT, exist_ok=True)
manifest = {}
for pid, (fname, crop) in PHOTOS.items():
    im = Image.open(os.path.join(SRC, fname)).convert("RGB")
    if crop:
        w, h = im.size
        im = im.crop((int(crop[0]*w), int(crop[1]*h), int(crop[2]*w), int(crop[3]*h)))
    widths = [w for w in WIDTHS if w < im.width] + ([min(im.width, WIDTHS[-1])] if im.width <= WIDTHS[-1] else [])
    widths = sorted(set(widths)) or [im.width]
    for w in widths:
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(f"{OUT}/{pid}-{w}.webp", "WEBP", quality=74, method=6)
    manifest[pid] = {"src": fname, "width": im.width, "height": im.height, "widths": widths}
    print(pid, im.size, widths)

with open("src/content/images.generated.json", "w") as f:
    json.dump(manifest, f, indent=1)
