// Dizayn tokenlari — bitta joyda ranglar va o'lchamlar

export const THEME = {
  // Asosiy ranglar
  background: '#0f0f0f',
  text: '#ffffff',
  accent: '#FFC24B', // sariq marker
  
  // Xavfsiz zona (ijtimoiy tarmoq UI yopadigan joylar)
  safeZoneTop: 180,
  safeZoneBottom: 180,
  safeZoneLeft: 80,
  safeZoneRight: 80,
  
  // Video o'lchami (9:16 vertikal)
  width: 1080,
  height: 1920,
  
  // Shrift
  fontSize: 72,
  fontFamily: 'Inter',
};

export type Theme = typeof THEME;
