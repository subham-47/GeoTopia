import sys
from pathlib import Path
from PIL import Image
import numpy as np

args = [a for a in sys.argv[1:] if not a.startswith("--")]
flags = {a for a in sys.argv[1:] if a.startswith("--")}

year = args[0] if args else "2025"
apply_changes = "--apply" in flags
delete_orig = "--delete-orig" in flags

# Raise (e.g. 200-210) if light-gray sectors like q05 wash out;
# lower (e.g. 175) if faint "GATE 2025" text remains.
GRAY_THRESH = 185

folder = Path(rf"D:\Website\GeoTopia\public\pyq\assets\gate\{year}")
if not folder.exists():
    raise SystemExit(f"Folder not found: {folder}")

# Prefer .png over .webp if both exist for the same diagram name
by_stem = {}
for p in sorted(folder.glob("*.webp")) + sorted(folder.glob("*.png")):
    by_stem[p.stem] = p
files = sorted(by_stem.values(), key=lambda x: x.name)

if not files:
    raise SystemExit(f"No .png or .webp files found in {folder}")

out_dir = folder if apply_changes else folder / "_preview"
out_dir.mkdir(exist_ok=True)

for p in files:
    rgba = Image.open(p).convert("RGBA")
    bg = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
    arr = np.array(Image.alpha_composite(bg, rgba).convert("RGB"))

    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)

    cmax = np.maximum(np.maximum(r, g), b)
    cmin = np.minimum(np.minimum(r, g), b)
    sat = cmax - cmin
    luma = 0.299 * r + 0.587 * g + 0.114 * b

    # 1. Light neutral gray watermark ("GATE 2025" text)
    light_gray = (cmin > GRAY_THRESH) & (sat <= 20)

    # 2. Pale yellow & pale green seal/arc watermark
    pale_yg = (luma > 205) & (g >= r - 15) & (g >= b) & (cmin > 165) & (sat <= 95)

    # 3. Very bright near-white fringe
    near_white = cmin > 230

    arr[light_gray | pale_yg | near_white] = 255

    out_path = out_dir / p.with_suffix(".webp").name
    Image.fromarray(arr).save(out_path, format="WEBP", quality=90, method=6)

    if apply_changes and delete_orig and p.suffix.lower() == ".png":
        p.unlink()

mode = "APPLIED" if apply_changes else "PREVIEW (_preview folder)"
print(f"{mode}: cleaned {len(files)} image(s) -> {out_dir}")
