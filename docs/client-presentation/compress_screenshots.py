"""
Compress and resize screenshots to reasonable dimensions for PDF embedding.
Desktop: resize to max 1440px wide, quality 80 JPEG
Mobile: resize to max 450px wide, quality 80 JPEG
"""
from PIL import Image
from pathlib import Path

SRC = Path(__file__).parent / "screenshots"
DST = Path(__file__).parent / "screenshots_compressed"
DST.mkdir(exist_ok=True)

DESKTOP_MAX_W = 1440
MOBILE_MAX_W = 450
QUALITY = 82

files = list(SRC.glob("*.png"))
print(f"Compressing {len(files)} screenshots...")

for f in sorted(files):
    with Image.open(f) as img:
        w, h = img.size
        is_mobile = "mobile" in f.name
        max_w = MOBILE_MAX_W if is_mobile else DESKTOP_MAX_W
        
        if w > max_w:
            ratio = max_w / w
            new_w = max_w
            new_h = int(h * ratio)
            img = img.resize((new_w, new_h), Image.LANCZOS)
        
        # Save as JPEG for size
        out_name = f.stem + ".jpg"
        out_path = DST / out_name
        img.convert("RGB").save(out_path, "JPEG", quality=QUALITY, optimize=True)
        
        orig_kb = f.stat().st_size / 1024
        new_kb = out_path.stat().st_size / 1024
        print(f"  {f.name}: {orig_kb:.0f}KB → {new_kb:.0f}KB ({new_kb/orig_kb*100:.0f}%)")

total_orig = sum(f.stat().st_size for f in SRC.glob("*.png")) / 1024 / 1024
total_new = sum(f.stat().st_size for f in DST.glob("*.jpg")) / 1024 / 1024
print(f"\nTotal: {total_orig:.1f}MB → {total_new:.1f}MB")
print(f"Saved to: {DST}")
