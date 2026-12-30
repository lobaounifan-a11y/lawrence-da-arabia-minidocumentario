# Mais Geo · Lawrence da Arábia: como dividiram o Oriente Médio

Minidocumentário animado (≈5 min 48 s, 1920×1080, 30 fps), feito em **Remotion + React + TypeScript**, com mapas **GeoJSON/d3-geo** em projeção ortográfica.

## O que está neste repositório
- **Código e roteiro:** `src/` (cenas Remotion), `tools/` (pipeline em Python), `script/roteiro.json`.
- **Recursos prontos para renderizar:** `public/` (narração por fala, trilha em FLAC sem perdas, efeitos, fontes, texturas, camadas GeoJSON, logo e avatares recortados).
- **Textos entregues** em `out/`: `legendas.srt`, `roteiro_final.md`, `fontes_e_licencas.md` (fontes, licenças e pontos a revisar) e `descricao_youtube.md`.

## O que ficou fora (e como recriar)
| Item | Motivo | Como recriar |
|---|---|---|
| Vídeo final `.mp4` (190 MB) e master (534 MB) | saída renderizada; passa do limite de 100 MB do GitHub | `npm run render` |
| `out/thumbnail.png` | saída renderizada | `npm run thumb` |
| `out/narracao/*.wav` (narração por professor) | gerada | `python3 tools/export_deliverables.py` |
| `node_modules/` | pacotes instalados | `npm install` |
| `assets/models/` (voz Kokoro, ~350 MB) | download grande | releases `model-files-v1.0` de github.com/thewh1teagle/kokoro-onnx |
| `assets/data/` (dados brutos) | download | Natural Earth 1:50m (naturalearth.s3.amazonaws.com) e `world_1914/1920/1930.geojson` de github.com/aourednik/historical-basemaps; descompactar os zips em `assets/data/ne/` |

## Estrutura
```
script/roteiro.json      texto das falas (legenda + grafia fonética para a voz)
tools/                   pipeline em Python
  make_tts.py            narração (Kokoro) -> public/audio/voz + src/timeline.json
  make_subs.py           legendas + tempo de cada palavra -> timeline.json + out/legendas.srt
  make_envelopes.py      volume da voz quadro a quadro (anima os avatares)
  make_audio.py          trilha original (FLAC) + efeitos -> public/audio/{musica,sfx}
  make_textures.py       texturas procedurais
  prep_geo.py            camadas GeoJSON -> public/geo
  cutout.py              recorte da logo e dos avatares
  export_deliverables.py narração por professor + roteiro final
src/
  Documentario.tsx       montagem (cenas, apresentadores, legendas, áudio)
  scenes/S1..S10.tsx     uma cena por arquivo
  components/            Map, Desert, Presenters, Text, Doc, Portrait, Flags, FilmCard, TimelineBar, Film
  lib/                   timing (sincronização por palavra), geo, fontes
  Thumbnail.tsx          capa
```
As animações são presas às palavras faladas (`T.W(linha, 'palavra')`). Por isso, quando o texto ou a voz mudam, tudo se reajusta sozinho.

## Como editar e renderizar de novo
```bash
npm install
pip install kokoro-onnx soundfile shapely pyshp scipy
# 1. editar script/roteiro.json
python3 tools/make_tts.py && python3 tools/make_subs.py && python3 tools/make_envelopes.py && python3 tools/make_audio.py
npm run studio            # pré-visualização
npm run render            # vídeo final
npm run thumb             # capa
python3 tools/export_deliverables.py
```
Os modelos de voz (`assets/models/`, ~350 MB) vêm de github.com/thewh1teagle/kokoro-onnx (releases `model-files-v1.0`).

## Trocar ilustrações por fotografias históricas
Os retratos são ilustrações rotuladas, porque não foi possível baixar fotos no ambiente de produção. Para usar fotos em domínio público (ex.: Wikimedia Commons, verificando a licença de cada uma):
1. salve-as em `public/img/fotos/`;
2. em `src/components/Portrait.tsx`, troque o `<svg>` do busto por `<Img src={staticFile('img/fotos/...')}>`;
3. mude a etiqueta para “fotografia histórica”, com o crédito.
