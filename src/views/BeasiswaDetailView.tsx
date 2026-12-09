'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Sparkles,
  Target,
  Trash2,
  XCircle,
} from 'lucide-react';
import { MatchScoreRing } from '@/components/MatchScoreRing';
import { DeadlineDisplay } from '@/components/DeadlineDisplay';
import { ConfirmRemoveTargetModal } from '@/components/ConfirmRemoveTargetModal';
import { getScholarshipBySlug } from '@/data/scholarships';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { navigateWorkspace } from '@/components/WorkspaceRouter';

export default function BeasiswaDetailView({ slug }: { slug: string }) {
  const {
    evaluations,
    targets,
    targetIds,
    addTarget,
    removeTarget,
    setMentorOpen,
    lastOriginPath,
  } = useBeasiswaku();
  const [confirmRemoveOpen, setConfirmRemoveOpen] = useState(false);

  const scholarship = getScholarshipBySlug(slug);

  if (!scholarship) {
    return (
      <div className="bg-white border border-[#D5E5E8] rounded-[24px] p-10 space-y-4">
        <h1 className="text-[22px] font-bold text-[#1D1E20]">Beasiswa tidak ditemukan</h1>
        <Link href="/katalog" className="inline-flex items-center gap-2 text-[#2A8E9E] font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Beasiswa</span>
        </Link>
      </div>
    );
  }

  const evaluation = evaluations[scholarship.id];
  const isTarget = Boolean(targets[scholarship.id]);

  const metCriteria = evaluation.criteria.filter((c) => c.status === 'MET');
  const missingCriteria = evaluation.criteria.filter((c) => c.status !== 'MET');
  const unmetCount = evaluation.criteria.filter((c) => c.status === 'UNMET').length;
  const partialCount = evaluation.criteria.filter(
    (c) => c.status === 'PARTIAL' || c.status === 'UNKNOWN'
  ).length;

  const fitHeadline =
    evaluation.score >= 82
      ? 'Sangat Direkomendasikan'
      : evaluation.score >= 70
      ? 'Cocok · Ada Celah untuk Dikejar'
      : 'Perlu Persiapan Ekstra';
  const fitColor =
    evaluation.score >= 82
      ? 'text-[#15803D]'
      : evaluation.score >= 70
      ? 'text-[#2A8E9E]'
      : 'text-[#B45309]';

  const backTarget =
    lastOriginPath === '/katalog'
      ? { href: '/katalog', label: 'Kembali ke Katalog' }
      : lastOriginPath === '/dashboard'
      ? { href: '/dashboard', label: 'Kembali ke Dashboard' }
      : lastOriginPath.startsWith('/target/')
      ? { href: lastOriginPath, label: 'Kembali ke Workspace Target' }
      : { href: '/rekomendasi', label: 'Kembali ke Rekomendasi' };

  const handleSetTarget = () => {
    if (isTarget) {
      navigateWorkspace(`/target/${scholarship.slug}/checklist`);
      return;
    }
    const res = addTarget(scholarship.id);
    if (res.ok) {
      navigateWorkspace(`/target/${scholarship.slug}/checklist`);
    }
  };

  return (
    <div className="space-y-5">
      {/* Navigasi Atas Ringkas */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href={backTarget.href}
          className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#516166] hover:text-[#2A8E9E]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backTarget.label}</span>
        </Link>
        <a
          href={scholarship.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2A8E9E] hover:underline"
        >
          <span>Situs Resmi</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* BAGIAN 1: HEADER RINGKAS + AKSI UTAMA */}
      <section className="bg-white border border-[#C8DCE0] rounded-[20px] overflow-hidden">
        <div className="w-full h-[110px] sm:h-[155px] bg-[#180D39] overflow-hidden">
          <img
            src={scholarship.image}
            alt={scholarship.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#2A8E9E]">
              {scholarship.scope === 'DALAM_NEGERI' ? 'Dalam Negeri' : 'Luar Negeri'}
              <span className="mx-2 text-[#B8D0D4]">|</span>
              {scholarship.provider}
            </p>
            <h1 className="text-[21px] sm:text-[24px] lg:text-[28px] font-bold tracking-[-0.025em] text-[#180D39] leading-tight">
              {scholarship.name}
            </h1>
            <p className="text-[13.5px] text-[#516166]">{scholarship.programType}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full lg:w-auto shrink-0">
            <DeadlineDisplay deadline={scholarship.deadline} showLabel />
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {isTarget ? (
                <>
                  <button
                    type="button"
                    onClick={handleSetTarget}
                    className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial h-10 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785] transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    <span>Buka Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmRemoveOpen(true)}
                    aria-label="Hapus dari Target Saya"
                    title="Hapus dari Target Saya"
                    className="h-10 w-10 rounded-[10px] border border-[#D5E5E8] flex items-center justify-center text-[#516166] hover:border-[#B91C1C] hover:text-[#B91C1C] shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleSetTarget}
                  className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial h-10 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785] transition-colors tabular-nums"
                >
                  <Target className="w-4 h-4" />
                  <span>Jadikan Target ({targetIds.length}/2)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN 2 (FOKUS UTAMA): KENAPA DIREKOMENDASIKAN — SUDAH CHECK vs MASIH KURANG */}
      <section className="bg-white border border-[#C8DCE0] rounded-[20px] overflow-hidden">
        {/* Ringkasan Alasan & Skor */}
        <div className="p-4 sm:p-6 border-b border-[#D5E5E8] flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 min-w-0">
            <MatchScoreRing score={evaluation.score} size="lg" />
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <p className={`text-[12px] font-bold uppercase tracking-[0.07em] ${fitColor}`}>
                  {fitHeadline}
                </p>
                <span className="text-[#C8DCE0]" aria-hidden="true">·</span>
                <span className="text-[12.5px] font-semibold text-[#15803D] tabular-nums">
                  {metCriteria.length} Terpenuhi
                </span>
                {partialCount > 0 ? (
                  <span className="text-[12.5px] font-semibold text-[#B45309] tabular-nums">
                    · {partialCount} Perlu Ditingkatkan
                  </span>
                ) : null}
                {unmetCount > 0 ? (
                  <span className="text-[12.5px] font-semibold text-[#B91C1C] tabular-nums">
                    · {unmetCount} Belum Memenuhi
                  </span>
                ) : null}
              </div>
              <h2 className="text-[17px] font-bold text-[#180D39] leading-snug">
                Alasan Kecocokan dengan Profilmu
              </h2>
              <p className="text-[13.5px] text-[#516166] leading-relaxed max-w-3xl">
                {evaluation.reasoning}
              </p>
            </div>
          </div>

          <Link
            href="/profil"
            className="text-[13px] font-semibold text-[#2A8E9E] hover:underline shrink-0 self-start md:self-center"
          >
            Perbarui Profil &rarr;
          </Link>
        </div>

        {/* 2 Kolom Kontras Langsung: Sudah Terpenuhi (✓) vs Masih Kurang (⚠/✕) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-[#D5E5E8]">
          {/* Kolom Kiri: Yang Sudah Check / Aman */}
          <div className="p-4 sm:p-6 space-y-3.5">
            <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.07em] text-[#15803D]">
              <CheckCircle2 className="w-4 h-4" strokeWidth={2.2} />
              <span>Sudah Memenuhi ({metCriteria.length})</span>
            </div>

            {metCriteria.length === 0 ? (
              <p className="text-[13.5px] text-[#516166] py-2">
                Belum ada syarat utama yang terpenuhi penuh dari profil saat ini.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {metCriteria.map((c) => (
                  <li
                    key={c.id}
                    className="p-3.5 rounded-[12px] bg-[#F3FAF6] border border-[#15803D]/20 flex items-start gap-2.5"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                      strokeWidth={2.2}
                    />
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-[#180D39] leading-snug">
                        {c.label}
                      </p>
                      <p className="text-[12.5px] text-[#516166] mt-0.5 leading-snug">
                        {c.explanation}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Kolom Kanan: Yang Masih Kurang / Perlu Dikejar */}
          <div className="p-4 sm:p-6 bg-[#FAFDFE] border-t lg:border-t-0 border-[#D5E5E8] flex flex-col justify-between gap-4">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.07em] text-[#B45309]">
                <AlertTriangle className="w-4 h-4" strokeWidth={2.2} />
                <span>Masih Kurang / Perlu Ditingkatkan ({missingCriteria.length})</span>
              </div>

              {missingCriteria.length === 0 ? (
                <div className="p-4 rounded-[12px] bg-[#F3FAF6] border border-[#15803D]/25 text-[13.5px] text-[#15803D] font-semibold">
                  Semua syarat profil sudah terpenuhi. Fokuskan persiapan ke CV, Motivation Letter, dan wawancara.
                </div>
              ) : (
                <ul className="space-y-2.5">
                  {missingCriteria.map((c) => {
                    const isUnmet = c.status === 'UNMET';
                    const isUnknown = c.status === 'UNKNOWN';
                    const Icon = isUnmet ? XCircle : isUnknown ? HelpCircle : AlertTriangle;
                    const boxCls = isUnmet
                      ? 'bg-[#FEF2F2] border-[#B91C1C]/25'
                      : isUnknown
                      ? 'bg-white border-[#CBD5E1]'
                      : 'bg-[#FFFBEB] border-[#F59E0B]/35';
                    const accentCls = isUnmet
                      ? 'text-[#B91C1C]'
                      : isUnknown
                      ? 'text-[#64748B]'
                      : 'text-[#B45309]';
                    const statusLabel = isUnmet
                      ? 'Belum Memenuhi'
                      : isUnknown
                      ? 'Belum Diisi'
                      : 'Perlu Ditingkatkan';

                    return (
                      <li
                        key={c.id}
                        className={`p-3.5 rounded-[12px] border flex items-start gap-2.5 ${boxCls}`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${accentCls}`} strokeWidth={2.2} />
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-x-2">
                            <p className="text-[13.5px] font-bold text-[#180D39] leading-snug">
                              {c.label}
                            </p>
                            <span className={`text-[11.5px] font-bold ${accentCls}`}>
                              · {statusLabel}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[#516166] leading-snug">
                            {c.explanation}
                          </p>
                          {c.gapAction ? (
                            <p className="text-[12px] font-semibold text-[#180D39] pt-1">
                              Saran: <span className="font-normal text-[#516166]">{c.gapAction}</span>
                            </p>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {missingCriteria.length > 0 ? (
              <div className="pt-3 border-t border-[#E9F3F4] flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12.5px] text-[#516166]">
                  Celah otomatis masuk ke Checklist saat dijadikan Target.
                </p>
                <button
                  type="button"
                  onClick={() => setMentorOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto h-9 px-3.5 rounded-[10px] bg-[#180D39] text-white text-[12.5px] font-semibold hover:bg-[#29175E] transition-colors shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  <span>Tanya Strategi AI Mentor</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* BAGIAN 3: INFORMASI PROGRAM (Ringkas 2 Kolom) */}
      <article className="bg-white border border-[#C8DCE0] rounded-[20px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#D5E5E8]">
        {/* Kolom Kiri: Tentang, Benefit, Nilai Inti */}
        <div className="lg:col-span-7 p-4 sm:p-6 divide-y divide-[#E9F3F4]">
          <section className="pb-5 space-y-2">
            <h2 className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
              Tentang Program
            </h2>
            <p className="text-[14px] text-[#1D1E20] leading-[1.65]">{scholarship.about}</p>
          </section>

          <section className="py-5 space-y-3">
            <h2 className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
              Benefit Utama
            </h2>
            <ul className="space-y-2">
              {scholarship.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[13.5px] text-[#1D1E20] leading-snug">
                  <CheckCircle2 className="w-4 h-4 text-[#2A8E9E] shrink-0 mt-0.5" strokeWidth={2} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="pt-5 space-y-3">
            <h2 className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
              Nilai Inti (Acuan CV, Esai &amp; Wawancara)
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {scholarship.coreValues.map((val, idx) => (
                <li
                  key={val}
                  className="flex items-start gap-2.5 pb-2 border-b border-[#E9F3F4] text-[13.5px] text-[#1D1E20]"
                >
                  <span className="text-[12px] font-bold text-[#2A8E9E] tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="font-semibold leading-snug">{val}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Kolom Kanan: Daftar Berkas Wajib */}
        <div className="lg:col-span-5 p-4 sm:p-6 bg-[#FAFDFE] border-t lg:border-t-0 border-[#D5E5E8] space-y-3.5">
          <h2 className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
            Daftar Berkas Wajib ({scholarship.mandatoryChecklist.length})
          </h2>
          <ol className="divide-y divide-[#E9F3F4]">
            {scholarship.mandatoryChecklist.map((doc, idx) => (
              <li key={doc.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-2.5">
                <span className="text-[12px] font-bold text-[#708186] tabular-nums mt-0.5 shrink-0">
                  {idx + 1}.
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-[#1D1E20] leading-snug">{doc.label}</p>
                  <p className="text-[12.5px] text-[#516166] mt-0.5 leading-snug">{doc.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </article>

      <ConfirmRemoveTargetModal
        open={confirmRemoveOpen}
        scholarshipName={scholarship.name}
        onCancel={() => setConfirmRemoveOpen(false)}
        onConfirm={() => {
          setConfirmRemoveOpen(false);
          removeTarget(scholarship.id);
        }}
      />
    </div>
  );
}
