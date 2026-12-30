"""Cut logo and avatars from the reference image, removing only the white background connected
to the image border (faces and lettering are left untouched)."""
import numpy as np, os
from PIL import Image, ImageFilter
from scipy import ndimage
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im = Image.open(f"{R}/assets/img/referencia_original.jpg").convert("RGB")
print(im.size)
def cut(box, name, thr=236, pad=0):
    c = np.asarray(im.crop(box)).astype(np.int16)
    white = (c.min(axis=2) >= thr)
    lab, n = ndimage.label(white)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(border))
    alpha = (~bg).astype(np.float32)
    # soft edge: grow/blur slightly, use whiteness for anti-aliasing at the boundary
    edge = ndimage.binary_dilation(bg, iterations=2) & ~bg
    wness = (c.min(axis=2) - 180) / 75.0
    alpha[edge] = np.clip(1 - wness[edge], 0, 1)
    a = Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    out = Image.fromarray(c.astype(np.uint8)).convert("RGBA"); out.putalpha(a)
    bb = out.getbbox(); out = out.crop(bb)
    out.save(f"{R}/public/img/{name}.png"); print(name, out.size)
cut((520, 95, 1545, 440), "logo_maisgeo")
cut((370, 480, 905, 1050), "lobao", 240)
cut((1190, 465, 1760, 1068), "rocha", 240)
# logo mark (circle only) for small badges
cut((520, 95, 870, 440), "logo_circulo")
