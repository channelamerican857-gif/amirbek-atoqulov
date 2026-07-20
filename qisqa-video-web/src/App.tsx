/**
 * Asosiy sahifa - forma + Player + eksport tugmasi
 * Barcha FT talablarini birlashtiradi
 */
import { useState, useMemo } from 'react';
import { TextForm } from './ui/TextForm';
import { PlayerBox } from './ui/PlayerBox';
import { useExport } from './export/useExport';
import { calculateScript } from './video/script';

const DEFAULT_TEXT = 'Bugun havo juda chiroyli, keling sayr qilamiz.';
const DEFAULT_ACCENT = '#FFC24B';

function App() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [accentColor, setAccentColor] = useState(DEFAULT_ACCENT);
  
  // Skriptni hisoblash (matn o'zgarganda avtomatik)
  const scriptData = useMemo(() => calculateScript(text), [text]);
  
  // Export hook'i
  const { isExporting, progress, error, exportVideo } = useExport(
    scriptData.scenes,
    accentColor,
    scriptData.totalDurationInFrames
  );
  
  // Video uzunligi (soniyalarda)
  const durationInSeconds = scriptData.totalDurationInFrames / 30;
  
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#0f0f0f',
        color: '#fff',
      }}
    >
      {/* Header */}
      <header
        style={{
          padding: '24px',
          borderBottom: '1px solid #222',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '28px',
            fontWeight: '700',
            marginBottom: '8px',
          }}
        >
          🎬 Matndan Video Yasovchi
        </h1>
        <p style={{ color: '#888', fontSize: '14px' }}>
          Matn kiriting va vertikal video yarating (Reels / Shorts / TikTok)
        </p>
      </header>
      
      {/* Asosiy kontent */}
      <main
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '32px 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '32px',
        }}
      >
        {/* Chap tomon - Forma */}
        <section>
          <TextForm
            text={text}
            accentColor={accentColor}
            onTextChange={setText}
            onAccentChange={setAccentColor}
          />
          
          {/* Statistika */}
          <div
            style={{
              marginTop: '24px',
              padding: '16px',
              backgroundColor: '#1a1a1a',
              borderRadius: '8px',
            }}
          >
            <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>
              Video ma'lumotlari
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px',
                fontSize: '13px',
                color: '#aaa',
              }}
            >
              <div>Sahnalar: <strong>{scriptData.scenes.length}</strong></div>
              <div>Davomiylik: <strong>{durationInSeconds.toFixed(1)}s</strong></div>
              <div>Kadrlar: <strong>{scriptData.totalDurationInFrames}</strong></div>
              <div>FPS: <strong>30</strong></div>
            </div>
          </div>
          
          {/* Eksport tugmasi */}
          <div style={{ marginTop: '24px' }}>
            <button
              onClick={exportVideo}
              disabled={isExporting || scriptData.scenes.length === 0}
              style={{
                width: '100%',
                padding: '16px',
                fontSize: '16px',
                fontWeight: '600',
                backgroundColor: scriptData.scenes.length === 0
                  ? '#333'
                  : accentColor,
                color: scriptData.scenes.length === 0
                  ? '#666'
                  : '#000',
                border: 'none',
                borderRadius: '8px',
                cursor: scriptData.scenes.length === 0
                  ? 'not-allowed'
                  : 'pointer',
                transition: 'transform 0.1s',
              }}
              onMouseEnter={(e) => {
                if (scriptData.scenes.length > 0) {
                  e.currentTarget.style.transform = 'scale(1.02)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {isExporting ? 'Eksport qilinmoqda...' : '📥 Yuklab olish (MP4)'}
            </button>
            
            {/* Progress bar */}
            {isExporting && (
              <div
                style={{
                  marginTop: '12px',
                  height: '4px',
                  backgroundColor: '#333',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: '100%',
                    backgroundColor: accentColor,
                    transition: 'width 0.2s',
                  }}
                />
              </div>
            )}
            
            {/* Xatolik xabari */}
            {error && (
              <div
                style={{
                  marginTop: '12px',
                  padding: '12px',
                  backgroundColor: '#ff6b6b20',
                  border: '1px solid #ff6b6b',
                  borderRadius: '6px',
                  color: '#ff6b6b',
                  fontSize: '14px',
                }}
              >
                ⚠️ {error}
              </div>
            )}
          </div>
        </section>
        
        {/* O'ng tomon - Player */}
        <section>
          <PlayerBox
            scenes={scriptData.scenes}
            accentColor={accentColor}
            durationInFrames={scriptData.totalDurationInFrames}
          />
        </section>
      </main>
      
      {/* Footer */}
      <footer
        style={{
          padding: '24px',
          textAlign: 'center',
          color: '#666',
          fontSize: '13px',
          borderTop: '1px solid #222',
        }}
      >
        <p>
          Bu loyiha to'liq brauzerda ishlaydi — hech qanday ma'lumot serverga yuborilmaydi.
        </p>
        <p style={{ marginTop: '8px' }}>
          WebCodecs API qo'llab-quvvatlanishi kerak (Chrome / Edge tavsiya etiladi).
        </p>
      </footer>
    </div>
  );
}

export default App;
