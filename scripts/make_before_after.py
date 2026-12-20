"""Create 'before' (raw, unedited) version of the clean product photo."""
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw
import random

random.seed(42)
after = Image.open("/tmp/sneaker_after.png").convert("RGB")
w, h = after.size
after = after.resize((1200, 686), Image.LANCZOS)
w, h = after.size

# --- BEFORE: raw warehouse shot look ---
before = after.copy()
# dull, warm-yellowish cast like unedited camera JPG
r, g, b = before.split()
r = r.point(lambda v: min(255, int(v * 1.10)))
g = g.point(lambda v: int(v * 1.02))
b = b.point(lambda v: int(v * 0.82))
before = Image.merge("RGB", (r, g, b))
# gray-ish background instead of pure white
before = before.point(lambda v: min(255, int(v * 0.86))) if False else before
overlay = Image.new("RGB", before.size, (168, 162, 155))
before = Image.blend(before, overlay, 0.16)
# slight blur + noise
before = before.filter(ImageFilter.GaussianBlur(1.2))
noise = Image.effect_noise((w, h), 22).convert("L")
before = Image.composite(before, Image.merge("RGB", (noise, noise, noise)), Image.new("L", (w, h), 0)) if False else before
import numpy as np
arr = np.array(before).astype(np.int16)
noise_arr = (np.random.default_rng(42).integers(-14, 14, arr.shape)).astype(np.int16)
arr = np.clip(arr + noise_arr, 0, 255).astype(np.uint8)
before = Image.fromarray(arr)
# vignette
vig = Image.new("L", (w, h), 0)
d = ImageDraw.Draw(vig)
for i in range(60):
    d.ellipse([-i*6, -i*6, w + i*6, h + i*6], fill=int(i * 1.1))
black = Image.new("RGB", (w, h), (30, 30, 30))
before = Image.composite(black, before, vig)

# --- AFTER: crisp clean version ---
after_final = after.filter(ImageFilter.UnsharpMask(radius=2, percent=110, threshold=2))
after_final = ImageEnhance.Color(after_final).enhance(1.06)
after_final = ImageEnhance.Contrast(after_final).enhance(1.05)

before.save("/home/z/my-project/rhasan-studio/public/images/studio-before.jpg", quality=86)
after_final.save("/home/z/my-project/rhasan-studio/public/images/studio-after.jpg", quality=88)
print("saved", before.size, after_final.size)
