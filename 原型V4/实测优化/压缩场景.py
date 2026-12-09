import base64
import io
import json
from pathlib import Path

from PIL import Image, ImageOps

folder = Path(__file__).resolve().parent
names = ["原创桌面示意.png", "AI 电竞改造样例.png"]
assets = {}
for name in names:
    with Image.open(folder.parent / name) as source:
        image = ImageOps.exif_transpose(source).convert("RGB")
        image.thumbnail((1280, 1500), Image.Resampling.LANCZOS)
        buffer = io.BytesIO()
        image.save(buffer, "WEBP", quality=86, method=6)
        assets[name] = "data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode("ascii")
(folder / "压缩图像.json").write_text(json.dumps(assets, ensure_ascii=False), encoding="utf-8")
