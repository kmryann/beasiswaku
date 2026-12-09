'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  Menu,
  MessageSquare,
  Mic,
  SlidersHorizontal,
  Target,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-white text-ink">
      {/* =====================================================================
          FIXED NAVBAR (Ringan & menyatu di atas Hero; berubah solid saat scroll)
          ===================================================================== */}
      <div
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#C8DCE0] text-accent shadow-sm'
            : 'bg-[#0D2F37]/20 backdrop-blur-[3px] border-white/10 text-white'
        }`}
      >
        <nav
          aria-label="Navigasi Utama"
          className="w-full px-(--gutter-x) min-h-19 flex items-center justify-between gap-6"
        >
          <Link href="/">
            <BrandLogo variant={scrolled ? 'dark' : 'light'} size="md" />
          </Link>

          <ul
            className={`hidden md:flex items-center gap-9 text-[15px] font-medium ${
              scrolled ? 'text-ink-secondary' : 'text-white/85'
            }`}
          >
            <li>
              <a
                href="#tentang"
                className={
                  scrolled
                    ? 'hover:text-primary transition-colors'
                    : 'hover:text-white transition-colors'
                }
              >
                Tentang
              </a>
            </li>
            <li>
              <a
                href="#fitur"
                className={
                  scrolled
                    ? 'hover:text-primary transition-colors'
                    : 'hover:text-white transition-colors'
                }
              >
                Fitur
              </a>
            </li>
            <li>
              <a
                href="#cara-kerja"
                className={
                  scrolled
                    ? 'hover:text-primary transition-colors'
                    : 'hover:text-white transition-colors'
                }
              >
                Cara Kerja
              </a>
            </li>
            <li>
              <a
                href="#testimoni"
                className={
                  scrolled
                    ? 'hover:text-primary transition-colors'
                    : 'hover:text-white transition-colors'
                }
              >
                Testimoni
              </a>
            </li>
          </ul>

          <div className="hidden md:flex items-center">
            <Link
              href="/register"
              prefetch={true}
              className={`inline-flex items-center justify-center gap-2 min-h-10 px-5 rounded-[10px] text-[14px] font-semibold transition-colors ${
                scrolled
                  ? 'bg-primary text-white hover:bg-primary-hover'
                  : 'border border-white/45 bg-white/8 text-white hover:bg-white/18 hover:border-white/75'
              }`}
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Buka menu navigasi"
            className={`md:hidden w-11 h-11 rounded-[10px] border flex items-center justify-center ${
              scrolled
                ? 'border-[#C8DCE0] bg-white text-accent'
                : 'border-white/30 bg-[#0D2F37]/45 text-white'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenuOpen ? (
          <div
            className={`md:hidden border-t px-(--gutter-x) py-5 space-y-4 ${
              scrolled
                ? 'bg-white border-[#C8DCE0] text-ink'
                : 'bg-primary-dark border-white/15 text-white'
            }`}
          >
            <ul className="space-y-2 text-[15px]">
              {[
                { href: '#tentang', label: 'Tentang' },
                { href: '#fitur', label: 'Fitur' },
                { href: '#cara-kerja', label: 'Cara Kerja' },
                { href: '#testimoni', label: 'Testimoni' },
              ].map((nav) => (
                <li key={nav.href}>
                  <a
                    href={nav.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-1.5 border-b ${
                      scrolled ? 'border-canvas' : 'border-white/10'
                    }`}
                  >
                    {nav.label}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full min-h-10.5 px-5 rounded-[10px] bg-[#5EEAD4] text-[14px] font-bold text-[#0F2F36]"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        ) : null}
      </div>

      {/* =====================================================================
          SEKSI 1: HERO (Komposisi diagonal ala hero.png — copy kiri agak menjorok & seimbang vertikal)
          ===================================================================== */}
      <header
        className="landing-hero relative w-full min-h-160 lg:h-screen lg:max-h-230 pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-19 lg:pb-0 flex flex-col justify-center text-white"
        id="hero"
      >
        {/* Area Copy Utama — menjorok ke dalam & tepat di tengah-nyaman seperti hero.png */}
        <div className="w-full px-(--gutter-x)">
          <div className="max-w-155 lg:ml-[clamp(2rem,4vw,4.5rem)] lg:pb-6">
            <h1 className="text-[clamp(2.125rem,4.9vw,4.15rem)] font-normal leading-[1.06] tracking-[-0.03em] text-white mb-5">
              Temukan beasiswa S1
              <br />
              yang paling pas
              <br />
              <span className="text-[#5EEAD4]">untukmu.</span>
            </h1>
            <p className="text-[clamp(0.975rem,1.15vw,1.1rem)] leading-[1.6] text-white/82 max-w-[38ch] mb-8">
              Cek kecocokan profil, rapikan berkas, dan latihan wawancara sampai siap daftar.
            </p>
            <Link
              href="/register"
              prefetch={true}
              className="inline-flex items-center justify-center gap-2.5 min-h-12 px-7 rounded-[10px] bg-[#5EEAD4] text-[15px] font-bold text-[#0F2F36] hover:bg-[#99F6E4] transition-colors"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-4.5 h-4.5" strokeWidth={2.2} />
            </Link>
          </div>
        </div>

        {/* 3 Poin Nilai Kanan-Bawah (Terjangkar di pojok kanan-bawah desktop agar tidak mendorong copy ke atas) */}
        <div className="w-full px-(--gutter-x) mt-12 lg:mt-0 lg:px-0 lg:w-auto lg:absolute lg:right-(--gutter-x) lg:bottom-10">
          <ul className="w-full max-w-85 lg:w-83 space-y-2.5">
            {[
              {
                Icon: Target,
                text: 'Rekomendasi sesuai profil S1 milikmu',
              },
              {
                Icon: FileCheck2,
                text: 'Review CV ATS & motivation letter',
              },
              {
                Icon: Mic,
                text: 'AI Mentor & simulasi wawancara',
              },
            ].map(({ Icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] bg-[#0D2F37]/58 backdrop-blur-md border border-white/15"
              >
                <span className="w-7 h-7 rounded-[7px] bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-[#5EEAD4]">
                  <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                </span>
                <span className="text-[13.5px] font-medium text-white/92 leading-snug">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main>
        {/* ===================================================================
            SEKSI 2: TENTANG (Terbuka & ringkas — tanpa strip angka & tanpa card)
            =================================================================== */}
        <section id="tentang" className="w-full bg-white py-(--section-py) px-(--gutter-x)">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-6 lg:gap-16 items-end pb-10 border-b border-[#C8DCE0]">
            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-widest text-primary mb-3">
                Tentang Beasiswaku
              </p>
              <h2 className="heading-balance text-[clamp(1.875rem,3vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.03em] text-accent">
                Persiapan beasiswa jadi lebih jelas dan terarah.
              </h2>
            </div>
            <p className="text-[15.5px] leading-[1.6] text-ink-secondary max-w-[42ch]">
              Bukan cuma kumpulan info. Beasiswaku bantu cek peluang dari profil S1 milikmu, lalu menemani persiapan berkas sampai benar-benar siap daftar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 pt-10">
            <div>
              <Compass className="w-6 h-6 text-primary mb-3.5" strokeWidth={1.75} />
              <h3 className="text-[17.5px] font-bold text-accent mb-1.5">Khusus Mahasiswa S1</h3>
              <p className="text-[14.5px] leading-[1.55] text-ink-secondary">
                Pilihan program dalam negeri dan pertukaran luar negeri yang aktif untuk jenjang S1.
              </p>
            </div>

            <div>
              <SlidersHorizontal
                className="w-6 h-6 text-primary mb-3.5"
                strokeWidth={1.75}
              />
              <h3 className="text-[17.5px] font-bold text-accent mb-1.5">Kecocokan Transparan</h3>
              <p className="text-[14.5px] leading-[1.55] text-ink-secondary">
                Langsung terlihat syarat mana yang sudah aman dan mana yang masih perlu kamu kejar.
              </p>
            </div>

            <div>
              <CheckCircle2
                className="w-6 h-6 text-primary mb-3.5"
                strokeWidth={1.75}
              />
              <h3 className="text-[17.5px] font-bold text-accent mb-1.5">Fokus 2 Target</h3>
              <p className="text-[14.5px] leading-[1.55] text-ink-secondary">
                Checklist, timeline, dan latihan berkas rapi di satu tempat biar tidak kewalahan.
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SEKSI 3: FITUR UTAMA (Terbuka, ringkas, TANPA angka)
            =================================================================== */}
        <section
          id="fitur"
          className="w-full bg-canvas border-t border-[#C8DCE0] py-(--section-py) px-(--gutter-x)"
        >
          <div className="max-w-160 mb-10 lg:mb-12">
            <p className="text-[12.5px] font-bold uppercase tracking-widest text-primary mb-3">
              Fitur Utama
            </p>
            <h2 className="heading-balance text-[clamp(1.875rem,2.9vw,2.5rem)] font-normal leading-[1.12] tracking-[-0.03em] text-accent">
              Semua kebutuhan persiapan di satu ruang kerja.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#BFD5DA]">
            {[
              {
                title: 'Rekomendasi & Cek Syarat',
                desc: 'Skor kecocokan otomatis lengkap dengan daftar syarat yang masih perlu dilengkapi.',
                Icon: Target,
              },
              {
                title: 'Checklist & Timeline Mundur',
                desc: 'Jadwal persiapan otomatis dari H-60 sampai deadline supaya tidak mepet.',
                Icon: CheckCircle2,
              },
              {
                title: 'Review CV ATS & Motivation Letter',
                desc: 'Cek kerapian CV dan alur esaimu agar nyambung dengan nilai penyelenggara.',
                Icon: FileCheck2,
              },
              {
                title: 'AI Mentor & Latihan Wawancara',
                desc: 'Diskusi strategi kapan saja dan latihan wawancara pakai suara maupun chat.',
                Icon: Mic,
              },
            ].map((feat, idx) => (
              <div
                key={feat.title}
                className={`py-8 border-b border-[#BFD5DA] flex items-start gap-4 ${
                  idx % 2 === 0 ? 'md:pr-10 md:border-r md:border-[#BFD5DA]' : 'md:pl-10'
                }`}
              >
                <feat.Icon className="w-6 h-6 text-primary shrink-0 mt-0.5" strokeWidth={1.8} />
                <div className="space-y-1.5">
                  <h3 className="text-[18.5px] font-bold tracking-[-0.015em] text-accent">
                    {feat.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-ink-secondary max-w-[44ch]">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            SEKSI 4: CARA KERJA (Satu-satunya seksi bernomor 1, 2, 3 — Pita #180D39)
            =================================================================== */}
        <section
          id="cara-kerja"
          className="w-full bg-accent text-white py-(--section-py) px-(--gutter-x)"
        >
          <div className="max-w-160 pb-10 border-b border-white/15">
            <p className="text-[12.5px] font-bold uppercase tracking-widest text-[#5EEAD4] mb-3">
              Cara Kerja
            </p>
            <h2 className="heading-balance text-[clamp(1.875rem,2.9vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.03em] text-white">
              Tiga langkah sederhana sampai siap daftar.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15 pt-10">
            {[
              {
                num: '1',
                title: 'Isi Profil S1',
                desc: 'Masukkan data kuliah dan pengalamanmu lewat 3 langkah singkat.',
              },
              {
                num: '2',
                title: 'Pilih 1–2 Target',
                desc: 'Tentukan beasiswa incaran untuk membuka checklist dan review berkas.',
              },
              {
                num: '3',
                title: 'Siapkan & Daftar',
                desc: 'Bereskan berkas dan latihan wawancara sampai 100%, lalu daftar di situs resmi.',
              },
            ].map((step, idx) => (
              <div
                key={step.num}
                className={`py-6 md:py-0 flex flex-col gap-2.5 ${
                  idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'
                }`}
              >
                <span className="text-[40px] font-normal leading-none tracking-[-0.04em] text-[#5EEAD4] tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-[18.5px] font-bold text-white mt-1">{step.title}</h3>
                <p className="text-[14.5px] leading-[1.6] text-white/80">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            SEKSI 5: TESTIMONI (Ringkas & Terbuka — Tanpa Card)
            =================================================================== */}
        <section
          id="testimoni"
          className="w-full bg-white py-(--section-py) px-(--gutter-x)"
        >
          <div className="max-w-160 mb-10">
            <p className="text-[12.5px] font-bold uppercase tracking-widest text-primary mb-3">
              Testimoni
            </p>
            <h2 className="heading-balance text-[clamp(1.875rem,2.9vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.03em] text-accent">
              Cerita mahasiswa yang sudah mencoba.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#C8DCE0] border-t border-[#C8DCE0]">
            {[
              {
                quote:
                  'Baru sadar profilku paling kuat di riset. Jadi nggak buang waktu daftar beasiswa yang kurang pas.',
                name: 'Dimas Pratama',
                meta: 'Teknik Elektro · Sem 5',
                avatar: '/images/avatar-1.jpg',
              },
              {
                quote:
                  'Review motivation letter langsung nunjukin bagian mana yang masih umum. Revisinya jadi jauh lebih cepat.',
                name: 'Aulia Rahma',
                meta: 'Ilmu Komunikasi · Sem 4',
                avatar: '/images/avatar-2.jpg',
              },
              {
                quote:
                  'Feedback per soal di latihan wawancara bikin jawabanku jauh lebih rapi dan lebih tenang.',
                name: 'Clarissa Wijaya',
                meta: 'Sistem Informasi · Sem 6',
                avatar: '/images/avatar-3.jpg',
              },
            ].map((item, idx) => (
              <figure
                key={item.name}
                className={`py-8 md:py-9 flex flex-col justify-between gap-7 ${
                  idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'
                }`}
              >
                <div className="space-y-2.5">
                  <MessageSquare className="w-4.5 h-4.5 text-primary" strokeWidth={1.75} />
                  <blockquote className="text-[15.5px] leading-[1.6] text-ink">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={`Foto profil ${item.name}`}
                    width={42}
                    height={42}
                    className="w-10.5 h-10.5 rounded-full object-cover border border-[#C8DCE0] shrink-0"
                  />
                  <div>
                    <p className="text-[14.5px] font-bold text-accent">{item.name}</p>
                    <p className="text-[12.5px] text-ink-secondary">{item.meta}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ===================================================================
            SEKSI 6: PITA CTA PENUTUP (#2A8E9E Penuh — 1 CTA)
            =================================================================== */}
        <section className="w-full bg-primary text-white py-14 px-(--gutter-x)">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <h2 className="text-[clamp(1.625rem,2.4vw,2.125rem)] font-normal leading-[1.18] tracking-tight max-w-140">
              Penasaran beasiswa S1 mana yang paling cocok buatmu?
            </h2>
            <Link
              href="/register"
              prefetch={true}
              className="inline-flex items-center gap-2 min-h-11.5 px-6 rounded-[10px] bg-white text-accent text-[15px] font-bold hover:bg-canvas transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </section>
      </main>

      {/* =====================================================================
          FOOTER (Ringkas & Proporsional)
          ===================================================================== */}
      <footer
        id="footer"
        className="w-full bg-white border-t border-[#C8DCE0] py-6 px-(--gutter-x)"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <Link href="/">
              <BrandLogo variant="dark" size="sm" />
            </Link>
            <span className="hidden sm:inline text-[#C8DCE0]" aria-hidden="true">|</span>
            <p className="text-[13.5px] text-ink-secondary">
              Teman persiapan beasiswa personal khusus mahasiswa S1 di Indonesia.
            </p>
          </div>

          <p className="text-[13px] text-ink-muted shrink-0">
            &copy; 2026 Beasiswaku. Hak cipta dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}
