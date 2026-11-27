import React from 'react';
import { Composition } from 'remotion';
import { Film } from './film/Film';
import { DURATION, FPS, H, W } from './lib';

export const Root: React.FC = () => (
  <Composition
    id="Film"
    component={Film}
    durationInFrames={DURATION}
    fps={FPS}
    width={W}
    height={H}
    defaultProps={{ subtitles: false }}
  />
);
