/**
 * Jonli fon komponenti
 */
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

interface BackgroundProps {
  accentColor: string;
}

export const Background: React.FC<BackgroundProps> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  
  // Yumshoq gradient animatsiyasi
  const opacity1 = interpolate(frame, [0, 60], [0.3, 0.5], { extrapolateRight: 'clamp' });
  const opacity2 = interpolate(frame, [30, 90], [0.2, 0.4], { extrapolateRight: 'clamp' });
  
  return (
    <AbsoluteFill style={{ background: '#0f0f0f', overflow: 'hidden' }}>
      {/* Gradient doiralar */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}40 0%, transparent 70%)`,
          top: -200,
          left: -200,
          opacity: opacity1,
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor}30 0%, transparent 70%)`,
          bottom: -100,
          right: -100,
          opacity: opacity2,
          filter: 'blur(30px)',
        }}
      />
      
      {/* Grid pattern */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </AbsoluteFill>
  );
};
