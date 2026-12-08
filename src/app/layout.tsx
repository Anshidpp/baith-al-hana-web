import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { SettingsProvider } from '@/lib/settings';
import Sprite from '@/components/Sprite';

const en = Inter({ subsets: ['latin'], variable: '--f-en', display: 'swap' });
const ar = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'], variable: '--f-ar', display: 'swap' });

export const metadata: Metadata = { title: 'Baith Al Hana', description: 'Retail and wholesale household products in Saudi Arabia.' };

// sets theme + direction before first paint to avoid a flash
const init = `try{var d=document.documentElement,t=localStorage.getItem('bh-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');d.dataset.theme=t;if(localStorage.getItem('bh-lang')==='ar'){d.lang='ar';d.dir='rtl'}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" className={`${en.variable} ${ar.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: init }} /></head>
      <body>
        <Sprite />
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
