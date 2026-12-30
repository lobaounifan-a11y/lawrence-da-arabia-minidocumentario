"""Procedural textures (original): film grain, parchment, wood desk, paper."""
import numpy as np, os
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter, zoom
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = f"{R}/public/img/tex"; os.makedirs(O, exist_ok=True)
rng = np.random.default_rng(3)
def fbm(h, w, octaves=6, base=4):
    out = np.zeros((h, w))
    for o in range(octaves):
        s = base * 2**o; n = rng.normal(0, 1, (s * h // w + 2, s + 2))
        out += zoom(n, (h / n.shape[0], w / n.shape[1]), order=3)[:h, :w] / 2**o
    return (out - out.min()) / (out.max() - out.min())
for i in range(4):
    g = rng.normal(128, 40, (512, 512)).clip(0, 255).astype(np.uint8)
    a = np.full((512, 512), 34, np.uint8)
    Image.fromarray(np.dstack([g, g, g, a])).save(f"{O}/grao_{i}.png")
H, W = 1080, 1920
n = fbm(H, W); d = gaussian_filter(rng.normal(0, 1, (H, W)), 1.2)
base = np.array([226, 205, 160]); dark = np.array([150, 112, 66])
k = (0.55*n + 0.08*d)[..., None]
yy, xx = np.mgrid[0:H, 0:W]; vig = (((xx/W-0.5)**2 + (yy/H-0.5)**2)**0.5)[..., None]
img = base*(1-k*0.55) + dark*(k*0.55); img = img*(1 - vig*0.55)
spots = gaussian_filter((rng.random((H, W)) > 0.9993).astype(float), 6) * 300
img -= spots[..., None]*np.array([0.4, 0.5, 0.7])
Image.fromarray(img.clip(0, 255).astype(np.uint8)).save(f"{O}/pergaminho.jpg", quality=90)
# wood desk
n2 = fbm(H, W, 5, 3); stripes = np.sin(yy/H*90 + n2*14 + np.sin(xx/W*3)*2)
w1 = np.array([92, 54, 30]); w2 = np.array([52, 28, 14])
kk = (0.5+0.5*stripes)[..., None]*0.6 + n2[..., None]*0.4
wood = w1*(1-kk) + w2*kk + gaussian_filter(rng.normal(0, 6, (H, W)), (0.5, 4))[..., None]
Image.fromarray(wood.clip(0, 255).astype(np.uint8)).save(f"{O}/mesa.jpg", quality=88)
# paper (document)
p = fbm(1100, 800, 5, 4); pp = np.array([238, 228, 205])*(1-p[..., None]*0.12) - gaussian_filter(rng.normal(0, 4, (1100, 800)), 0.8)[..., None]
Image.fromarray(pp.clip(0, 255).astype(np.uint8)).save(f"{O}/papel.jpg", quality=90)
print("ok")
