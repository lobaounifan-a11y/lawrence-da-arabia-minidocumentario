"""Per-professor narration tracks aligned to the video timeline + final script (Markdown)."""
import json, os, numpy as np, soundfile as sf
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TL = json.load(open(f"{R}/src/timeline.json")); SR = 24000
os.makedirs(f"{R}/out/narracao", exist_ok=True)
tracks = {k: np.zeros(int(TL["total"] * SR) + SR, np.float32) for k in ("lobao", "rocha")}
for s in TL["scenes"]:
    for l in s["lines"]:
        a, sr = sf.read(f"{R}/public/{l['file']}", dtype="float32"); assert sr == SR
        i = int(l["start"] * SR); tracks[l["speaker"]][i:i+len(a)] += a
for k, t in tracks.items(): sf.write(f"{R}/out/narracao/narracao_professor_{k}.wav", t, SR, subtype="PCM_16")
def mmss(x): return f"{int(x//60)}:{int(x%60):02d}"
NM = {"lobao": "Professor Lobão", "rocha": "Professor Rocha"}
md = ["# LAWRENCE DA ARÁBIA: COMO DIVIDIRAM O ORIENTE MÉDIO", "*Uma história de guerra, promessas, interesses e fronteiras.*", "",
      f"Roteiro final, com os tempos reais da narração sintetizada. Duração total: **{mmss(TL['total'])}** (30 fps, 1920×1080).", ""]
for i, s in enumerate(TL["scenes"], 1):
    md.append(f"## Cena {i}: {s['title']} ({mmss(s['start'])}–{mmss(s['start']+s['dur'])})"); md.append("")
    for l in s["lines"]: md.append(f"**{NM[l['speaker']]}** [{mmss(l['start'])}]: “{l['text']}”"); md.append("")
open(f"{R}/out/roteiro_final.md", "w").write("\n".join(md)); print("ok")
