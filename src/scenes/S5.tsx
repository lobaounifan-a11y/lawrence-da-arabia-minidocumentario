import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { DocCard } from '../components/Doc';
import { FilmLook, SandParticles, Sfx } from '../components/Film';
import { Lettering } from '../components/Text';
import { TimelineBar } from '../components/TimelineBar';
import { C, F } from '../theme';
import { kf, prog, sceneTimer } from '../lib/time';
export const S5: React.FC = () => {
  const fr = useCurrentFrame(); const T = sceneTimer('s5');
  const tHM = T.W(1, 'correspondência') - 6; const tSP = T.L(2) - 40; const tBal = T.W(2, 'Balfour') - 6; const tEnd = T.L(3);
  const active = kf(fr, [[0, 0], [tHM, 0], [tHM + 20, 0.5], [tSP, 0.5], [tSP + 20, 1], [tBal, 1], [tBal + 20, 2]]);
  const conv = prog(fr, tEnd, tEnd + 40);
  const hl = (a: number, b: number) => (fr >= a && fr < b ? 1 : 0);
  const thread = prog(fr, T.W(3, 'disputas') - 25, T.W(3, 'disputas') + 10);
  return (
    <AbsoluteFill style={{ background: '#0b0806' }}>
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile('img/tex/mesa.jpg')})`, backgroundSize: 'cover', filter: 'brightness(0.45) sepia(0.3)', transform: `scale(${1.05 + fr * 0.00003}) translateX(${-fr * 0.02}px)` }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.8) 90%)' }} />
      <SandParticles n={40} wind={2} opacity={0.25} />
      <TimelineBar years={['1915', '1916', '1917']} active={active} at={10} x0={560} x1={1360} y={64} labels={['Hussein–McMahon', 'Sykes-Picot', 'Balfour']} />
      <Lettering text="PROMESSAS CONTRADITÓRIAS" at={T.W(0, 'complexa') - 10} out={tHM - 5} x={960} y={420} align="center" size={86} font={F.titulo} sub="Compromissos diplomáticos britânicos durante a guerra" />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${1 - conv * 0.08}) translateY(${-conv * 20}px)` }}>
        <DocCard at={tHM} x={360} y={560} w={500} rot={-2} scale={0.95} highlight={hl(tHM, tSP)}
          date="JUL. 1915 – MAR. 1916" title="Correspondência Hussein-McMahon"
          lines={['Cartas entre o xerife Hussein de Meca e Sir Henry McMahon, alto comissário britânico no Egito', 'Possibilidade de independência árabe após a guerra', 'Limites territoriais imprecisos e controversos']} seal={C.verde} />
        <DocCard at={tSP} x={960} y={540} w={500} rot={1} scale={0.95} highlight={hl(tSP, tBal)}
          date="MAIO DE 1916" title="Acordo Sykes-Picot"
          lines={['Negociado em segredo entre Reino Unido e França', 'Divisão em zonas de controle direto e de influência', 'Consentimento da Rússia czarista']} seal={C.franca} />
        <DocCard at={tBal} x={1560} y={560} w={520} rot={2} scale={0.95} highlight={hl(tBal, tEnd)}
          date="2 DE NOVEMBRO DE 1917" title="Declaração Balfour"
          lines={['Carta de Arthur Balfour a Lord Rothschild', 'Apoio a um “lar nacional para o povo judeu” na Palestina', 'Preservação dos direitos civis e religiosos das comunidades não judaicas']}
          quote="“...nothing shall be done which may prejudice the civil and religious rights of existing non-Jewish communities in Palestine...”" quoteSrc="trecho do texto original (em inglês)" seal={C.reinoUnido} />
      </div>
      {/* contradiction threads */}
      {thread > 0 && <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        {[[560, 420, 860, 380], [1060, 380, 1380, 420], [560, 470, 1380, 470]].map(([a, b, c, d], i) => (
          <path key={i} d={`M ${a} ${b} Q ${(a + c) / 2} ${b - 120 + i * 160} ${c} ${d}`} stroke={C.vermelho} strokeWidth={4} fill="none" pathLength={1} strokeDasharray={`${thread} 1`} opacity={0.9} />
        ))}
      </svg>}
      <Lettering text="DECLARAÇÃO BALFOUR" at={tBal + 4} out={tEnd - 5} x={1560} y={150} align="center" size={44} bg="rgba(192,57,43,0.92)" />
      <Lettering text="IMPERIALISMO" at={T.W(3, 'imperialistas') - 4} x={330} y={150} align="center" size={50} bg="rgba(200,35,27,0.92)" />
      <Lettering text="ASPIRAÇÕES NACIONAIS" at={T.W(3, 'aspirações') - 4} x={1590} y={150} align="center" size={50} bg="rgba(31,168,58,0.92)" />
      <Lettering text="DISPUTAS POLÍTICAS" at={T.W(3, 'disputas')} x={960} y={840} align="center" size={64} font={F.titulo} />
      <FilmLook vignette={0.6} />
      <Sfx at={tHM} name="papel" vol={0.7} />
      <Sfx at={tSP} name="papel" vol={0.7} />
      <Sfx at={tBal} name="papel" vol={0.7} />
      <Sfx at={T.W(3, 'disputas') - 25} name="subida" vol={0.35} />
      <Sfx at={T.W(3, 'disputas')} name="impacto" vol={0.5} />
    </AbsoluteFill>
  );
};
