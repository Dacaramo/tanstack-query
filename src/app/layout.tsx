import type { Metadata } from 'next';
import { Providers } from '@/components/Providers';
import Link from 'next/link';
import { Toaster } from 'react-hot-toast';

import './globals.css';

export const metadata: Metadata = {
  title: 'Maestría en Tanstack Query',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='es'
      data-theme='dark'
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Providers>
          <Toaster position='top-right' />
          <div className='navbar bg-base-300'>
            <div className='flex-1'>
              <Link
                href='/'
                className='btn btn-ghost text-xl'
              >
                🎬 Tanstack Query
              </Link>
            </div>
            <div className='flex-none gap-4'>
              {/* Menu de navegación */}
              <ul className='menu menu-horizontal px-1'>
                <li>
                  <Link href='/'>Inicio</Link>
                </li>
                <li>
                  <Link href='/discover'>Descubrir</Link>
                </li>
                <li>
                  <Link href='/search'>Buscar</Link>
                </li>
                <li>
                  <Link href='/favorites'>Favoritos</Link>
                </li>
              </ul>
            </div>
          </div>
          {/* Contenido principal de las páginas */}
          <main className='min-h-screen bg-base-100'>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
