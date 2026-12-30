import React from 'react';
import { Composition, Still } from 'remotion';
import { Documentario } from './Documentario';
import { Thumbnail } from './Thumbnail';
import { TIMELINE } from './lib/time';
import { FPS } from './theme';
export const Root: React.FC = () => (
  <>
    <Composition id="Documentario" component={Documentario} durationInFrames={Math.ceil(TIMELINE.total * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="Thumbnail" component={Thumbnail} width={1920} height={1080} />
  </>
);
