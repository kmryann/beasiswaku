import type { Metadata } from 'next';
import './globals.css';
import { BeasiswakuProvider } from '@/context/BeasiswakuContext';

export const metadata: Metadata = {
  title: 'Beasiswaku — Rekomendasi & Persiapan Beasiswa S1',
  description:
    'Platform rekomendasi dan persiapan beasiswa personal khusus mahasiswa S1 di Indonesia—dari penilaian profil hingga siap mendaftar.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="font-sans bg-[#E9F3F4] text-[#1D1E20] antialiased">
        <BeasiswakuProvider>{children}</BeasiswakuProvider>
      </body>
    </html>
  );
}
