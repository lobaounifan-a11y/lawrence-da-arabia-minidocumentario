import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { C, F } from '../theme';
import { prog, sceneTimer } from '../lib/time';
const BLOCKS: [string, string[]][] = [
  ['APRESENTAÇÃO', ['Professor Lobão', 'Professor Rocha', 'Canal Mais Geo']],
  ['NARRAÇÃO', ['Vozes sintéticas (Kokoro TTS, modelo aberto Apache-2.0): pm_alex (Lobão) e pm_santa (Rocha)']],
  ['TRILHA E EFEITOS', ['Trilha sonora e efeitos originais, gerados por síntese procedural para esta produção']],
  ['CARTOGRAFIA', ['Natural Earth 1:50m — domínio público', 'historical-basemaps (A. Ourednik) — GPL-3.0 — Império Otomano, 1914', 'Zonas Sykes-Picot, mandatos e área curda: representações esquemáticas aproximadas']],
  ['FONTES PARA APROFUNDAMENTO E VERIFICAÇÃO', ['Encyclopaedia Britannica — verbetes: T. E. Lawrence; Arab Revolt; Sykes-Picot Agreement; Balfour Declaration; Mandate', 'The National Archives (Reino Unido) — mapa do Acordo Sykes-Picot, MPK 1/426 (1916)', 'Imperial War Museums — T. E. Lawrence and the Arab Revolt', 'Liga das Nações — Mandato para a Palestina (1922) e mandatos A', 'Library of Congress — Lawrence of Arabia (1962), registro do filme']],
  ['IMAGENS', ['Retratos, paisagens e documentos: ilustrações e reconstruções originais', 'Nenhuma cena, cartaz ou trilha do filme foi utilizada']],
  ['FILME CITADO', ['Lawrence da Arábia (Lawrence of Arabia), 1962 — direção de David Lean', 'Referência para fins educacionais']],
];
export const S10: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s10');
  const y = 1080 - fr * 4.2;
  return (
    <AbsoluteFill style={{ background: '#07090c' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center' }}>
        <Img src={staticFile('img/logo_maisgeo_claro.png')} style={{ height: 90 }} />
        <div style={{ fontFamily: F.titulo, fontSize: 40, color: C.ouroClaro, margin: '30px 0 60px', letterSpacing: 4 }}>LAWRENCE DA ARÁBIA: COMO DIVIDIRAM O ORIENTE MÉDIO</div>
        {BLOCKS.map(([h, ls]) => (
          <div key={h} style={{ marginBottom: 46 }}>
            <div style={{ fontFamily: F.letter, fontSize: 30, color: C.ciano, letterSpacing: 5, marginBottom: 10 }}>{h}</div>
            {ls.map((l) => <div key={l} style={{ fontFamily: F.texto, fontSize: 26, color: '#e9e2cf', margin: '6px auto', maxWidth: 1300 }}>{l}</div>)}
          </div>
        ))}
        <div style={{ fontFamily: F.letter, fontSize: 40, color: '#fff', letterSpacing: 6, marginTop: 30 }}>MAIS GEO — A GEOGRAFIA EXPLICA O MUNDO!</div>
      </div>
      <AbsoluteFill style={{ background: '#000', opacity: prog(fr, T.dur - 30, T.dur) }} />
    </AbsoluteFill>
  );
};
