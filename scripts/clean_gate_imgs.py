import sys
from pathlib import Path
from PIL import Image
import numpy as np

year = sys.argv[1] if len(sys.argv) > 1 else "2026"
folder = Path(rf"D:\Website\GeoTopia\public\pyq\assets\gate\{year}")

if not folder.exists():
    raise SystemExit(f"Folder not found: {folder}")

files = list(folder.glob("*.png"))
if not files:
    raise SystemExit(f"No .png files found in {folder}")

for p in files:
    arr = np.array(Image.open(p).convert("RGB"))
    # Push faint gray PDF watermark (R,G,B all > 205) to pure white
    watermark_mask = (arr[:, :, 0] > 205) & (arr[:, :, 1] > 205) & (arr[:, :, 2] > 205)
    arr[watermark_mask] = 255
    Image.fromarray(arr).save(p.with_suffix(".webp"), format="WEBP", quality=90, method=6)
    p.unlink()  # comment this out on your first test run if you want to inspect before deleting .png

print(f"Cleaned & converted {len(files)} images in {folder}")
