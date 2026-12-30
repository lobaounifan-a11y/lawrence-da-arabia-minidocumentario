"""Original procedural soundtrack + SFX for the documentary (no third-party audio).
Music follows the scene moods from src/timeline.json and is ducked under the narration."""
import json, os, numpy as np, soundfile as sf
from numpy.random import default_rng
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100; rng = default_rng(7)
TL = json.load(open(f"{R}/src/timeline.json")); TOTAL = TL["total"]
OUT = f"{R}/public/audio"; os.makedirs(f"{OUT}/sfx", exist_ok=True); os.makedirs(f"{OUT}/musica", exist_ok=True)
N = int(TOTAL * SR) + SR
def t_(d): return np.arange(int(d * SR)) / SR
def env(n, a=0.01, r=0.3):
    e = np.ones(n); na = max(1, int(a*SR)); nr = max(1, min(n-na, int(r*SR)))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def lp(x, fc):  # one-pole lowpass (vectorised via filtfilt-ish iir using cumulative approach)
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(2, fc, 'low', fs=SR, output='sos'), x)
def hp(x, fc):
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(2, fc, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi):
    from scipy.signal import butter, sosfilt
    return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def pad(freqs, d, bright=1200, det=0.004):
    t = t_(d); x = np.zeros_like(t)
    for f in freqs:
        for dd in (-det, 0, det):
            ph = rng.uniform(0, 6.28)
            x += np.sign(np.sin(2*np.pi*f*(1+dd)*t + ph)) * 0.25 + np.sin(2*np.pi*f*(1+dd)*t + ph)
    x = lp(x, bright); x /= (np.max(np.abs(x)) + 1e-9)
    return x * env(len(t), min(2.5, d/3), min(3, d/3))
def pluck(f, d=1.6, damp=0.996):  # Karplus-Strong oud-like
    n = int(d*SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = damp * 0.5 * (buf[i % p] + buf[(i+1) % p])
    return lp(out, 3500) * env(n, 0.002, 0.4)
def drum(d=0.9, f0=70, noise=0.25):
    t = t_(d); f = f0 * (1 + 1.5*np.exp(-t*30)); ph = 2*np.pi*np.cumsum(f)/SR
    x = np.sin(ph) * np.exp(-t*5) + noise * lp(rng.normal(0, 1, len(t)), 900) * np.exp(-t*18)
    return x
def piano(f, d=3.0):
    t = t_(d); x = sum(np.sin(2*np.pi*f*k*t) * (0.6**(k-1)) * np.exp(-t*(1.2+k*0.6)) for k in range(1, 5))
    return x * env(len(t), 0.005, 0.3)
def add(buf, x, at, g=1.0):
    i = int(at*SR); j = min(len(buf), i+len(x));
    if j > i: buf[i:j] += x[:j-i] * g
music = np.zeros((N, 2))
def addst(x, at, g=1.0, pan=0.0):
    add(music[:, 0], x, at, g*(1-pan)*0.8 if pan > 0 else g*0.8 + 0*pan)
    add(music[:, 1], x, at, g*(1+pan)*0.8 if pan < 0 else g*0.8)
S = {s["id"]: s for s in TL["scenes"]}
HIJAZ = [62, 63, 66, 67, 69, 70, 72, 74]  # D hijaz
# --- Scene 1: epic & mysterious (drone D + oud motif + swell)
s = S["s1"]; a, d = s["start"], s["dur"]
addst(pad([midi(38), midi(45), midi(50)], d+2, 700), a, 0.55)
mot = [62, 63, 66, 67, 69, 67, 66, 63, 62]
for i, m in enumerate(mot): addst(pluck(midi(m - 12 + 12), 1.8), a+2.0 + i*0.62 + (0.3 if i > 4 else 0), 0.30, (-0.3 if i % 2 else 0.3))
for k in range(6): addst(drum(1.2, 55), a + 0.5 + k*4.4, 0.55)
addst(pad([midi(50), midi(57), midi(62), midi(66)], 6, 2500), a + d - 7.0, 0.45)  # title swell
# --- Scene 2/3: documentary instrumental (pulse + pads, Dm - Bb - C - A)
for sid in ("s2", "s3"):
    s = S[sid]; a, d = s["start"], s["dur"]; chords = [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]]
    seg = 6.0; nseg = int(np.ceil(d / seg))
    for i in range(nseg):
        c = chords[i % 4]; addst(pad([midi(n) for n in c] + [midi(c[0]-12)], seg+2.5, 1400), a + i*seg, 0.32)
        for b in range(int(seg / 0.75)):
            addst(drum(0.5, 90, 0.4), a + i*seg + b*0.75, 0.12 if b % 2 else 0.2)
        if sid == "s3":
            for j, m in enumerate([HIJAZ[(i*3+j) % 8] for j in range(4)]): addst(pluck(midi(m), 1.4), a + i*seg + j*1.5 + 0.2, 0.14, 0.4)
# --- Scene 4: rising suspense (low pulse, ticking, tremolo cluster)
s = S["s4"]; a, d = s["start"], s["dur"]
addst(pad([midi(26), midi(33)], d+1, 300), a, 0.7)
nb = int(d / 0.5)
for b in range(nb):
    tt = a + b*0.5; prog = b / nb
    addst(drum(0.4, 48, 0.1), tt, 0.25 + 0.3*prog if b % 2 == 0 else 0.0)
    tick = hp(rng.normal(0, 1, int(0.02*SR)), 3000) * np.exp(-t_(0.02)*200); addst(tick, tt + 0.25, 0.08)
tr = t_(d); trem = (np.sin(2*np.pi*midi(75)*tr) + np.sin(2*np.pi*midi(76)*tr)) * (0.5+0.5*np.sin(2*np.pi*7*tr)) * np.linspace(0, 1, len(tr))**2
addst(lp(trem, 4000), a, 0.06)
# --- Scene 5: tension continues, softer (minor 2nd piano motifs)
s = S["s5"]; a, d = s["start"], s["dur"]
addst(pad([midi(38), midi(45), midi(51)], d+1, 600), a, 0.45)
for i in range(int(d / 2.4)):
    addst(piano(midi([62, 63, 62, 58][i % 4]), 3), a + i*2.4, 0.18, -0.3)
    addst(drum(0.6, 60, 0.1), a + i*2.4, 0.18)
# --- Scene 6: dramatic tension (ostinato + building)
s = S["s6"]; a, d = s["start"], s["dur"]
seq = [50, 50, 53, 50, 51, 50, 48, 50]
for i in range(int(d / 0.3)):
    prog = i * 0.3 / d
    addst(lp(pluck(midi(seq[i % 8] - 12), 0.5, 0.99), 1800), a + i*0.3, 0.16 + 0.12*prog)
for i in range(int(d / 4.8)):
    addst(pad([midi(38), midi(45), midi(50)] if i % 2 == 0 else [midi(34), midi(41), midi(46)], 6.5, 900), a + i*4.8, 0.4)
    addst(drum(1.4, 45, 0.3), a + i*4.8, 0.5)
# --- Scene 7: reflective (soft pads + sparse piano)
s = S["s7"]; a, d = s["start"], s["dur"]
for i in range(int(np.ceil(d / 8))):
    c = [[50, 57, 62, 65], [46, 53, 58, 62], [41, 48, 53, 57], [43, 50, 55, 58]][i % 4]
    addst(pad([midi(n) for n in c], 10, 1000), a + i*8, 0.32)
    for j, n in enumerate([c[2]+12, c[3]+12, c[1]+12]): addst(piano(midi(n), 3.5), a + i*8 + 1 + j*2.2, 0.12, 0.2)
# --- Scene 8: return to epic desert theme (oud motif again, wider)
s = S["s8"]; a, d = s["start"], s["dur"]
addst(pad([midi(38), midi(45), midi(50), midi(54)], d+1, 1600), a, 0.5)
for rep in range(int(d / 9)):
    for i, m in enumerate(mot): addst(pluck(midi(m), 1.8), a + 1 + rep*9 + i*0.62, 0.22, (-0.3 if i % 2 else 0.3))
addst(drum(2.0, 40, 0.5), a + d - 3.6, 0.9)
# --- Scene 9 + credits: inspiring (major progression D - G - Bm - A)
for sid in ("s9", "s10"):
    s = S[sid]; a, d = s["start"], s["dur"]
    prog = [[50, 54, 57, 62], [43, 50, 55, 59], [47, 54, 59, 62], [45, 52, 57, 61]]
    for i in range(int(np.ceil(d / 3.2))):
        c = prog[i % 4]; addst(pad([midi(n) for n in c], 4.5, 2200), a + i*3.2, 0.32)
        for b in range(8): addst(drum(0.35, 95, 0.5), a + i*3.2 + b*0.4, 0.09 if b % 2 else 0.15)
        addst(piano(midi(c[3]+12), 2.5), a + i*3.2, 0.14)
# fade out at end
fo = int(6*SR); music[-fo:] *= np.linspace(1, 0, fo)[:, None]
music /= np.max(np.abs(music)) + 1e-9
# --- ducking under narration
duck = np.ones(N)
for sc in TL["scenes"]:
    for ln in sc["lines"]:
        i = int((ln["start"]-0.25)*SR); j = int((ln["start"]+ln["dur"]+0.3)*SR); duck[max(0, i):j] = 0.32
from scipy.ndimage import uniform_filter1d
duck = uniform_filter1d(duck, int(0.35*SR))
music *= duck[:, None] * 0.55
sf.write(f"{OUT}/musica/trilha_original.flac", music.astype(np.float32), SR, subtype="PCM_16")
print("music", music.shape[0]/SR)
# --- SFX
def save(name, x, g=0.9):
    x = x / (np.max(np.abs(x)) + 1e-9) * g; sf.write(f"{OUT}/sfx/{name}.wav", x.astype(np.float32), SR)
t = t_(30); w = lp(rng.normal(0, 1, len(t)), 500); gust = 0.6 + 0.4*np.sin(2*np.pi*0.13*t) * np.sin(2*np.pi*0.051*t+1)
save("vento", bp(rng.normal(0, 1, len(t)), 150, 1200) * gust * env(len(t), 2, 3) + 0.3*w*gust, 0.6)
t = t_(1.2); sweep = np.linspace(0, 1, len(t)); x = rng.normal(0, 1, len(t))
from scipy.signal import butter, sosfilt
wh = np.concatenate([bp(x[i:i+2205], 200+3000*sweep[i]**1.5*np.sin(np.pi*sweep[i])+100, 600+5000*np.sin(np.pi*sweep[i])+200) for i in range(0, len(x), 2205)])
save("whoosh", wh[:len(t)] * np.sin(np.pi*sweep)**2, 0.7)
t = t_(0.7); save("papel", hp(rng.normal(0, 1, len(t)) * (np.abs(np.sin(2*np.pi*9*t))**3) * env(len(t), 0.05, 0.3), 1500), 0.5)
t = t_(1.2); thump = np.sin(2*np.pi*60*t) * np.exp(-t*12) + 0.6*lp(rng.normal(0, 1, len(t)), 1500) * np.exp(-t*40)
save("carimbo", thump, 0.95)
t = t_(2.0); sc_ = hp(rng.normal(0, 1, len(t)), 2500) * (0.5+0.5*np.sign(np.sin(2*np.pi*11*t + 3*np.sin(2*np.pi*1.3*t)))) * env(len(t), 0.05, 0.3)
save("escrita", sc_, 0.35)
t = t_(3.5); boom = np.sin(2*np.pi*(38 + 40*np.exp(-t*6))*t) * np.exp(-t*1.4) + 0.4*lp(rng.normal(0, 1, len(t)), 400) * np.exp(-t*3)
save("impacto", boom, 0.95)
t = t_(2.5); rs = hp(rng.normal(0, 1, len(t)), 800) * np.linspace(0, 1, len(t))**2.5 + 0.3*np.sin(2*np.pi*(200 + 600*np.linspace(0, 1, len(t))**2)*t) * np.linspace(0, 1, len(t))**2
save("subida", rs, 0.6)
t = t_(0.25); save("tique", np.sin(2*np.pi*1800*t) * np.exp(-t*40) + 0.3*hp(rng.normal(0, 1, len(t)), 4000)*np.exp(-t*60), 0.45)
t = t_(1.6); save("mapa", lp(rng.normal(0, 1, len(t)), 1200) * np.sin(np.pi*np.linspace(0, 1, len(t)))**2 + 0.4*hp(rng.normal(0,1,len(t)),3000)*np.exp(-t*6), 0.5)
print("sfx ok")
