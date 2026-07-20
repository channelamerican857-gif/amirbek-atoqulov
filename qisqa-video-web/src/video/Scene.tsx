/**
 * Bitta sahna komponenti - kinetik tipografika va karaoke marker
 * FT-4, FT-5 ga mos keladi
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring } from 'remotion';

interface SceneProps {
  words: string[];
  accentColor: string;
}

export const Scene: React.FC<SceneProps> = ({ words, accentColor }) => {
  const frame = useCurrentFrame();
  
  // Har bir so'z uchun animatsiya vaqti
  const FRAMES_PER_WORD = 12;
  
  // Faol so'zni aniqlash
  const activeWordIndex = Math.min(
    Math.floor(frame / FRAMES_PER_WORD),
    words.length - 1
  );
  
  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 80px',
      }}
    >
      {/* So'zlar konteyneri */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '16px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '72px',
          fontWeight: '700',
          color: '#ffffff',
          textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        }}
      >
        {words.map((word, index) => {
          const wordStartFrame = index * FRAMES_PER_WORD;
          const wordEndFrame = (index + 1) * FRAMES_PER_WORD;
          
          // So'zning ko'rinish animatsiyasi (spring)
          const scale = spring({
            frame: frame - wordStartFrame,
            fps: 30,
            from: 0,
            to: 1,
            config: { damping: 15, stiffness: 120 },
          });
          
          // Faol so'z yoki hali kelmagan so'z
          const isActive = index === activeWordIndex;
          const isPast = frame >= wordEndFrame;
          const isFuture = frame < wordStartFrame;
          
          // Opacity animatsiyasi
          let opacity = 1;
          if (isFuture) {
            opacity = 0;
          } else if (isActive) {
            opacity = 1;
          } else if (isPast) {
            // O'tgan so'zlar biroz xiralashadi
            opacity = interpolate(
              frame - wordEndFrame,
              [0, 30],
              [1, 0.4],
              { extrapolateRight: 'clamp' }
            );
          }
          
          return (
            <span
              key={index}
              style={{
                position: 'relative',
                display: 'inline-block',
                transform: `scale(${scale})`,
                opacity,
                transition: 'opacity 0.1s',
              }}
            >
              {word}
              {/* Karaoke marker - faol so'z ostida */}
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-8px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '100%',
                    height: '6px',
                    backgroundColor: accentColor,
                    borderRadius: '3px',
                    boxShadow: `0 0 20px ${accentColor}`,
                  }}
                />
              )}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
