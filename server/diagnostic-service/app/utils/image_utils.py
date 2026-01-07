import base64
from io import BytesIO
from typing import Optional

from PIL import Image


def decode_base64_image(data: str) -> Optional[Image.Image]:
    try:
        header, _, b64data = data.partition(",")
        raw = base64.b64decode(b64data or data)
        buf = BytesIO(raw)
        img = Image.open(buf)
        return img
    except Exception:
        return None
