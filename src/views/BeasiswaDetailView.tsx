'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Sparkles,
  Target,
  Trash2,
} from 'lucide-react';
import { MatchScoreRing } from '@/components/MatchScoreRing';
import { DeadlineDisplay } from '@/components/DeadlineDisplay';
import { CriteriaStatusItem } from '@/components/CriteriaStatusItem';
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
          <span>Situs Resmi Penyelenggara</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* SATU LEMBAR DOKUMEN UTUH (tanpa kartu terpisah-pisah, garis pembatas jelas) */}
      <article className="bg-white border border-[#C8DCE0] rounded-[24px] overflow-hidden">
        {/* Bagian 1: Header Beasiswa + Banner SVG + Match Score + Aksi */}
        <div className="border-b border-[#BFD5DA]">
          <div className="w-full aspect-[24/9] max-h-[195px] bg-[#180D39] overflow-hidden">
            <img
              src={scholarship.image}
              alt={scholarship.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-5 sm:p-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#2A8E9E]">
                  {scholarship.scope === 'DALAM_NEGERI'
                    ? 'Beasiswa S1 Dalam Negeri'
                    : 'Pertukaran S1 Luar Negeri'}
                  <span className="mx-2 text-[#B8D0D4]">|</span>
                  {scholarship.provider}
                </p>
                <h1 className="text-[26px] lg:text-[32px] font-normal tracking-[-0.03em] text-[#180D39] leading-tight">
                  {scholarship.name}
                </h1>
                <p className="text-[14px] text-[#516166]">{scholarship.programType}</p>
              </div>

              <MatchScoreRing score={evaluation.score} size="lg" caption="Match Score" />
            </div>

            <div className="bg-[#F3F9FA] border-l-[3px] border-[#2A8E9E] rounded-r-[12px] px-4 py-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#2A8E9E] mb-0.5">
                Ringkasan Kecocokan Profilmu
              </p>
              <p className="text-[13.5px] text-[#1D1E20] leading-relaxed">{evaluation.reasoning}</p>
            </div>

            <div className="pt-4 border-t border-[#BFD5DA] flex flex-wrap items-center justify-between gap-4">
              <DeadlineDisplay deadline={scholarship.deadline} showLabel />

              <div className="flex flex-wrap items-center gap-2.5">
                {isTarget ? (
                  <>
                    <button
                      type="button"
                      onClick={handleSetTarget}
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-semibold hover:bg-[#227785] transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      <span>Buka Workspace Target</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmRemoveOpen(true)}
                      aria-label="Hapus dari Target Saya"
                      title="Hapus dari Target Saya"
                      className="h-11 w-11 rounded-[10px] border border-[#D5E5E8] flex items-center justify-center text-[#516166] hover:border-[#B91C1C] hover:text-[#B91C1C]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleSetTarget}
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-semibold hover:bg-[#227785] transition-colors tabular-nums"
                  >
                    <Target className="w-4 h-4" />
                    <span>Jadikan Target ({targetIds.length}/2)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bagian 2 (Opsional): Pita Peringatan Gap Terintegrasi (tanpa kartu terpisah) */}
        {evaluation.gapActions.length > 0 ? (
          <div className="bg-[#FFFDF5] border-b border-[#BFD5DA] px-5 sm:px-7 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" strokeWidth={2} />
              <div>
                <p className="text-[14px] font-bold text-[#1D1E20]">
                  {evaluation.gapActions.length} celah syarat terdeteksi
                </p>
                <p className="text-[13px] text-[#516166]">
                  Tetap bisa dijadikan Target — celah otomatis masuk ke Checklist.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMentorOpen(true)}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[10px] bg-[#180D39] text-white text-[13px] font-semibold hover:bg-[#29175E] transition-colors shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#5EEAD4]" />
              <span>Diskusi Strategi Gap</span>
            </button>
          </div>
        ) : null}

        {/* Bar Navigasi Cepat Rincian — penanda jelas bahwa ada informasi lengkap di bawah */}
        <nav
          aria-label="Lompat ke rincian beasiswa"
          className="bg-[#F3F9FA] border-b border-[#BFD5DA] px-5 sm:px-7 py-2.5 flex flex-wrap items-center justify-between gap-3 text-[12.5px]"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-semibold text-[#516166]">
            <a href="#tentang-beasiswa" className="hover:text-[#2A8E9E] transition-colors">
              Tentang
            </a>
            <a href="#benefit-beasiswa" className="hover:text-[#2A8E9E] transition-colors">
              Benefit ({scholarship.benefits.length})
            </a>
            <a href="#status-kriteria" className="hover:text-[#2A8E9E] transition-colors">
              Status Kriteria ({evaluation.criteria.length})
            </a>
            <a href="#daftar-berkas" className="hover:text-[#2A8E9E] transition-colors">
              Daftar Berkas ({scholarship.mandatoryChecklist.length})
            </a>
          </div>
          <a
            href="#rincian-beasiswa"
            className="inline-flex items-center gap-1 font-bold text-[#2A8E9E] hover:underline shrink-0"
          >
            <span>Lihat Rincian</span>
            <ChevronDown className="w-3.5 h-3.5" strokeWidth={2.2} />
          </a>
        </nav>

        {/* Bagian 3: Konten Dokumen Utuh 2 Kolom dengan Garis Pemisah Jelas */}
        <div
          id="rincian-beasiswa"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 lg:divide-x divide-[#BFD5DA]"
        >
          {/* Kolom Kiri: Tentang, Benefit, Nilai Inti */}
          <div className="lg:col-span-7 p-5 sm:p-7 lg:p-8 divide-y divide-[#BFD5DA]">
            <section id="tentang-beasiswa" className="scroll-mt-24 pb-7 space-y-2.5">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                Tentang Beasiswa
              </h2>
              <p className="text-[14.5px] text-[#1D1E20] leading-[1.7]">{scholarship.about}</p>
            </section>

            <section id="benefit-beasiswa" className="scroll-mt-24 py-7 space-y-3.5">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                Benefit Beasiswa
              </h2>
              <ul className="space-y-3">
                {scholarship.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[14.5px] text-[#1D1E20] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#2A8E9E] shrink-0 mt-1" strokeWidth={2} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="nilai-inti" className="scroll-mt-24 pt-7 space-y-4">
              <div>
                <h2 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                  Nilai Inti (Core Values)
                </h2>
                <p className="text-[13px] text-[#516166] mt-0.5">
                  Acuan penilaian CV, Motivation Letter, dan wawancara.
                </p>
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-1">
                {scholarship.coreValues.map((val, idx) => (
                  <li
                    key={val}
                    className="flex items-start gap-3 pb-3 border-b border-[#D5E5E8] text-[14px] text-[#1D1E20]"
                  >
                    <span className="text-[13px] font-bold text-[#2A8E9E] tabular-nums shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="font-semibold leading-snug">{val}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Kolom Kanan: Rincian Kriteria & Daftar Berkas */}
          <div className="lg:col-span-5 p-5 sm:p-7 lg:p-8 bg-[#FAFDFE] border-t lg:border-t-0 border-[#BFD5DA] divide-y divide-[#BFD5DA]">
            <section id="status-kriteria" className="scroll-mt-24 pb-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                  Rincian Status Kriteria
                </h2>
                <Link href="/profil" className="text-[12.5px] font-semibold text-[#2A8E9E] hover:underline">
                  Perbarui Profil
                </Link>
              </div>
              <div className="space-y-4 pt-1">
                {evaluation.criteria.map((c) => (
                  <CriteriaStatusItem key={c.id} criterion={c} />
                ))}
              </div>
            </section>

            <section id="daftar-berkas" className="scroll-mt-24 pt-7 space-y-4">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                Daftar Berkas Utama
              </h2>
              <ol className="divide-y divide-[#D5E5E8]">
                {scholarship.mandatoryChecklist.map((doc, idx) => (
                  <li key={doc.id} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3">
                    <span className="text-[12.5px] font-bold text-[#708186] tabular-nums mt-0.5 shrink-0">
                      {idx + 1}.
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-[#1D1E20]">{doc.label}</p>
                      <p className="text-[12.5px] text-[#516166] mt-0.5 leading-relaxed">{doc.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>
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
