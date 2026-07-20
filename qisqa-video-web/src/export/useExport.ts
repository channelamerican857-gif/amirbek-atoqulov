/**
 * Brauzerda MP4 eksport qilish hook'i
 * FT-11, FT-12 ga mos keladi
 */
import { useCallback, useState } from 'react';
import type { Scene as SceneType } from '../video/script';

interface UseExportResult {
  isExporting: boolean;
  progress: number;
  error: string | null;
  exportVideo: () => Promise<void>;
}

export function useExport(
  scenes: SceneType[],
  accentColor: string,
  durationInFrames: number
): UseExportResult {
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const exportVideo = useCallback(async () => {
    if (scenes.length === 0 || durationInFrames <= 0) {
      setError('Matn kiriting');
      return;
    }
    
    // WebCodecs qo'llab-quvvatlashini tekshirish
    if (!('VideoEncoder' in window)) {
      setError('Brauzeringiz video eksportni qo\'llamaydi. Iltimos Chrome yoki Edge dan foydalaning.');
      return;
    }
    
    setIsExporting(true);
    setProgress(0);
    setError(null);
    
    try {
      // Dynamic import - faqat kerak bo'lganda yuklanadi
      const { renderMediaOnWeb } = await import('@remotion/web-renderer');
      const { Short } = await import('../video/Short');
      
      const result = await renderMediaOnWeb({
        composition: {
          component: Short,
          id: 'Short',
          width: 1080,
          height: 1920,
          fps: 30,
          durationInFrames,
          defaultProps: { scenes, accentColor },
        },
        inputProps: { scenes, accentColor },
        videoCodec: 'h264',
        videoBitrate: 8000000,
        onProgress: ({ progress: p }) => {
          setProgress(Math.round(p * 100));
        },
      });
      
      // Faylni yuklab olish
      const blob = await result.getBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `video-${Date.now()}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setProgress(100);
    } catch (err) {
      console.error('Export error:', err);
      setError(err instanceof Error ? err.message : 'Eksport xatosi');
    } finally {
      setIsExporting(false);
    }
  }, [scenes, accentColor, durationInFrames]);
  
  return {
    isExporting,
    progress,
    error,
    exportVideo,
  };
}
