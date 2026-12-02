'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, Eye, EyeOff } from 'lucide-react';
import { AuthSplitShell } from '@/components/AuthSplitShell';
import { AutoFillButton } from '@/components/AutoFillButton';
import { BrandLogo } from '@/components/BrandLogo';
import { useBeasiswaku } from '@/context/BeasiswakuContext';

export default function RegisterPage() {
  const router = useRouter();
  const { registerAccount } = useBeasiswaku();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    router.prefetch('/onboarding');
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [router]);

  const hasData = Boolean(name.trim() || email.trim() || password.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTransitioning) return;

    const cleanName = name.trim() || 'Mahasiswa S1';
    registerAccount(cleanName, email || 'mahasiswa@kampus.ac.id');
    setIsTransitioning(true);

    timerRef.current = window.setTimeout(() => {
      router.push('/onboarding');
    }, 1150);
  };

  const handleFillDemo = () => {
    setName('Raka Pratama');
    setEmail('raka.pratama@mail.ugm.ac.id');
    setPassword('demo-beasiswaku-2026');
  };

  const handleClear = () => {
    setName('');
    setEmail('');
    setPassword('');
  };

  if (isTransitioning) {
    const firstName = (name.trim() || 'Teman').split(' ')[0];
    return (
      <div className="min-h-screen w-full bg-[#E9F3F4] flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-[440px] bg-white border border-[#C8DCE0] rounded-[24px] p-8 sm:p-9 text-center space-y-6 animate-fade-slide-up shadow-[0_18px_48px_rgba(24,13,57,0.08)]">
          <div className="flex justify-center">
            <BrandLogo variant="dark" size="sm" />
          </div>

          <div className="flex justify-center">
            <span className="w-16 h-16 rounded-full bg-[#2A8E9E] text-white flex items-center justify-center ring-8 ring-[#2A8E9E]/15 animate-pop-check">
              <Check className="w-8 h-8" strokeWidth={2.6} />
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#2A8E9E]">
              Akun Berhasil Dibuat
            </p>
            <h1 className="text-[23px] font-bold tracking-[-0.02em] text-[#180D39]">
              Selamat datang, {firstName}.
            </h1>
            <p className="text-[14px] text-[#516166] leading-relaxed">
              Menyiapkan 3 langkah singkat untuk mengisi profil S1 milikmu...
            </p>
          </div>

          <div className="w-full h-1.5 bg-[#E9F3F4] rounded-full overflow-hidden">
            <div className="h-full bg-[#2A8E9E] rounded-full animate-register-progress" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AuthSplitShell
      mode="register"
      kicker="Mulai Sekarang"
      headline="Cek peluang beasiswa S1 dalam 2 menit."
      points={[
        'Isi profil singkat atau pakai contoh profil',
        'Rekomendasi transparan beserta celah syarat',
        'Review CV, esai, dan latihan wawancara di satu tempat',
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[26px] font-normal tracking-[-0.025em] text-[#180D39]">
              Buat akun baru
            </h2>
            <p className="text-[14px] text-[#516166] mt-1">
              Lanjut isi profil S1 untuk membuka rekomendasi.
            </p>
          </div>
          <AutoFillButton
            onFill={handleFillDemo}
            onClear={handleClear}
            isFilled={hasData}
            fillLabel="Isi Contoh Akun"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-[13.5px] font-semibold text-[#180D39]">
              Nama Lengkap
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Raka Pratama"
              className="w-full h-11 px-3.5 rounded-[10px] border border-[#C8DCE0] bg-white text-[14.5px] text-[#1D1E20] placeholder:text-[#708186] focus:border-[#2A8E9E] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-[13.5px] font-semibold text-[#180D39]">
              Email Mahasiswa
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@mahasiswa.ac.id"
              className="w-full h-11 px-3.5 rounded-[10px] border border-[#C8DCE0] bg-white text-[14.5px] text-[#1D1E20] placeholder:text-[#708186] focus:border-[#2A8E9E] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-[13.5px] font-semibold text-[#180D39]">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full h-11 pl-3.5 pr-11 rounded-[10px] border border-[#C8DCE0] bg-white text-[14.5px] text-[#1D1E20] placeholder:text-[#708186] focus:border-[#2A8E9E] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] flex items-center justify-center text-[#708186] hover:text-[#180D39]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[14.5px] font-semibold flex items-center justify-center gap-2 hover:bg-[#227785] transition-colors mt-3"
          >
            <span>Buat Akun</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </form>

        <p className="text-center text-[13.5px] text-[#516166] pt-1">
          Sudah punya akun?{' '}
          <Link href="/login" prefetch={true} className="font-bold text-[#2A8E9E] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </AuthSplitShell>
  );
}
