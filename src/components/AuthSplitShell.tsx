'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';

interface AuthSplitShellProps {
  mode: 'login' | 'register';
  kicker: string;
  headline: string;
  points: string[];
  children: React.ReactNode;
}

export function AuthSplitShell({
  mode,
  kicker,
  headline,
  points,
  children,
}: AuthSplitShellProps) {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Panel Kiri: Gradien Brand #180D39 -> #2A8E9E (ringkas di mobile agar form langsung terlihat) */}
      <aside
        className="lg:col-span-5 relative overflow-hidden text-white px-5 py-4 sm:px-8 sm:py-5 lg:p-14 flex flex-col justify-between lg:gap-12"
        style={{
          backgroundImage:
            'radial-gradient(circle at 88% 18%, rgba(94, 234, 212, 0.18), transparent 44%), linear-gradient(155deg, #180D39 0%, #163B57 54%, #2A8E9E 100%)',
        }}
      >
        {/* Pola grid garis tipis (selaras dengan banner SVG) */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.07]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="auth-grid" width="36" height="36" patternUnits="userSpaceOnUse">
              <path
                d="M 36 0 L 0 0 0 36"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#auth-grid)" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link href="/">
            <BrandLogo variant="light" size="md" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Beranda</span>
          </Link>
        </div>

        <div className="hidden lg:block relative z-10 space-y-6 max-w-md">
          <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#5EEAD4]">
            {kicker}
          </p>
          <h1 className="text-[32px] lg:text-[40px] font-normal leading-[1.1] tracking-[-0.03em]">
            {headline}
          </h1>
          <ul className="space-y-3.5 pt-2 text-[14.5px] text-white/90">
            {points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4.5 h-4.5 text-[#5EEAD4] shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <span className="leading-snug">{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="hidden lg:block relative z-10 text-[12.5px] text-white/70">
          Khusus mahasiswa aktif S1 perguruan tinggi di Indonesia · 14 Beasiswa Terkurasi
        </p>
      </aside>

      {/* Panel Kanan: Form Bersih dengan Tab Switcher Login | Buat Akun */}
      <main className="lg:col-span-7 bg-[#FAFDFE] flex items-start lg:items-center justify-center px-4 py-6 sm:p-10 lg:p-16">
        <div className="w-full max-w-[440px] space-y-7">
          {/* Tab Switcher Garis Bawah: Buat Akun di Kiri, Login di Kanan */}
          <nav
            aria-label="Pilih mode autentikasi"
            className="grid grid-cols-2 border-b border-[#C8DCE0]"
          >
            <Link
              href="/register"
              prefetch={true}
              aria-current={mode === 'register' ? 'page' : undefined}
              className={`pb-3.5 text-center text-[15px] border-b-2 -mb-px transition-colors ${
                mode === 'register'
                  ? 'border-[#2A8E9E] text-[#180D39] font-bold'
                  : 'border-transparent text-[#708186] font-medium hover:text-[#1D1E20]'
              }`}
            >
              Buat Akun
            </Link>
            <Link
              href="/login"
              prefetch={true}
              aria-current={mode === 'login' ? 'page' : undefined}
              className={`pb-3.5 text-center text-[15px] border-b-2 -mb-px transition-colors ${
                mode === 'login'
                  ? 'border-[#2A8E9E] text-[#180D39] font-bold'
                  : 'border-transparent text-[#708186] font-medium hover:text-[#1D1E20]'
              }`}
            >
              Login
            </Link>
          </nav>

          {children}
        </div>
      </main>
    </div>
  );
}
