'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Compass, Loader2, SlidersHorizontal, Sparkles } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { SCHOLARSHIPS } from '@/data/scholarships';

export const MATCHING_STAGES = [
  {
    title: 'Membaca profil S1 dan kriteria akademikmu',
    detail: 'Memeriksa rumpun ilmu, semester aktif, IPK, serta sertifikasi bahasa Inggris.',
    targetProgress: 36,
    Icon: SlidersHorizontal,
  },
  {
    title: 'Mencocokkan dengan 14 beasiswa aktif dalam & luar negeri',
    detail: 'Menyelaraskan peluang prestasi, bantuan UKT, kepemimpinan, dan pertukaran S1.',
    targetProgress: 76,
    Icon: Compass,
  },
  {
    title: 'Menghitung skor kecocokan & menyusun analisis celah',
    detail: 'Menyiapkan peringkat kecocokan beserta alasan cocok dan syarat yang perlu dilengkapi.',
    targetProgress: 96,
    Icon: Sparkles,
  },
];

interface MatchingLoaderScreenProps {
  stage: number; // 0, 1, 2 = proses; 3 = selesai 100%
  heading?: string;
  profileSummary?: string;
  withHeader?: boolean;
}

export function MatchingLoaderScreen({
  stage,
  heading = 'Mencari rekomendasi beasiswa terbaik untukmu',
  profileSummary,
  withHeader = true,
}: MatchingLoaderScreenProps) {
  const isComplete = stage >= MATCHING_STAGES.length;
  const clampedStageIdx = Math.min(stage, MATCHING_STAGES.length - 1);
  const activeStage = MATCHING_STAGES[clampedStageIdx] || MATCHING_STAGES[0];
  const targetPercent = isComplete ? 100 : activeStage.targetProgress;

  const [displayPercent, setDisplayPercent] = useState(6);
  const displayPercentRef = useRef(6);
  const [scanIndex, setScanIndex] = useState(0);

  // Animasi angka & bar persentase yang mengalir mulus (bukan loncat kaku)
  useEffect(() => {
    let rafId = 0;
    const startTime = performance.now();
    const duration = isComplete ? 320 : 850;
    const startVal = displayPercentRef.current;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startVal + (targetPercent - startVal) * eased);
      displayPercentRef.current = next;
      setDisplayPercent(next);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [targetPercent, isComplete]);

  // Ticker halus nama beasiswa yang sedang dipindai
  useEffect(() => {
    if (isComplete) return;
    const interval = window.setInterval(() => {
      setScanIndex((prev) => (prev + 1) % SCHOLARSHIPS.length);
    }, 320);
    return () => window.clearInterval(interval);
  }, [isComplete]);

  const scannedScholarship = SCHOLARSHIPS[scanIndex];
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - displayPercent / 100);

  const card = (
    <div className="w-full max-w-[600px] bg-white border border-[#C8DCE0] rounded-[24px] p-5 sm:p-10 space-y-5 sm:space-y-7 shadow-[0_18px_48px_rgba(24,13,57,0.06)] animate-fade-slide-up">
      {/* Bagian Atas: Cincin Progres Halus + Pulse Ring + Heading */}
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative w-28 h-28 flex items-center justify-center">
          {/* Cincin denyut lembut saat sedang memindai */}
          {!isComplete ? (
            <span
              className="absolute inset-2 rounded-full border-2 border-[#2A8E9E]/35 animate-scan-pulse"
              aria-hidden="true"
            />
          ) : null}

          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r={radius} fill="none" stroke="#E9F3F4" strokeWidth="6.5" />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={isComplete ? '#15803D' : '#2A8E9E'}
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke] duration-300"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {isComplete ? (
              <span className="w-11 h-11 rounded-full bg-[#15803D] text-white flex items-center justify-center animate-pop-check">
                <Check className="w-6 h-6" strokeWidth={2.6} />
              </span>
            ) : (
              <>
                <span className="text-[24px] font-bold text-[#180D39] tabular-nums leading-none">
                  {displayPercent}%
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#708186] mt-1">
                  Analisis
                </span>
              </>
            )}
          </div>
        </div>

        <div className="space-y-1.5 max-w-md">
          <p
            className={`text-[11.5px] font-bold uppercase tracking-[0.09em] transition-colors ${
              isComplete ? 'text-[#15803D]' : 'text-[#2A8E9E]'
            }`}
          >
            {isComplete ? 'Pencocokan Selesai' : 'Mesin Pencocokan Beasiswaku'}
          </p>
          <h1 className="text-[22px] sm:text-[26px] font-normal tracking-[-0.025em] text-[#180D39] leading-snug">
            {isComplete ? 'Rekomendasi personalmu sudah siap!' : heading}
          </h1>
          <p className="text-[13.5px] text-[#516166] leading-relaxed">
            {isComplete
              ? 'Membuka daftar beasiswa S1 dengan skor kecocokan terbaik untukmu...'
              : activeStage.detail}
          </p>
          {profileSummary ? (
            <p className="text-[12.5px] font-medium text-[#708186] pt-1 tabular-nums">
              Profil: <span className="text-[#180D39] font-semibold">{profileSummary}</span>
            </p>
          ) : null}
        </div>
      </div>

      {/* Bar Progres Halus dengan Shimmer Pemindaian + Ticker Beasiswa */}
      <div className="space-y-2.5">
        <div className="w-full h-2 bg-[#E9F3F4] rounded-[4px] overflow-hidden relative">
          <div
            className={`h-full relative overflow-hidden transition-[background-color] duration-300 ${
              isComplete ? 'bg-[#15803D]' : 'bg-[#2A8E9E]'
            }`}
            style={{ width: `${displayPercent}%` }}
          >
            {!isComplete ? (
              <span
                className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-scan-shimmer"
                aria-hidden="true"
              />
            ) : null}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 text-[12.5px] min-h-[20px]">
          {isComplete ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#15803D]">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
              <span>14 program beasiswa S1 selesai dievaluasi</span>
            </span>
          ) : (
            <span
              key={scannedScholarship.id}
              className="text-[#516166] truncate animate-ticker-in"
            >
              Memeriksa:{' '}
              <strong className="text-[#180D39] font-semibold">
                {scannedScholarship.name}
              </strong>
            </span>
          )}
          <span
            className={`font-bold tabular-nums shrink-0 ${
              isComplete ? 'text-[#15803D]' : 'text-[#2A8E9E]'
            }`}
          >
            {isComplete ? '14/14' : `${scanIndex + 1}/14`}
          </span>
        </div>
      </div>

      {/* 3 Tahap Pencocokan dengan Highlight Aktif yang Jelas */}
      <ol className="space-y-2 pt-3 border-t border-[#E9F3F4]">
        {MATCHING_STAGES.map((st, idx) => {
          const isDone = isComplete || idx < stage;
          const isCurrent = !isComplete && idx === stage;
          const StageIcon = st.Icon;

          return (
            <li
              key={st.title}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] border text-[13.5px] transition-all duration-300 ${
                isCurrent
                  ? 'bg-[#F3F9FA] border-[#2A8E9E]/40 text-[#180D39]'
                  : isDone
                  ? 'bg-white border-transparent text-[#15803D]'
                  : 'bg-white border-transparent text-[#708186]'
              }`}
            >
              {isDone ? (
                <span className="w-6 h-6 rounded-full bg-[#15803D] text-white flex items-center justify-center shrink-0 animate-pop-check">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                </span>
              ) : isCurrent ? (
                <span className="w-6 h-6 rounded-full bg-[#2A8E9E]/15 text-[#2A8E9E] flex items-center justify-center shrink-0">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={2.4} />
                </span>
              ) : (
                <span className="w-6 h-6 rounded-full border border-[#D5E5E8] bg-[#FAFDFE] text-[#94A3B8] flex items-center justify-center shrink-0">
                  <StageIcon className="w-3 h-3" strokeWidth={2} />
                </span>
              )}

              <span className={`flex-1 leading-snug ${isDone || isCurrent ? 'font-semibold' : 'font-medium'}`}>
                {st.title}
              </span>

              {isDone ? (
                <span className="text-[11.5px] font-bold text-[#15803D] shrink-0">Selesai</span>
              ) : isCurrent ? (
                <span className="text-[11.5px] font-bold text-[#2A8E9E] shrink-0">Proses</span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );

  if (!withHeader) {
    return (
      <div className="min-h-[70vh] w-full flex items-center justify-center py-8">{card}</div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#E9F3F4] text-[#1D1E20] flex flex-col">
      <header className="w-full bg-white border-b border-[#D5E5E8] px-4 sm:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        <BrandLogo variant="dark" size="md" />
        <span
          className={`text-[13px] font-semibold tabular-nums transition-colors ${
            isComplete ? 'text-[#15803D]' : 'text-[#2A8E9E]'
          }`}
        >
          <span className="hidden sm:inline">
            {isComplete ? 'Rekomendasi Siap · 100%' : `Menyiapkan Rekomendasi · ${displayPercent}%`}
          </span>
          <span className="sm:hidden">{isComplete ? 'Siap · 100%' : `${displayPercent}%`}</span>
        </span>
      </header>
      <main className="flex-1 w-full flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10">{card}</main>
    </div>
  );
}
