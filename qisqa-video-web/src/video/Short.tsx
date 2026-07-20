/**
 * Bosh video kompozitsiya - fon + sahnalar + progress
 * FT-6, FT-9, FT-10 ga mos keladi
 */
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from 'remotion';
import { Background } from './Background';
import { Scene } from './Scene';
import type { Scene as SceneType } from './script';

interface ShortProps {
  scenes: SceneType[];
  accentColor: string;
}

export const Short: React.FC<ShortProps> = ({ scenes, accentColor }) => {
  const frame = useCurrentFrame();
  
  // Jami davomiylikni hisoblash (outro bilan)
  const totalFrames = scenes.reduce((sum, s) => sum + s.durationInFrames, 0) + 15;
  
  // Progress chizig'i uchun foiz
  const progress = Math.min(frame / totalFrames, 1);
  
  let currentFrame = 0;
  
  return (
    <AbsoluteFill style={{ backgroundColor: '#0f0f0f' }}>
      {/* Fon */}
      <Background accentColor={accentColor} />
      
      {/* Sahnalar ketma-ketligi */}
      {scenes.map((scene, index) => {
        const sceneStart = currentFrame;
        const sceneEnd = currentFrame + scene.durationInFrames;
        currentFrame = sceneEnd;
        
        return (
          <Sequence key={index} from={sceneStart} durationInFrames={scene.durationInFrames}>
            <Scene words={scene.words} accentColor={accentColor} />
          </Sequence>
        );
      })}
      
      {/* Outro - qisqa pauza oxirida */}
      <Sequence from={currentFrame} durationInFrames={15}>
        <AbsoluteFill
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '48px',
              fontWeight: '600',
              color: accentColor,
              opacity: interpolate(frame - currentFrame, [0, 15], [0, 1]),
            }}
          >
            ✨
          </div>
        </AbsoluteFill>
      </Sequence>
      
      {/* Progress chizig'i (FT-10) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '6px',
          backgroundColor: 'rgba(255,255,255,0.2)',
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            backgroundColor: accentColor,
            transition: 'width 0.1s linear',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
