# Matndan Qisqa Video Yasovchi 🎬

Brauzerda matndan animatsiyali vertikal video (Reels/Shorts/TikTok) yaratuvchi veb-ilova.

## Xususiyatlari

- ✅ Matnni avtomatik sahnalarga bo'lish
- ✅ Kinetik tipografika animatsiyasi
- ✅ Karaoke effekti (faol so'z ostida marker)
- ✅ Rang tanlagich (urg'u rangini o'zgartirish)
- ✅ Jonli preview brauzerda
- ✅ MP4 formatida yuklab olish
- ✅ To'liq brauzerda ishlaydi - serversiz

## Texnologiyalar

- React 19 + TypeScript 5.8
- Vite (build tool)
- Remotion Player (preview)
- Remotion Web Renderer (eksport)
- WebCodecs API (video kodlash)

## O'rnatish va ishga tushirish

```bash
# Bog'liqliklarni o'rnatish
npm install

# Development serverini ishga tushirish
npm run dev

# Production build
npm run build

# Tiplarni tekshirish
npm run typecheck
```

## Foydalanish

1. Saytni oching (`npm run dev` dan keyin ko'rsatilgan URL)
2. Matn maydoniga matn kiriting
3. Urg'u rangini tanlang
4. Preview'da videoni ko'ring
5. "Yuklab olish" tugmasini bosing

## Cheklovlar

- Eksport faqat WebCodecs API qo'llab-quvvatlaydigan brauzerlarda ishlaydi (Chrome, Edge)
- Tavsiya etilgan maksimal matn: ~500 so'z (~60 soniya video)
- Faqat lotin yozuvi qo'llab-quvvatlanadi

## Deploy

Loyiha statik hosting'larga muammosiz joylanadi:

```bash
# Build qilish
npm run build

# Vercel ga deploy
vercel

# Yoki Netlify ga
netlify deploy --dir=dist
```

## Litsenziya

MIT
