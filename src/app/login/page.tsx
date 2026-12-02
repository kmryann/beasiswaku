'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { AuthSplitShell } from '@/components/AuthSplitShell';
import { AutoFillButton } from '@/components/AutoFillButton';
import { useBeasiswaku } from '@/context/BeasiswakuContext';

export default function LoginPage() {
  const router = useRouter();
  const { session, login, loginDemo } = useBeasiswaku();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const hasData = Boolean(email.trim() || password.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === 'raka.pratama@mail.ugm.ac.id') {
      loginDemo();
      router.push('/dashboard');
      return;
    }

    const derivedName = email.split('@')[0]?.replace(/[._-]/g, ' ') || 'Mahasiswa S1';
    const isReturningOnboardedUser =
      session.onboardingCompleted && session.email.trim().toLowerCase() === cleanEmail;
    login(derivedName, email || 'mahasiswa@kampus.ac.id');
    router.push(isReturningOnboardedUser ? '/dashboard' : '/onboarding');
  };

  const handleFillDemo = () => {
    setEmail('raka.pratama@mail.ugm.ac.id');
    setPassword('demo-beasiswaku-2026');
  };

  const handleClear = () => {
    setEmail('');
    setPassword('');
  };

  return (
    <AuthSplitShell
      mode="login"
      kicker="Selamat Datang Kembali"
      headline="Lanjutkan persiapan beasiswamu."
      points={[
        'Pantau progres hingga 2 target beasiswa S1',
        'Review CV ATS, esai, dan latihan wawancara',
        'Progres tersimpan otomatis di browser',
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-[26px] font-normal tracking-[-0.025em] text-[#180D39]">
              Masuk ke akunmu
            </h2>
            <p className="text-[14px] text-[#516166] mt-1">
              Gunakan email &amp; kata sandimu untuk lanjut.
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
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
            <span>Login</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </form>

        <p className="text-center text-[13.5px] text-[#516166] pt-1">
          Belum punya akun?{' '}
          <Link href="/register" prefetch={true} className="font-bold text-[#2A8E9E] hover:underline">
            Buat Akun
          </Link>
        </p>
      </div>
    </AuthSplitShell>
  );
}
