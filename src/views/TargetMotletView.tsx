'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileText,
  FileUp,
  Loader2,
  Sparkles,
  Upload,
} from 'lucide-react';
import { TargetWorkspaceHeader } from '@/components/TargetWorkspaceHeader';
import { MatchScoreRing } from '@/components/MatchScoreRing';
import { getScholarshipBySlug } from '@/data/scholarships';
import { useBeasiswaku } from '@/context/BeasiswakuContext';

const MOTLET_LOADING_STAGES = [
  'Membaca struktur pembuka, bukti, dan rencana kontribusi...',
  'Mengevaluasi keselarasan esai dengan core values penyelenggara...',
  'Menyusun catatan revisi paragraf & skor akhir...',
];

export default function TargetMotletView({ slug }: { slug: string }) {
  const scholarship = getScholarshipBySlug(slug);
  const { profile, targets, addTarget, updateMotletDraft, runMotletReview, getTargetProgress } =
    useBeasiswaku();

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadFileLabel, setUploadFileLabel] = useState('');
  const [uploadStageText, setUploadStageText] = useState('');

  const [analyzing, setAnalyzing] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  if (!scholarship) {
    return (
      <div className="bg-white border border-[#D5E5E8] rounded-[20px] p-8">
        <p className="font-bold text-[#1D1E20]">Beasiswa target tidak ditemukan.</p>
      </div>
    );
  }

  const ws = targets[scholarship.id];
  if (!ws) {
    return (
      <div className="bg-white border border-[#D5E5E8] rounded-[20px] p-8 space-y-4">
        <h1 className="text-[20px] font-bold text-[#1D1E20]">
          Aktifkan {scholarship.name} sebagai Target dahulu
        </h1>
        <button
          type="button"
          onClick={() => addTarget(scholarship.id)}
          className="h-10 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-semibold"
        >
          Jadikan Target
        </button>
      </div>
    );
  }

  const hasDraft = ws.motletDraftText.trim().length > 0;
  const wordCount = hasDraft ? ws.motletDraftText.trim().split(/\s+/).length : 0;
  const review = ws.motletReview;
  const progress = getTargetProgress(scholarship.id);
  const interviewUnlocked = progress.checklistDone && progress.cvDone && progress.motletDone;
  const isBusy = uploading || analyzing;

  const startAnalysis = (overrideText?: string) => {
    setAnalyzing(true);
    setLoadingStage(0);

    const a1 = window.setTimeout(() => setLoadingStage(1), 550);
    const a2 = window.setTimeout(() => setLoadingStage(2), 1100);
    const a3 = window.setTimeout(() => {
      runMotletReview(scholarship.id, overrideText);
      setAnalyzing(false);
    }, 1650);

    timersRef.current.push(a1, a2, a3);
  };

  const handleSimulatedUpload = () => {
    if (isBusy) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    // Unggahan pertama memuat draf awal; unggahan berikutnya (Simulasi Upload Revisi) memuat versi revisi
    const isUploadingRevision = hasDraft;
    const targetText = isUploadingRevision
      ? scholarship.sampleMotletStrong
      : scholarship.sampleMotletWeak;
    const safeUserSlug = (profile.fullName || '')
      .trim()
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .replace(/\s+/g, '_');
    const fileName = isUploadingRevision
      ? safeUserSlug
        ? `Motivation_Letter_${safeUserSlug}_Revisi.pdf`
        : 'Motivation_Letter_Draf_Revisi.pdf'
      : safeUserSlug
      ? `Motivation_Letter_${safeUserSlug}_Awal.pdf`
      : 'Motivation_Letter_Draf_Awal.pdf';

    setUploading(true);
    setAnalyzing(false);
    setUploadFileLabel(fileName);
    setUploadProgress(24);
    setUploadStageText(`Mengunggah ${fileName}...`);

    const u1 = window.setTimeout(() => {
      setUploadProgress(68);
      setUploadStageText('Mengekstrak paragraf & alur narasi motivation letter...');
    }, 450);

    const u2 = window.setTimeout(() => {
      setUploadProgress(100);
      setUploadStageText('Esai berhasil diekstrak. Memulai analisis keselarasan nilai...');
      updateMotletDraft(scholarship.id, targetText, fileName);
    }, 950);

    const u3 = window.setTimeout(() => {
      setUploading(false);
      startAnalysis(targetText);
    }, 1150);

    timersRef.current = [u1, u2, u3];
  };

  return (
    <div className="space-y-6">
      <TargetWorkspaceHeader scholarship={scholarship} activeTab="motlet" />

      {/* Layout Wajib 2 Kolom: Kiri Berkas Esai (7 col), Kanan Review (5 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-[#D5E5E8] rounded-[20px] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E9F3F4]">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#180D39]">
              {hasDraft ? 'Dokumen Motivation Letter' : 'Unggah Motivation Letter'}
            </p>

            {hasDraft ? (
              <button
                type="button"
                disabled={isBusy}
                onClick={handleSimulatedUpload}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] bg-[#180D39] text-white text-[13.5px] font-semibold hover:bg-[#29175E] disabled:opacity-50 transition-colors"
              >
                <Upload className="w-4 h-4 text-[#5EEAD4]" strokeWidth={2} />
                <span>Simulasi Upload Revisi (Contoh)</span>
              </button>
            ) : null}
          </div>

          <div className="p-3.5 rounded-[12px] bg-[#F3F9FA] border border-[#D5E5E8] text-[13px] text-[#516166]">
            <span className="font-bold text-[#180D39]">Nilai inti {scholarship.name}: </span>
            {scholarship.coreValues.join(' · ')}
          </div>

          {uploading ? (
            <div
              className="border border-[#2A8E9E]/35 bg-[#F3F9FA] rounded-[16px] p-8 space-y-5"
              aria-live="polite"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-[12px] bg-[#180D39] text-[#5EEAD4] flex items-center justify-center shrink-0">
                  <Loader2 className="w-5 h-5 animate-spin" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <p className="text-[14.5px] font-bold text-[#180D39] truncate">
                    {uploadFileLabel}
                  </p>
                  <p className="text-[13px] text-[#516166] mt-0.5">{uploadStageText}</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[12px] font-semibold text-[#516166] tabular-nums">
                  <span>Proses Unggah &amp; Ekstraksi Esai</span>
                  <span className="text-[#2A8E9E]">{uploadProgress}%</span>
                </div>
                <div className="w-full h-2 bg-white rounded-[4px] overflow-hidden border border-[#D5E5E8]">
                  <div
                    className="h-full bg-[#2A8E9E] transition-all duration-400 ease-out"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            </div>
          ) : !hasDraft ? (
            /* STATE DEFAULT KOSONG — HANYA 1 BUTTON: SIMULASI UPLOAD */
            <div className="border-2 border-dashed border-[#B8D0D4] bg-[#F3F9FA] rounded-[18px] p-10 text-center space-y-5">
              <div className="w-14 h-14 rounded-[16px] bg-[#180D39] text-[#5EEAD4] mx-auto flex items-center justify-center">
                <FileUp className="w-7 h-7" strokeWidth={1.85} />
              </div>

              <div className="space-y-1.5 max-w-md mx-auto">
                <h2 className="text-[18px] font-bold text-[#180D39]">
                  Belum ada Motivation Letter
                </h2>
                <p className="text-[13px] text-[#516166] leading-relaxed">
                  Mode Prototipe: Klik <strong>Simulasi Upload Draf Awal</strong> untuk lihat review awal, lalu <strong>Simulasi Upload Revisi</strong> untuk simulasi perbaikannya.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSimulatedUpload}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-semibold hover:bg-[#227785] transition-colors"
              >
                <Upload className="w-4 h-4" strokeWidth={2} />
                <span>Simulasi Upload Draf Awal</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {ws.motletUploadedFileName ? (
                <div className="px-4 py-2.5 rounded-[10px] bg-[#F3F9FA] border border-[#D5E5E8] flex items-center justify-between gap-3 text-[13px]">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#180D39] truncate">
                    <FileText className="w-4 h-4 text-[#2A8E9E] shrink-0" />
                    <span className="truncate">{ws.motletUploadedFileName}</span>
                  </span>
                  <span className="text-[#516166] tabular-nums shrink-0">{wordCount} kata</span>
                </div>
              ) : null}

              <div className="p-6 sm:p-7 rounded-[14px] border border-[#C8DCE0] bg-white text-[14.5px] leading-[1.8] text-[#1D1E20] whitespace-pre-line">
                {ws.motletDraftText}
              </div>
            </div>
          )}
        </section>

        <aside className="lg:col-span-5 bg-white border border-[#D5E5E8] rounded-[20px] p-6 space-y-6 lg:sticky lg:top-20">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E9F3F4]">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#180D39]">
              Hasil Review Motivation Letter
            </p>
            <span className="text-[12px] text-[#516166]">Values Alignment</span>
          </div>

          {uploading ? (
            <div className="py-6 space-y-3" aria-live="polite">
              <div className="flex items-center gap-3 p-4 rounded-[14px] bg-[#F3F9FA] border border-[#D5E5E8]">
                <Loader2 className="w-5 h-5 text-[#2A8E9E] animate-spin shrink-0" />
                <div>
                  <p className="text-[13.5px] font-bold text-[#1D1E20]">Menunggu ekstraksi esai...</p>
                  <p className="text-[12.5px] text-[#516166] mt-0.5">
                    Review otomatis dimulai tepat setelah dokumen selesai diunggah.
                  </p>
                </div>
              </div>
            </div>
          ) : analyzing ? (
            <div className="space-y-5 py-4" aria-live="polite">
              <div className="flex items-center gap-3 p-4 rounded-[14px] bg-[#F3F9FA] border border-[#2A8E9E]/30">
                <Loader2 className="w-5 h-5 text-[#2A8E9E] animate-spin shrink-0" strokeWidth={2} />
                <div>
                  <p className="text-[13.5px] font-bold text-[#1D1E20]">
                    Sedang menganalisis motivation letter...
                  </p>
                  <p className="text-[12.5px] text-[#516166] mt-0.5">
                    {MOTLET_LOADING_STAGES[loadingStage]}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {MOTLET_LOADING_STAGES.map((label, idx) => (
                  <div key={label} className="flex items-center gap-2.5 text-[12.5px]">
                    {idx < loadingStage ? (
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                    ) : idx === loadingStage ? (
                      <Loader2 className="w-4 h-4 text-[#2A8E9E] animate-spin shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-[4px] border border-[#D5E5E8] shrink-0" />
                    )}
                    <span
                      className={idx <= loadingStage ? 'text-[#1D1E20] font-medium' : 'text-[#708186]'}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-3 border-t border-[#E9F3F4] animate-pulse">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-[14px] bg-[#E9F3F4] shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-3/4 bg-[#E9F3F4] rounded-[4px]" />
                    <div className="h-3 w-full bg-[#E9F3F4] rounded-[4px]" />
                    <div className="h-3 w-5/6 bg-[#E9F3F4] rounded-[4px]" />
                  </div>
                </div>
                <div className="h-2 w-full bg-[#E9F3F4] rounded-[2px]" />
                <div className="h-2 w-4/5 bg-[#E9F3F4] rounded-[2px]" />
              </div>
            </div>
          ) : !review ? (
            <div className="py-8 space-y-3">
              <Sparkles className="w-6 h-6 text-[#2A8E9E]" strokeWidth={1.75} />
              <h2 className="text-[17px] font-bold text-[#180D39]">
                Menunggu draf esai
              </h2>
              <p className="text-[13.5px] text-[#516166] leading-relaxed">
                Klik <strong>Simulasi Upload Draf Awal</strong> di kiri untuk melihat skor dan saran perbaikan.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-5">
                <MatchScoreRing score={review.score} size="lg" />
                <div className="space-y-1">
                  <p
                    className={`text-[13px] font-bold ${
                      review.passed ? 'text-[#15803D]' : 'text-[#B45309]'
                    }`}
                  >
                    {review.passed
                      ? 'Lolos (≥ 80%)'
                      : 'Perlu Revisi (Target ≥ 80%)'}
                  </p>
                  <p className="text-[13.5px] text-[#516166] leading-snug">{review.summary}</p>
                </div>
              </div>

              {!review.passed ? (
                <div className="p-4 rounded-[14px] bg-[#FFFBEB] border border-[#F59E0B]/50 space-y-2.5">
                  <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#B45309]">
                    Kurang {Math.max(1, 80 - review.score)}% Lagi · Perlu Upload Revisi
                  </p>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={handleSimulatedUpload}
                    className="w-full h-10 px-4 rounded-[10px] bg-[#180D39] text-white text-[13.5px] font-semibold hover:bg-[#29175E] disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Upload className="w-4 h-4 text-[#5EEAD4]" strokeWidth={2} />
                    <span>Simulasi Upload Revisi (Contoh)</span>
                  </button>
                </div>
              ) : (
                <div className="p-3.5 rounded-[14px] bg-[#F3FAF6] border border-[#15803D]/30 flex items-center gap-2.5 text-[#15803D]">
                  <CheckCircle2 className="w-4.5 h-4.5 shrink-0" strokeWidth={2.2} />
                  <p className="text-[13px] font-semibold">
                    {interviewUnlocked
                      ? 'Esai lolos — tahap Wawancara kini terbuka.'
                      : 'Esai lolos — selesaikan tahap sebelumnya untuk buka Wawancara.'}
                  </p>
                </div>
              )}

              <div className="space-y-3 pt-2 border-t border-[#E9F3F4]">
                {review.metrics.map((m) => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between text-[13px] tabular-nums">
                      <span className="text-[#1D1E20] font-medium">{m.label}</span>
                      <span className="font-bold text-[#2A8E9E]">{m.score}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E9F3F4] rounded-[2px] overflow-hidden">
                      <div className="h-full bg-[#2A8E9E]" style={{ width: `${m.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#E9F3F4]">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#15803D]">
                  Kekuatan Esai
                </p>
                <ul className="space-y-2">
                  {review.strengths.map((st) => (
                    <li key={st} className="flex items-start gap-2 text-[13.5px] text-[#1D1E20]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                        strokeWidth={2}
                      />
                      <span>{st}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {review.improvements.length > 0 ? (
                <div className="space-y-3 pt-2 border-t border-[#E9F3F4]">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#B45309]">
                    Saran Perbaikan ({review.improvements.length})
                  </p>
                  <ul className="space-y-3">
                    {review.improvements.map((imp) => (
                      <li
                        key={imp.issue}
                        className="p-3.5 rounded-[12px] bg-[#F3F9FA] border border-[#D5E5E8] space-y-1"
                      >
                        <div className="flex items-start gap-2 text-[13.5px] font-semibold text-[#1D1E20]">
                          <AlertTriangle
                            className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5"
                            strokeWidth={2}
                          />
                          <span>{imp.issue}</span>
                        </div>
                        <p className="text-[13px] text-[#516166] pl-6">{imp.suggestion}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {review.passed ? (
                <div className="pt-3 border-t border-[#E9F3F4]">
                  {interviewUnlocked ? (
                    <Link
                      href={`/target/${scholarship.slug}/wawancara`}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785]"
                    >
                      <span>Lanjut ke Simulasi Wawancara</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <Link
                      href={
                        !progress.checklistDone
                          ? `/target/${scholarship.slug}/checklist`
                          : `/target/${scholarship.slug}/cv-review`
                      }
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-[10px] bg-[#180D39] text-white text-[13.5px] font-semibold hover:bg-[#29175E]"
                    >
                      <span>
                        {!progress.checklistDone
                          ? 'Selesaikan Checklist Dulu untuk Buka Wawancara'
                          : 'Selesaikan CV ATS Dulu untuk Buka Wawancara'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              ) : null}
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
