import { DM_Mono } from 'next/font/google'
import { Newsreader } from 'next/font/google'
import { VT323 } from 'next/font/google'
import { Instrument_Serif } from 'next/font/google'

export const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-newsreader',
  display: 'swap',
  style: ['normal', 'italic'],
})

export const vt323 = VT323({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-vt323',
  display: 'swap',
})

// Xanh Mono from Google Fonts
// Note: Next.js doesn't have Xanh Mono in their font list, so we'll load it via CSS
// The font will be loaded in layout.tsx via a link tag
export const xanhMono = {
  variable: '--font-xanh-mono',
  className: 'font-xanh-mono',
}

export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-instrument-serif',
  display: 'swap',
  style: ['normal', 'italic'],
})
