'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  Lock,
  Mic,
  Plus,
  Send,
  Sparkles,
  Target,
} from 'lucide-react';
import { MatchScoreRing } from '@/components/MatchScoreRing';
import { DeadlineDisplay } from '@/components/DeadlineDisplay';
import { navigateWorkspace } from '@/components/WorkspaceRouter';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { getScholarshipById, SCHOLARSHIPS } from '@/data/scholarships';
import { formatIndonesianDate, getDaysRemaining } from '@/lib/dateUtils';
import { getProactiveMentorGreeting } from '@/lib/simulationEngines';

const MATCH_THRESHOLD = 70;

export default function DashboardPage() {
  const {
    profile,
    targetIds,
    evaluations,
    addTarget,
    getTargetProgress,
    setMentorOpen,
    showToast,
  } = useBeasiswaku();

  const activeTargets = useMemo(() => {
    return targetIds
      .map((id) => {
        const s = getScholarshipById(id);
        if (!s) return null;
        return {
          scholarship: s,
          progress: getTargetProgress(id),
          daysLeft: getDaysRemaining(s.deadline),
          evaluation: evaluations[id],
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .sort((a, b) => a.daysLeft - b.daysLeft);
  }, [targetIds, getTargetProgress, evaluations]);

  const matchedRecommendations = useMemo(() => {
    return SCHOLARSHIPS.map((s) => ({ scholarship: s, evaluation: evaluations[s.id] }))
      .filter((item) => item.evaluation.score >= MATCH_THRESHOLD)
      .sort((a, b) => b.evaluation.score - a.evaluation.score);
  }, [evaluations]);

  const { compactRecommendations, remainingMatchedCount } = useMemo(() => {
    const nonTarget = matchedRecommendations.filter(
      (item) => !targetIds.includes(item.scholarship.id)
    );
    return {
      compactRecommendations: nonTarget.slice(0, 2),
      remainingMatchedCount: Math.max(0, nonTarget.length - 2),
    };
  }, [matchedRecommendations, targetIds]);

  const primaryFocus = activeTargets[0];
  const [selectedTargetIndex, setSelectedTargetIndex] = useState(0);
  const safeTargetIndex =
    activeTargets.length > 0 ? Math.min(selectedTargetIndex, activeTargets.length - 1) : 0;
  const displayedTarget = activeTargets[safeTargetIndex];

  const getNextStepForTarget = (item: NonNullable<typeof primaryFocus>) => {
    const slug = item.scholarship.slug;
    if (!item.progress.checklistDone) {
      return {
        label: 'Lanjut Checklist',
        href: `/target/${slug}/checklist`,
      };
    }
    if (!item.progress.cvDone) {
      return {
        label: 'Lanjut CV ATS',
        href: `/target/${slug}/cv-review`,
      };
    }
    if (!item.progress.motletDone) {
      return {
        label: 'Lanjut Esai',
        href: `/target/${slug}/motivation-letter`,
      };
    }
    if (!item.progress.interviewDone) {
      return {
        label: 'Latihan Wawancara',
        href: `/target/${slug}/wawancara`,
      };
    }
    return {
      label: item.progress.isSubmitted ? 'Sudah Mendaftar' : 'Buka Siap Daftar',
      href: `/target/${slug}/siap-daftar`,
      isSubmitted: item.progress.isSubmitted,
    };
  };

  const mentorAdvice = useMemo(
    () =>
      getProactiveMentorGreeting(
        '/dashboard',
        profile,
        displayedTarget?.scholarship,
        displayedTarget?.evaluation,
        targetIds.length
      ),
    [profile, displayedTarget, targetIds.length]
  );

  const handleQuickTarget = (scholarshipId: string, slug: string) => {
    const res = addTarget(scholarshipId);
    if (res.ok) {
      navigateWorkspace(`/target/${slug}/checklist`);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Header Ringkas */}
      <div className="flex flex-wrap items-end justify-between gap-3 shrink-0">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E] mb-0.5">
            Ringkasan Persiapan
          </p>
          <h1 className="text-[24px] [@media(min-height:840px)]:text-[28px] font-normal tracking-[-0.025em] text-[#180D39] leading-tight">
            Halo, {profile.fullName ? profile.fullName.split(' ')[0] : 'Mahasiswa S1'}.
          </h1>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Link
            href="/katalog"
            className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial h-9 [@media(min-height:840px)]:h-10 px-4 rounded-[10px] border border-[#C8DCE0] bg-white text-[13px] [@media(min-height:840px)]:text-[13.5px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E] hover:text-[#2A8E9E] transition-colors"
          >
            <Compass className="w-4 h-4" strokeWidth={1.85} />
            <span>Katalog</span>
          </Link>
          <Link
            href="/rekomendasi"
            className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial h-9 [@media(min-height:840px)]:h-10 px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13px] [@media(min-height:840px)]:text-[13.5px] font-semibold hover:bg-[#227785] transition-colors"
          >
            <Award className="w-4 h-4" strokeWidth={1.85} />
            <span>Lihat Rekomendasi</span>
          </Link>
        </div>
      </div>

      {/* BLOK 1: Strip Metrik 3 Kolom (padat 3 kolom di mobile agar Target Aktif langsung terlihat) */}
      <section className="bg-white border border-[#C8DCE0] rounded-[18px] overflow-hidden grid grid-cols-3 divide-x divide-[#D5E5E8] shrink-0">
        <div className="px-3 py-3 sm:px-5 sm:py-2.5 [@media(min-height:840px)]:py-4 flex items-center justify-between gap-2 sm:gap-3">
          <div className="min-w-0">
            <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.07em] text-[#708186] truncate">
              <span className="sm:hidden">Target</span>
              <span className="hidden sm:inline">Target Aktif</span>
            </p>
            <p className="text-[19px] sm:text-[20px] [@media(min-height:840px)]:text-[24px] font-bold text-[#180D39] tabular-nums leading-tight mt-0.5">
              {activeTargets.length}
              <span className="text-[13px] sm:text-[14px] font-medium text-[#708186]">/2</span>
            </p>
          </div>
          <span className="hidden sm:flex w-9 h-9 [@media(min-height:840px)]:w-10 [@media(min-height:840px)]:h-10 rounded-[11px] bg-[#F3F9FA] text-[#2A8E9E] items-center justify-center shrink-0">
            <Target className="w-[18px] h-[18px] [@media(min-height:840px)]:w-5 [@media(min-height:840px)]:h-5" strokeWidth={1.9} />
          </span>
        </div>

        <Link
          href="/rekomendasi"
          className="px-3 py-3 sm:px-5 sm:py-2.5 [@media(min-height:840px)]:py-4 flex items-center justify-between gap-2 sm:gap-3 hover:bg-[#FAFDFE] transition-colors group"
        >
          <div className="min-w-0">
            <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.07em] text-[#708186] truncate">
              <span className="sm:hidden">Cocok</span>
              <span className="hidden sm:inline">Beasiswa Cocok (≥ 70%)</span>
            </p>
            <p className="text-[19px] sm:text-[20px] [@media(min-height:840px)]:text-[24px] font-bold text-[#180D39] tabular-nums leading-tight mt-0.5 group-hover:text-[#2A8E9E] transition-colors">
              {matchedRecommendations.length}
              <span className="hidden sm:inline text-[13px] font-medium text-[#516166] ml-1.5">program</span>
            </p>
          </div>
          <span className="hidden sm:flex w-9 h-9 [@media(min-height:840px)]:w-10 [@media(min-height:840px)]:h-10 rounded-[11px] bg-[#F3F9FA] text-[#2A8E9E] items-center justify-center shrink-0">
            <Award className="w-[18px] h-[18px] [@media(min-height:840px)]:w-5 [@media(min-height:840px)]:h-5" strokeWidth={1.9} />
          </span>
        </Link>

        <Link
          href="/katalog"
          className="px-3 py-3 sm:px-5 sm:py-2.5 [@media(min-height:840px)]:py-4 flex items-center justify-between gap-2 sm:gap-3 hover:bg-[#FAFDFE] transition-colors group"
        >
          <div className="min-w-0">
            <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.07em] text-[#708186] truncate">
              <span className="sm:hidden">Katalog</span>
              <span className="hidden sm:inline">Katalog Tersedia</span>
            </p>
            <p className="text-[19px] sm:text-[22px] font-bold text-[#180D39] tabular-nums leading-tight mt-0.5 group-hover:text-[#2A8E9E] transition-colors">
              {SCHOLARSHIPS.length}
              <span className="hidden sm:inline text-[13px] font-medium text-[#516166] ml-1.5">program</span>
            </p>
          </div>
          <span className="hidden sm:flex w-10 h-10 rounded-[11px] bg-[#F3F9FA] text-[#180D39] items-center justify-center shrink-0">
            <Compass className="w-5 h-5" strokeWidth={1.9} />
          </span>
        </Link>
      </section>

      {/* BLOK 2: Fokus Target Aktif (8 col) + Saran AI Mentor (4 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 flex flex-col">
          {activeTargets.length === 0 ? (
            <section className="flex-1 bg-[#2A8E9E] text-white rounded-[20px] p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-1.5 max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-white/85">
                  Langkah Pertama
                </p>
                <h2 className="text-[20px] [@media(min-height:840px)]:text-[25px] font-normal tracking-[-0.025em] leading-[1.18]">
                  Pilih 1–2 beasiswa target dulu supaya persiapanmu terarah.
                </h2>
                <p className="text-[13px] [@media(min-height:840px)]:text-[14px] text-white/90 leading-relaxed">
                  Begitu target dipilih, checklist syarat, review CV ATS, motivation letter, dan latihan wawancara langsung terbuka otomatis.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/rekomendasi"
                  className="inline-flex items-center gap-2 h-9 [@media(min-height:840px)]:h-10 px-4 [@media(min-height:840px)]:px-5 rounded-[10px] bg-white text-[#180D39] text-[13px] [@media(min-height:840px)]:text-[13.5px] font-bold hover:bg-[#E9F3F4] transition-colors"
                >
                  <span>Pilih Target dari Rekomendasi</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/katalog"
                  className="text-[13px] font-semibold text-white/90 hover:text-white underline underline-offset-4"
                >
                  Atau lihat seluruh katalog
                </Link>
              </div>
            </section>
          ) : displayedTarget ? (
            (() => {
              const item = displayedTarget;
              const nextAction = getNextStepForTarget(item);
              const interviewUnlocked =
                item.progress.checklistDone && item.progress.cvDone && item.progress.motletDone;
              const completedStages = [
                item.progress.checklistDone,
                item.progress.cvDone,
                item.progress.motletDone,
                item.progress.interviewDone,
              ].filter(Boolean).length;

              const stageChips = [
                {
                  label: 'Checklist',
                  done: item.progress.checklistDone,
                  locked: false,
                  href: `/target/${item.scholarship.slug}/checklist`,
                  Icon: ClipboardCheck,
                },
                {
                  label: 'CV ATS',
                  done: item.progress.cvDone,
                  locked: false,
                  href: `/target/${item.scholarship.slug}/cv-review`,
                  Icon: FileText,
                },
                {
                  label: 'Motlet',
                  done: item.progress.motletDone,
                  locked: false,
                  href: `/target/${item.scholarship.slug}/motivation-letter`,
                  Icon: BookOpen,
                },
                {
                  label: 'Wawancara',
                  done: item.progress.interviewDone,
                  locked: !interviewUnlocked,
                  href: `/target/${item.scholarship.slug}/wawancara`,
                  Icon: Mic,
                },
              ];

              return (
                <section className="flex-1 bg-[#2A8E9E] text-white rounded-[20px] p-4 sm:p-6 flex flex-col justify-between gap-4">
                  {/* Baris Atas: Label Target Aktif + Tombol Switcher Target 1 / Target 2 */}
                  <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#5EEAD4]" aria-hidden="true" />
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-white/90 tabular-nums">
                        Target Aktif ({safeTargetIndex + 1}/{activeTargets.length})
                      </p>
                    </div>

                    {activeTargets.length > 1 ? (
                      <div
                        role="tablist"
                        aria-label="Pilih target beasiswa"
                        className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-[#1E6D7A]/75 border border-white/15"
                      >
                        {activeTargets.map((t, idx) => {
                          const isCurrent = idx === safeTargetIndex;
                          return (
                            <button
                              key={t.scholarship.id}
                              type="button"
                              role="tab"
                              aria-selected={isCurrent}
                              onClick={() => setSelectedTargetIndex(idx)}
                              className={`h-7 px-3 rounded-[7px] text-[12px] font-semibold transition-colors ${
                                isCurrent
                                  ? 'bg-white text-[#180D39] font-bold'
                                  : 'text-white/85 hover:text-white'
                              }`}
                            >
                              Target {idx + 1}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <Link
                        href="/rekomendasi"
                        className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-white/90 hover:text-white underline underline-offset-4"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
                        <span>Tambah Target ke-2</span>
                      </Link>
                    )}
                  </div>

                  {/* Baris Tengah: Nama Beasiswa + Progres 4 Segmen + Persen */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <Link
                          href={`/target/${item.scholarship.slug}/checklist`}
                          className="text-[19px] sm:text-[21px] [@media(min-height:840px)]:text-[25px] font-normal tracking-[-0.025em] leading-[1.2] sm:leading-[1.18] text-white hover:text-[#E9F3F4] transition-colors sm:truncate block"
                        >
                          {item.scholarship.name}
                        </Link>
                        <p className="text-[12.5px] sm:text-[13px] text-white/85 sm:truncate mt-1 tabular-nums leading-snug">
                          {item.scholarship.provider} · Deadline{' '}
                          {formatIndonesianDate(item.scholarship.deadline)} (Sisa{' '}
                          {Math.max(0, item.daysLeft)} hari)
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[26px] [@media(min-height:840px)]:text-[30px] font-bold text-[#5EEAD4] tabular-nums leading-none">
                          {item.progress.isSubmitted ? '100%' : `${item.progress.totalPercent}%`}
                        </p>
                        <p className="text-[11px] font-semibold text-white/80 tabular-nums mt-1">
                          {item.progress.isSubmitted
                            ? 'Sudah Daftar'
                            : `${completedStages}/4 tahap`}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      {stageChips.map((st) => (
                        <div
                          key={st.label}
                          className={`h-1.5 rounded-full transition-colors ${
                            st.done ? 'bg-[#5EEAD4]' : 'bg-white/25'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Baris Bawah: Tahap Cepat + Tombol Utama Lanjut */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {stageChips.map((st) =>
                        st.locked ? (
                          <button
                            key={st.label}
                            type="button"
                            onClick={() =>
                              showToast(
                                'Selesaikan Checklist, CV ATS, dan Motivation Letter dulu untuk membuka Wawancara.',
                                'info'
                              )
                            }
                            title="Tuntaskan 3 tahap sebelumnya dulu"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] border border-dashed border-white/30 bg-white/5 text-[12px] text-white/65 hover:text-white/90 transition-colors"
                          >
                            <Lock className="w-3 h-3 shrink-0" strokeWidth={2} />
                            <span>{st.label}</span>
                          </button>
                        ) : (
                          <Link
                            key={st.label}
                            href={st.href}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] border text-[12px] transition-colors ${
                              st.done
                                ? 'bg-white/20 border-[#5EEAD4]/60 text-white font-semibold'
                                : 'bg-white/10 border-white/25 text-white hover:bg-white/20'
                            }`}
                          >
                            {st.done ? (
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-[#5EEAD4] shrink-0"
                                strokeWidth={2.2}
                              />
                            ) : (
                              <st.Icon className="w-3.5 h-3.5 text-white/85 shrink-0" strokeWidth={1.85} />
                            )}
                            <span>{st.label}</span>
                          </Link>
                        )
                      )}
                    </div>

                    <Link
                      href={nextAction.href}
                      className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[10px] bg-white text-[#180D39] text-[13px] font-bold hover:bg-[#E9F3F4] transition-colors w-full sm:w-auto shrink-0"
                    >
                      {nextAction.isSubmitted ? (
                        <CheckCircle2 className="w-4 h-4 text-[#15803D]" strokeWidth={2.2} />
                      ) : item.progress.isReadyToApply ? (
                        <Send className="w-3.5 h-3.5 text-[#2A8E9E]" strokeWidth={2.2} />
                      ) : null}
                      <span>{nextAction.label}</span>
                      {!nextAction.isSubmitted ? <ArrowRight className="w-4 h-4" /> : null}
                    </Link>
                  </div>
                </section>
              );
            })()
          ) : null}
        </div>

        {/* Kartu Saran AI Mentor — Ringan, Lega & Tersinkron dengan Tab Target Aktif */}
        <section className="lg:col-span-4 bg-white border border-[#C8DCE0] rounded-[20px] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#2A8E9E]" strokeWidth={2.2} />
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#180D39]">
                  Saran AI Mentor
                </p>
              </div>
              <span className="w-2 h-2 rounded-full bg-[#2A8E9E]" aria-hidden="true" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#180D39] leading-snug">
                {activeTargets.length === 0
                  ? 'Mulai dari pilih target dulu.'
                  : `Fokus ke ${displayedTarget?.scholarship.name}.`}
              </h3>
              <p className="text-[13.5px] text-[#516166] leading-relaxed">
                {activeTargets.length === 0
                  ? 'Pilih 1–2 beasiswa yang paling cocok di halaman Rekomendasi, nanti kita bereskan syarat, CV, sampai wawancaranya.'
                  : mentorAdvice.opener}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E9F3F4]">
            <button
              type="button"
              onClick={() => setMentorOpen(true)}
              className="w-full h-10 px-4 rounded-[10px] bg-[#180D39] text-white text-[13.5px] font-semibold hover:bg-[#29175E] transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#5EEAD4]" strokeWidth={2} />
              <span>Tanya AI Mentor</span>
            </button>
          </div>
        </section>
      </div>

      {/* BLOK 3: Rekomendasi Teratas (2 Baris + Teks Sisa Beasiswa Cocok Lainnya) */}
      <section className="bg-white border border-[#C8DCE0] rounded-[18px] overflow-hidden shrink-0">
        <div className="px-5 py-2.5 [@media(min-height:840px)]:py-3.5 border-b border-[#D5E5E8] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[10.5px] [@media(min-height:840px)]:text-[11px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
              Rekomendasi Teratas Untukmu
            </p>
            <h2 className="text-[15px] [@media(min-height:840px)]:text-[17px] font-bold text-[#180D39] leading-snug">
              Peluang dengan kecocokan tertinggi saat ini
            </h2>
          </div>

          <Link
            href="/rekomendasi"
            className="text-[13px] font-semibold text-[#2A8E9E] hover:underline inline-flex items-center gap-1"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ul className="divide-y divide-[#D5E5E8]">
          {compactRecommendations.map(({ scholarship, evaluation }) => (
            <li
              key={scholarship.id}
              className="px-4 sm:px-5 py-3.5 sm:py-2 [@media(min-height:840px)]:py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-[#FAFDFE] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <MatchScoreRing score={evaluation.score} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <Link
                      href={`/beasiswa/${scholarship.slug}`}
                      className="text-[14.5px] xl:text-[15px] font-bold text-[#180D39] hover:text-[#2A8E9E] transition-colors sm:truncate"
                    >
                      {scholarship.name}
                    </Link>
                    <span className="text-[11.5px] text-[#708186] shrink-0">
                      {scholarship.scope === 'DALAM_NEGERI' ? 'Dalam Negeri' : 'Luar Negeri'}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#516166] sm:truncate mt-0.5 leading-snug">
                    {scholarship.provider} · {scholarship.benefitShort}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 w-full md:w-auto shrink-0">
                <DeadlineDisplay deadline={scholarship.deadline} />
                <div className="flex items-center gap-2">
                  <Link
                    href={`/beasiswa/${scholarship.slug}`}
                    className="inline-flex items-center justify-center h-9 px-3.5 rounded-[10px] border border-[#C8DCE0] bg-white text-[12.5px] xl:text-[13px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E] hover:text-[#2A8E9E] transition-colors"
                  >
                    Detail
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleQuickTarget(scholarship.id, scholarship.slug)}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[10px] bg-[#2A8E9E] text-white text-[12.5px] xl:text-[13px] font-semibold hover:bg-[#227785] transition-colors"
                  >
                    <Target className="w-3.5 h-3.5" strokeWidth={2} />
                    <span>Jadikan Target</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {remainingMatchedCount > 0 ? (
          <div className="px-5 py-2 xl:py-2.5 bg-[#FAFDFE] border-t border-[#D5E5E8] flex flex-wrap items-center justify-between gap-2">
            <p className="text-[12.5px] xl:text-[13px] text-[#516166] tabular-nums">
              Masih ada{' '}
              <strong className="text-[#180D39]">{remainingMatchedCount} beasiswa yang cocok lainnya</strong>{' '}
              buat profil S1 milikmu.
            </p>
            <Link
              href="/rekomendasi"
              className="inline-flex items-center gap-1.5 text-[12.5px] xl:text-[13px] font-bold text-[#2A8E9E] hover:text-[#227785]"
            >
              <span>Buka Halaman Rekomendasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : null}
      </section>
    </div>
  );
}
