import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { PresenterLayer, Subtitles } from './components/Presenters';
import { f, prog, TIMELINE } from './lib/time';
import { loadFonts } from './lib/fonts';
import * as Scenes from './scenes';
loadFonts();
const OV = 15; // cross-dissolve overlap (frames)
const Fade: React.FC<{ children: React.ReactNode; first: boolean }> = ({ children, first }) => {
  const fr = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: first ? 1 : prog(fr, 0, OV) }}>{children}</AbsoluteFill>;
};
export const Documentario: React.FC = () => (
  <AbsoluteFill style={{ background: '#000' }}>
    {TIMELINE.scenes.map((s, i) => {
      const Comp = (Scenes as any)[s.id.toUpperCase()];
      if (!Comp) return null;
      const last = i === TIMELINE.scenes.length - 1;
      return (
        <Sequence key={s.id} from={f(s.start)} durationInFrames={f(s.dur) + (last ? 0 : OV)} name={`${s.id} · ${s.title}`}>
          <Fade first={i === 0}><Comp /></Fade>
        </Sequence>
      );
    })}
    <PresenterLayer hidden={['s9', 's10']} />
    <Subtitles hidden={['s10']} />
    {/* narration: one file per line, per professor */}
    {TIMELINE.scenes.flatMap((s) => s.lines).map((l) => (
      <Sequence key={l.file} from={f(l.start)} durationInFrames={f(l.dur) + 10} layout="none" name={l.file}>
        <Audio src={staticFile(l.file)} volume={1} />
      </Sequence>
    ))}
    <Audio src={staticFile('audio/musica/trilha_original.flac')} volume={0.9} />
  </AbsoluteFill>
);
