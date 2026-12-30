"""Split narration lines into subtitle cues (<=2 lines of ~42 chars), estimate word timing by
character proportion, store in src/timeline.json and export legendas.srt."""
import json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TL = json.load(open(f"{R}/src/timeline.json"))
MAX = 84
def chunks(text):
    parts = re.split(r'(?<=[.!?:;])\s+|(?<=,)\s+', text); out = []; cur = ""
    for p in parts:
        if len(cur) + len(p) + 1 <= MAX: cur = (cur + " " + p).strip()
        else:
            if cur: out.append(cur)
            while len(p) > MAX:
                cut = p.rfind(" ", 0, MAX); out.append(p[:cut]); p = p[cut+1:]
            cur = p
    if cur: out.append(cur)
    return out
def weight(w): return len(w) + 2.5 + (5 if w[-1] in ".,:;!?" else 0)
cues = []
for sc in TL["scenes"]:
    for li, ln in enumerate(sc["lines"]):
        words = ln["text"].split(); tw = sum(weight(w) for w in words); t = ln["start"]; wt = []
        for w in words:
            d = weight(w) / tw * ln["dur"]; wt.append([w, round(t, 3), round(d, 3)]); t += d
        ln["words"] = wt; i = 0
        for ch in chunks(ln["text"]):
            n = len(ch.split()); ws = wt[i:i+n]; i += n
            cues.append({"speaker": ln["speaker"], "start": ws[0][1], "end": round(ws[-1][1] + ws[-1][2], 3), "words": ws, "text": ch})
TL["subs"] = cues
json.dump(TL, open(f"{R}/src/timeline.json", "w"), ensure_ascii=False, indent=1)
def ts(s):
    h = int(s // 3600); m = int(s % 3600 // 60); sec = s % 60
    return f"{h:02d}:{m:02d}:{int(sec):02d},{int(round((sec % 1)*1000)) % 1000:03d}"
NAMES = {"lobao": "LOBÃO", "rocha": "ROCHA"}
os.makedirs(f"{R}/out", exist_ok=True)
with open(f"{R}/out/legendas.srt", "w") as f:
    for k, c in enumerate(cues, 1):
        txt = c["text"]
        if len(txt) > 42:
            mid = len(txt)//2; a = txt.rfind(" ", 0, mid+8); b = txt.find(" ", mid-8)
            cut = a if (a != -1 and abs(a-mid) <= abs(b-mid if b != -1 else 999)) else b
            txt = txt[:cut] + "\n" + txt[cut+1:]
        end = c['end'] + 0.15
        if k < len(cues): end = min(end, cues[k]['start'] - 0.02)
        f.write(f"{k}\n{ts(c['start'])} --> {ts(end)}\n{txt}\n\n")
print(len(cues), "cues")
