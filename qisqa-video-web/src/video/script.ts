/**
 * Matnni sahnalarga bo'lish mantiqi (sof funksiyalar, React'siz)
 * TZ 1.6 va FT-2 ga mos keladi
 */

// 1.6.1 Doimiylar
const FPS = 30;
const WORDS_PER_SCENE_TARGET = 3;
const MAX_CHARS_PER_SCENE = 22;
const FRAMES_PER_WORD = 12; // 0.4 s ≈ 150 so'z/daqiqa
const SCENE_PADDING = 6; // 0.2 s
const MIN_SCENE_FRAMES = 24; // 0.8 s
const OUTRO_FRAMES = 15; // 0.5 s

export interface Scene {
  words: string[];
  durationInFrames: number;
}

export interface ScriptData {
  scenes: Scene[];
  totalDurationInFrames: number;
}

/**
 * Matnni normalizatsiya qilish
 */
function normalize(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\n/g, '. ');
}

/**
 * Yolg'iz so'z qoidasi (orphan fix)
 * Agar oxirgi bo'lakda 1 so'z qolsa, oldingi bo'lakdan ko'chirish
 */
function fixOrphan(chunks: string[][]): string[][] {
  if (chunks.length <= 1) return chunks;
  
  const lastChunk = chunks[chunks.length - 1];
  const prevChunk = chunks[chunks.length - 2];
  
  // Agar oxirgi bo'lakda 1 so'z bo'lsa
  if (lastChunk.length === 1 && prevChunk.length > 1) {
    const lastWord = prevChunk[prevChunk.length - 1];
    const newLastChunk = [lastWord, ...lastChunk];
    const newPrevChunk = prevChunk.slice(0, -1);
    
    // Cheklovga sig'ishini tekshirish
    if (newPrevChunk.join(' ').length <= MAX_CHARS_PER_SCENE) {
      chunks[chunks.length - 2] = newPrevChunk;
      chunks[chunks.length - 1] = newLastChunk;
    }
  }
  
  return chunks;
}

/**
 * Matnni sahnalarga bo'lish
 */
export function splitIntoScenes(rawText: string): string[][] {
  const text = normalize(rawText);
  if (!text) return [];
  
  // Gaplarga bo'lish
  const sentences = text
    .split(/[.!?…]+/)
    .map(s => s.trim())
    .filter(Boolean);
  
  const scenes: string[][] = [];
  
  for (const sentence of sentences) {
    const words = sentence.split(/\s+/).filter(Boolean);
    const chunks: string[][] = [];
    let cur: string[] = [];
    
    for (const word of words) {
      const withWord = [...cur, word].join(' ').length;
      const isFull = 
        cur.length >= WORDS_PER_SCENE_TARGET ||
        (cur.length > 0 && withWord > MAX_CHARS_PER_SCENE);
      
      if (isFull) {
        chunks.push(cur);
        cur = [word];
      } else {
        cur.push(word);
      }
    }
    
    if (cur.length > 0) {
      chunks.push(cur);
    }
    
    // Yolg'iz so'z qoidasini qo'llash
    scenes.push(...fixOrphan(chunks));
  }
  
  return scenes;
}

/**
 * Har sahnaning davomiyligini hisoblash
 */
function calculateSceneDuration(wordCount: number): number {
  const baseFrames = wordCount * FRAMES_PER_WORD + SCENE_PADDING;
  return Math.max(MIN_SCENE_FRAMES, baseFrames);
}

/**
 * To'liq skriptni hisoblash
 */
export function calculateScript(text: string): ScriptData {
  const sceneWords = splitIntoScenes(text);
  
  if (sceneWords.length === 0) {
    return {
      scenes: [],
      totalDurationInFrames: 0,
    };
  }
  
  const scenes: Scene[] = sceneWords.map(words => ({
    words,
    durationInFrames: calculateSceneDuration(words.length),
  }));
  
  const totalDurationInFrames = 
    scenes.reduce((sum, scene) => sum + scene.durationInFrames, 0) + OUTRO_FRAMES;
  
  return {
    scenes,
    totalDurationInFrames,
  };
}

/**
 * Karaoke marker uchun faol so'zni aniqlash
 */
export function getActiveWordIndex(
  frameInScene: number,
  wordCount: number
): number {
  const wordIndex = Math.floor(frameInScene / FRAMES_PER_WORD);
  return Math.min(wordIndex, wordCount - 1);
}

export { FPS, MIN_SCENE_FRAMES, OUTRO_FRAMES };
