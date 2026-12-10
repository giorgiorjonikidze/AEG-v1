// ── Site fonts, self-hosted ──────────────────────────────────────────────────
// The woff2 files live in src/fonts/web (from Google Fonts, SIL OFL). Loading
// them with next/font/local means builds never download fonts from Google —
// next/font/google started failing on Vercel's build machines (Dec 2026).
// next/font still adds preload links and size-adjusted fallbacks.

import localFont from 'next/font/local'

export const cormorant = localFont({
  src: [{ path: '../fonts/web/cormorant-garamond-400-700.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-cormorant',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

export const dmSans = localFont({
  src: [{ path: '../fonts/web/dm-sans-400-500.woff2', weight: '400 500', style: 'normal' }],
  variable: '--font-dm-sans',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const hanken = localFont({
  src: [{ path: '../fonts/web/hanken-grotesk-400-700.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-hanken',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const spectral = localFont({
  src: [
    { path: '../fonts/web/spectral-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/web/spectral-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/web/spectral-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-spectral',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
  adjustFontFallback: 'Times New Roman',
})

// Georgian glyphs for the Georgian version of the Tour Agreement (/en/agreement).
export const kaSans = localFont({
  src: [{ path: '../fonts/web/noto-sans-georgian-400-700.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-ka-sans',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
})

export const kaSerif = localFont({
  src: [{ path: '../fonts/web/noto-serif-georgian-500.woff2', weight: '500', style: 'normal' }],
  variable: '--font-ka-serif',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
})
