/**
 * Player o'rami - videoni jonli ko'rsatish
 * FT-8, FT-9 ga mos keladi
 */
import { Player } from '@remotion/player';
import { Short } from '../video/Short';
import type { Scene as SceneType } from '../video/script';

interface PlayerBoxProps {
  scenes: SceneType[];
  accentColor: string;
  durationInFrames: number;
}

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;

export const PlayerBox = ({
  scenes,
  accentColor,
  durationInFrames,
}: PlayerBoxProps) => {
  if (scenes.length === 0 || durationInFrames <= 0) {
    return (
      <div
        style={{
          width: '100%',
          aspectRatio: '9/16',
          backgroundColor: '#1a1a1a',
          borderRadius: '12px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: '#888',
          fontSize: '18px',
        }}
      >
        Matn kiriting
      </div>
    );
  }
  
  return (
    <div
      style={{
        width: '100%',
        maxWidth: '400px',
        margin: '0 auto',
      }}
    >
      <Player
        component={Short}
        inputProps={{ scenes, accentColor }}
        durationInFrames={durationInFrames}
        compositionWidth={WIDTH}
        compositionHeight={HEIGHT}
        fps={FPS}
        style={{
          width: '100%',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
        }}
        clickToPlay={true}
        autoPlay={false}
        loop={true}
        controls={true}
      />
    </div>
  );
};
