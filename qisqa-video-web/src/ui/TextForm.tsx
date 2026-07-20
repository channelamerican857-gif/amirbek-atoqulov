/**
 * Matn maydoni va rang tanlagich komponenti
 * FT-1, FT-7 ga mos keladi
 */
import React from 'react';

interface TextFormProps {
  text: string;
  accentColor: string;
  onTextChange: (text: string) => void;
  onAccentChange: (color: string) => void;
}

const PRESET_COLORS = [
  '#FFC24B', // sariq
  '#FF6B6B', // qizil
  '#4ECDC4', // firuza
  '#95E1D3', // yashil
  '#F38181', // pushti
  '#AA96DA', // binafsha
  '#FCBAD3', // och pushti
  '#A8D8EA', // ko'k
];

export const TextForm: React.FC<TextFormProps> = ({
  text,
  accentColor,
  onTextChange,
  onAccentChange,
}) => {
  const charCount = text.length;
  const MAX_CHARS = 3000;
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Matn maydoni */}
      <div>
        <label
          htmlFor="video-text"
          style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#e0e0e0',
          }}
        >
          Video matni
        </label>
        <textarea
          id="video-text"
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Matnni shu yerga yozing... Masalan: Bugun havo juda chiroyli, keling sayr qilamiz."
          rows={6}
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            fontFamily: 'inherit',
            backgroundColor: '#1a1a1a',
            border: '1px solid #333',
            borderRadius: '8px',
            color: '#fff',
            resize: 'vertical',
            outline: 'none',
          }}
        />
        <div
          style={{
            marginTop: '4px',
            fontSize: '12px',
            color: charCount > MAX_CHARS * 0.9 ? '#ff6b6b' : '#888',
            textAlign: 'right',
          }}
        >
          {charCount} / {MAX_CHARS} belgi
        </div>
      </div>
      
      {/* Rang tanlagich */}
      <div>
        <label
          style={{
            display: 'block',
            marginBottom: '8px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#e0e0e0',
          }}
        >
          Urg'u rangi
        </label>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              onClick={() => onAccentChange(color)}
              title={color}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: color,
                border: accentColor === color ? '3px solid #fff' : '3px solid transparent',
                cursor: 'pointer',
                transition: 'transform 0.1s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            />
          ))}
        </div>
        <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            type="color"
            value={accentColor}
            onChange={(e) => onAccentChange(e.target.value)}
            style={{
              width: '36px',
              height: '36px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              backgroundColor: 'transparent',
            }}
          />
          <span style={{ fontSize: '14px', color: '#888' }}>
            {accentColor.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
};
