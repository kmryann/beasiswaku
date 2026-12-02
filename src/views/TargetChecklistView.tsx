'use client';

import React from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  CheckSquare,
  Clock,
  Flag,
  Square,
  Target,
} from 'lucide-react';
import { TargetWorkspaceHeader } from '@/components/TargetWorkspaceHeader';
import { getScholarshipBySlug } from '@/data/scholarships';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import {
  buildBackwardTimeline,
  formatIndonesianDate,
  formatRemainingDaysText,
  getTodayIso,
} from '@/lib/dateUtils';

export default function TargetChecklistView({ slug }: { slug: string }) {
  const scholarship = getScholarshipBySlug(slug);
  const {
    evaluations,
    targets,
    addTarget,
    toggleChecklistItem,
    checkAllChecklistItems,
    getTargetProgress,
  } = useBeasiswaku();

  if (!scholarship) {
    return (
      <div className="bg-white border border-[#D5E5E8] rounded-[20px] p-8">
        <p className="font-bold text-[#1D1E20]">Beasiswa target tidak ditemukan.</p>
        <Link href="/dashboard" className="text-[#2A8E9E] font-semibold mt-2 inline-block">
          Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  const isTarget = Boolean(targets[scholarship.id]);
  const evaluation = evaluations[scholarship.id];
  const ws = targets[scholarship.id];
  const progress = getTargetProgress(scholarship.id);
  const timeline = buildBackwardTimeline(scholarship.deadline);
  const todayIso = getTodayIso();
  const remaining = formatRemainingDaysText(scholarship.deadline);

  const gapItems = evaluation.gapActions;
  const adminItems = scholarship.mandatoryChecklist;
  const allItems = [...gapItems, ...adminItems];
  const allIds = allItems.map((i) => i.id);

  // Hubungkan setiap tonggak timeline dengan progres nyata user agar status terlewat vs selesai akurat
  const getMilestoneMeta = (code: string): { isDone: boolean; actionLabel?: string; actionHref?: string } => {
    if (code === 'H-60') {
      return {
        isDone: progress.checklistDone,
        actionLabel: 'Kejar di Checklist',
        actionHref: '#checklist-persyaratan',
      };
    }
    if (code === 'H-30') {
      const done = progress.cvDone && progress.motletDone;
      return {
        isDone: done,
        actionLabel: !progress.cvDone ? 'Kejar CV ATS' : 'Kejar Motivation Letter',
        actionHref: !progress.cvDone
          ? `/target/${scholarship.slug}/cv-review`
          : `/target/${scholarship.slug}/motivation-letter`,
      };
    }
    if (code === 'H-14') {
      const done = progress.checklistDone && progress.cvDone && progress.motletDone;
      return {
        isDone: done,
        actionLabel: !progress.checklistDone
          ? 'Lengkapi Checklist'
          : !progress.cvDone
          ? 'Lengkapi CV ATS'
          : 'Lengkapi Motivation Letter',
        actionHref: !progress.checklistDone
          ? '#checklist-persyaratan'
          : !progress.cvDone
          ? `/target/${scholarship.slug}/cv-review`
          : `/target/${scholarship.slug}/motivation-letter`,
      };
    }
    if (code === 'H-3') {
      const interviewUnlocked = progress.checklistDone && progress.cvDone && progress.motletDone;
      return {
        isDone: progress.interviewDone,
        actionLabel: interviewUnlocked ? 'Mulai Wawancara' : 'Tuntaskan berkas dulu',
        actionHref: interviewUnlocked
          ? `/target/${scholarship.slug}/wawancara`
          : !progress.checklistDone
          ? '#checklist-persyaratan'
          : !progress.cvDone
          ? `/target/${scholarship.slug}/cv-review`
          : `/target/${scholarship.slug}/motivation-letter`,
      };
    }
    return {
      isDone: progress.isSubmitted,
      actionLabel: progress.isReadyToApply ? 'Buka Siap Daftar' : undefined,
      actionHref: progress.isReadyToApply ? `/target/${scholarship.slug}/siap-daftar` : undefined,
    };
  };

  const overdueUnfinishedCount = timeline.filter(
    (m) => m.isPastDue && !getMilestoneMeta(m.code).isDone
  ).length;

  // Cari indeks pertama di mana targetDate >= todayIso agar penanda "Hari Ini" berada di posisi kronologis sebenarnya
  const todayInsertIdx = timeline.findIndex((m) => m.targetDate >= todayIso);

  if (!isTarget) {
    return (
      <div className="bg-white border border-[#D5E5E8] rounded-[20px] p-8 space-y-4">
        <h1 className="text-[22px] font-bold text-[#1D1E20]">
          {scholarship.name} belum masuk ke Target Saya
        </h1>
        <p className="text-[14.5px] text-[#516166] max-w-xl">
          Tambahkan beasiswa ini ke daftar Target Saya (maksimal 2) untuk membuka Checklist, Timeline Mundur, Review CV &amp; Esai, serta Simulasi Wawancara.
        </p>
        <button
          type="button"
          onClick={() => addTarget(scholarship.id)}
          className="inline-flex items-center gap-2 h-11 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-semibold hover:bg-[#227785]"
        >
          <Target className="w-4 h-4" />
          <span>Jadikan Target Sekarang</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <TargetWorkspaceHeader scholarship={scholarship} activeTab="checklist" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri: Analisis Gap & Checklist Administrasi */}
        <div id="checklist-persyaratan" className="scroll-mt-24 lg:col-span-7 space-y-6">
          {/* Analisis Gap Otomatis */}
          {gapItems.length > 0 ? (
            <section className="bg-white border border-[#D5E5E8] border-l-4 border-l-[#B45309] rounded-[20px] p-5 sm:p-6 space-y-3.5">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4.5 h-4.5 text-[#B45309] shrink-0" strokeWidth={2} />
                <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#B45309]">
                  Prioritas Gap Profil ({gapItems.length})
                </p>
              </div>

              <ul className="space-y-2.5">
                {gapItems.map((item) => {
                  const checked = ws?.checkedItemIds.includes(item.id) ?? false;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleChecklistItem(scholarship.id, item.id)}
                        className={`w-full text-left p-4 rounded-[14px] border flex items-start gap-3 transition-colors ${
                          checked
                            ? 'bg-[#F3F9FA] border-[#2A8E9E]/40'
                            : 'bg-white border-[#D5E5E8] hover:border-[#2A8E9E]'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-5 h-5 text-[#2A8E9E] shrink-0 mt-0.5" strokeWidth={2} />
                        ) : (
                          <Square className="w-5 h-5 text-[#708186] shrink-0 mt-0.5" strokeWidth={1.75} />
                        )}
                        <div>
                          <p
                            className={`text-[14px] font-semibold ${
                              checked ? 'line-through text-[#516166]' : 'text-[#1D1E20]'
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="text-[12.5px] text-[#516166] mt-0.5">{item.detail}</p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}

          {/* Checklist Administrasi Wajib */}
          <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#2A8E9E]">
                  Checklist Persyaratan
                </p>
                <p className="text-[13px] text-[#516166] tabular-nums mt-0.5">
                  {progress.checklistCount}/{progress.checklistTotal} item selesai
                </p>
              </div>

              {!progress.checklistDone ? (
                <button
                  type="button"
                  onClick={() => checkAllChecklistItems(scholarship.id, allIds)}
                  className="h-9 px-3.5 rounded-[10px] border border-[#2A8E9E] text-[#2A8E9E] text-[12.5px] font-semibold hover:bg-[#2A8E9E] hover:text-white transition-colors"
                >
                  Tandai Semua Selesai
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#15803D]">
                  <CheckCircle2 className="w-4 h-4" strokeWidth={2.2} />
                  <span>Selesai</span>
                </span>
              )}
            </div>

            <ul className="space-y-2.5">
              {adminItems.map((item) => {
                const checked = ws?.checkedItemIds.includes(item.id) ?? false;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleChecklistItem(scholarship.id, item.id)}
                      className={`w-full text-left p-4 rounded-[14px] border flex items-start gap-3 transition-colors ${
                        checked
                          ? 'bg-[#F3F9FA] border-[#2A8E9E]/40'
                          : 'bg-white border-[#D5E5E8] hover:border-[#2A8E9E]'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-[#2A8E9E] shrink-0 mt-0.5" strokeWidth={2} />
                      ) : (
                        <Square className="w-5 h-5 text-[#708186] shrink-0 mt-0.5" strokeWidth={1.75} />
                      )}
                      <div>
                        <p
                          className={`text-[14px] font-semibold ${
                            checked ? 'line-through text-[#516166]' : 'text-[#1D1E20]'
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="text-[12.5px] text-[#516166] mt-0.5">{item.detail}</p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>

            {progress.checklistDone ? (
              <div className="pt-4 border-t border-[#E9F3F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#15803D]">
                  <CheckCircle2 className="w-4.5 h-4.5 shrink-0" strokeWidth={2.2} />
                  <p className="text-[13.5px] font-semibold">
                    Checklist tuntas! Lanjut cek kesiapan CV ATS milikmu.
                  </p>
                </div>
                <Link
                  href={`/target/${scholarship.slug}/cv-review`}
                  className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785] transition-colors shrink-0"
                >
                  <span>Lanjut ke CV ATS Review</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2} />
                </Link>
              </div>
            ) : null}
          </section>
        </div>

        {/* Kolom Kanan: TIMELINE VERTIKAL BERJALUR & BERNODE (tersinkron dengan progres nyata) */}
        <aside className="lg:col-span-5 bg-white border border-[#D5E5E8] rounded-[20px] p-6 sm:p-7 space-y-5">
          <div className="pb-4 border-b border-[#E9F3F4] space-y-3">
            <div className="flex items-start gap-3">
              <CalendarClock className="w-5 h-5 text-[#2A8E9E] shrink-0 mt-0.5" strokeWidth={2} />
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                  Timeline Persiapan Mundur
                </p>
                <p className="text-[13.5px] text-[#516166] tabular-nums mt-0.5">
                  Tenggat {formatIndonesianDate(scholarship.deadline)} ·{' '}
                  <strong className={remaining.isUrgent ? 'text-[#B45309]' : 'text-[#1D1E20]'}>
                    {remaining.text}
                  </strong>
                </p>
              </div>
            </div>

            {overdueUnfinishedCount > 0 ? (
              <p className="text-[12.5px] text-[#92400E] bg-[#FFFBEB] border border-[#F59E0B]/40 rounded-[10px] px-3 py-2 leading-snug">
                <strong>{overdueUnfinishedCount} jadwal terlewat</strong> belum tuntas — tetap bisa langsung kamu kejar sebelum tenggat akhir.
              </p>
            ) : null}
          </div>

          {/* Jalur Vertikal Menerus */}
          <ol className="relative">
            {timeline.map((step, idx) => {
              const isLast = idx === timeline.length - 1;
              const showTodayBefore =
                todayInsertIdx === idx || (todayInsertIdx === -1 && isLast);
              const meta = getMilestoneMeta(step.code);
              const isOverdueUnfinished = step.isPastDue && !meta.isDone;

              return (
                <React.Fragment key={step.code}>
                  {/* Penanda Posisi "Hari Ini" tepat pada jalur vertikal */}
                  {showTodayBefore ? (
                    <li className="relative flex items-center gap-4 pb-6" aria-label="Posisi hari ini">
                      <span
                        className="absolute left-[13px] top-3 -bottom-1 w-[2px] bg-[#2A8E9E]/45"
                        aria-hidden="true"
                      />
                      <div className="relative w-7 flex flex-col items-center shrink-0">
                        <span className="relative z-10 w-3 h-3 rounded-full bg-[#2A8E9E] ring-4 ring-[#2A8E9E]/20" />
                      </div>

                      <div className="flex-1 flex items-center gap-3">
                        <span className="text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#2A8E9E] tabular-nums shrink-0">
                          Hari Ini · {formatIndonesianDate(todayIso)}
                        </span>
                        <span className="h-px flex-1 bg-[#2A8E9E]/35" aria-hidden="true" />
                      </div>
                    </li>
                  ) : null}

                  {/* Node Tonggak Timeline */}
                  <li className={`relative flex items-start gap-4 ${isLast ? '' : 'pb-6'}`}>
                    {!isLast ? (
                      <span
                        className={`absolute left-[13px] top-6 -bottom-1 w-[2px] ${
                          meta.isDone
                            ? 'bg-[#15803D]/55'
                            : step.isCurrentFocus
                            ? 'bg-[#2A8E9E]/50'
                            : 'bg-[#D5E5E8]'
                        }`}
                        aria-hidden="true"
                      />
                    ) : null}

                    {/* Node Bulat */}
                    <div className="relative w-7 flex flex-col items-center shrink-0">
                      {meta.isDone ? (
                        <span className="relative z-10 w-6 h-6 mt-0.5 rounded-full bg-[#15803D] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" strokeWidth={2.6} />
                        </span>
                      ) : step.isDeadline ? (
                        <span className="relative z-10 w-7 h-7 rounded-full bg-[#180D39] text-white flex items-center justify-center shrink-0">
                          <Flag className="w-3.5 h-3.5" strokeWidth={2.2} />
                        </span>
                      ) : isOverdueUnfinished ? (
                        <span className="relative z-10 w-6 h-6 mt-0.5 rounded-full bg-[#FEF3C7] border border-[#F59E0B]/70 text-[#B45309] flex items-center justify-center shrink-0">
                          <Clock className="w-3.5 h-3.5" strokeWidth={2.2} />
                        </span>
                      ) : step.isCurrentFocus ? (
                        <span className="relative z-10 w-6 h-6 mt-0.5 rounded-full bg-white border-[3px] border-[#2A8E9E] ring-4 ring-[#2A8E9E]/15 flex items-center justify-center shrink-0">
                          <span className="w-2 h-2 rounded-full bg-[#2A8E9E]" />
                        </span>
                      ) : (
                        <span className="relative z-10 w-5 h-5 mt-1 rounded-full bg-white border-2 border-[#B8D0D4] shrink-0" />
                      )}
                    </div>

                    {/* Konten Tonggak */}
                    <div
                      className={`flex-1 min-w-0 ${
                        step.isCurrentFocus && !meta.isDone
                          ? 'bg-[#F3F9FA] border-l-[3px] border-[#2A8E9E] rounded-r-[12px] px-4 py-3 -mt-1'
                          : isOverdueUnfinished
                          ? 'bg-[#FFFDF5] border-l-[3px] border-[#F59E0B] rounded-r-[12px] px-3.5 py-2.5 -mt-0.5'
                          : 'pt-0.5'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[12.5px] font-bold uppercase tracking-[0.05em] tabular-nums ${
                              meta.isDone
                                ? 'text-[#15803D]'
                                : step.isDeadline
                                ? 'text-[#180D39]'
                                : isOverdueUnfinished
                                ? 'text-[#B45309]'
                                : step.isCurrentFocus
                                ? 'text-[#2A8E9E]'
                                : 'text-[#516166]'
                            }`}
                          >
                            {step.code}
                          </span>
                          <span
                            className={`text-[11.5px] font-semibold ${
                              meta.isDone
                                ? 'text-[#15803D]'
                                : isOverdueUnfinished
                                ? 'text-[#B45309]'
                                : 'text-[#708186]'
                            }`}
                          >
                            ·{' '}
                            {meta.isDone
                              ? 'Selesai'
                              : step.isDeadline
                              ? 'Tenggat Akhir'
                              : isOverdueUnfinished
                              ? 'Terlewat · Belum selesai'
                              : step.isCurrentFocus
                              ? 'Fokus Saat Ini'
                              : 'Mendatang'}
                          </span>
                        </div>

                        <time
                          dateTime={step.targetDate}
                          className="text-[12.5px] font-semibold text-[#516166] tabular-nums"
                        >
                          {formatIndonesianDate(step.targetDate)}
                        </time>
                      </div>

                      <p
                        className={`text-[14px] font-bold mt-1 leading-snug ${
                          meta.isDone ? 'text-[#516166] line-through' : 'text-[#1D1E20]'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="text-[12.5px] text-[#516166] mt-0.5 leading-relaxed">
                        {step.description}
                      </p>

                      {isOverdueUnfinished && meta.actionLabel && meta.actionHref ? (
                        meta.actionHref.startsWith('#') ? (
                          <a
                            href={meta.actionHref}
                            className="inline-flex items-center gap-1 text-[12px] font-bold text-[#B45309] hover:underline mt-2"
                          >
                            <span>{meta.actionLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                          </a>
                        ) : (
                          <Link
                            href={meta.actionHref}
                            className="inline-flex items-center gap-1 text-[12px] font-bold text-[#B45309] hover:underline mt-2"
                          >
                            <span>{meta.actionLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                          </Link>
                        )
                      ) : null}
                    </div>
                  </li>
                </React.Fragment>
              );
            })}
          </ol>
        </aside>
      </div>
    </div>
  );
}
