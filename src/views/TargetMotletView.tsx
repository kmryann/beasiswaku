'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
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
import { buildInitialMotletDraft } from '@/lib/simulationEngines';

const MOTLET_LOADING_STAGES = [
  'Membaca alur pembuka, bukti & rencana kontribusi...',
  'Mengevaluasi keselarasan nilai penyelenggara...',
  'Menyusun skor & catatan revisi...',
];

export default function TargetMotletView({ slug }: { slug: string }) {
  const scholarship = getScholarshipBySlug(slug);
  const { profile, targets, addTarget, updateMotletDraft, runMotletReview } =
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
  const isBusy = uploading || analyzing;

  const startAnalysis = (overrideText?: string) => {
    setAnalyzing(true);
    setLoadingStage(0);

    const a1 = window.setTimeout(() => setLoadingStage(1), 500);
    const a2 = window.setTimeout(() => setLoadingStage(2), 1000);
    const a3 = window.setTimeout(() => {
      runMotletReview(scholarship.id, overrideText);
      setAnalyzing(false);
    }, 1500);

    timersRef.current.push(a1, a2, a3);
  };

  const handleSimulatedUpload = () => {
    if (isBusy) return;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const isUploadingRevision = hasDraft;
    const targetText = isUploadingRevision
      ? scholarship.sampleMotletStrong
      : buildInitialMotletDraft(scholarship, profile);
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
    setUploadProgress(28);
    setUploadStageText(`Mengunggah ${fileName}...`);

    const u1 = window.setTimeout(() => {
      setUploadProgress(72);
      setUploadStageText('Mengekstrak paragraf & alur esai...');
    }, 400);

    const u2 = window.setTimeout(() => {
      setUploadProgress(100);
      setUploadStageText('Esai siap — memulai analisis...');
      updateMotletDraft(scholarship.id, targetText, fileName);
    }, 850);

    const u3 = window.setTimeout(() => {
      setUploading(false);
      startAnalysis(targetText);
    }, 1050);

    timersRef.current = [u1, u2, u3];
  };

  return (
    <div className="space-y-4">
      <TargetWorkspaceHeader scholarship={scholarship} activeTab="motlet" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* KOLOM KIRI: DOKUMEN ESAI */}
        <section className="lg:col-span-7 bg-white border border-[#C8DCE0] rounded-[18px] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#E9F3F4]">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#180D39]">
              {hasDraft ? 'Dokumen Motivation Letter' : 'Unggah Motivation Letter'}
            </p>

            {hasDraft ? (
              <button
                type="button"
                disabled={isBusy}
                onClick={handleSimulatedUpload}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-9 px-3.5 rounded-[9px] bg-[#180D39] text-white text-[13px] font-semibold hover:bg-[#29175E] disabled:opacity-50 transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-[#5EEAD4]" strokeWidth={2} />
                <span>Simulasi Upload Revisi (Contoh)</span>
              </button>
            ) : null}
          </div>

          <p className="text-[12.5px] text-[#516166] bg-[#F3F9FA] border border-[#E9F3F4] rounded-[10px] px-3.5 py-2.5 leading-snug">
            <strong className="text-[#180D39]">Nilai inti:</strong> {scholarship.coreValues.join(' · ')}
          </p>

          {uploading ? (
            <div
              className="border border-[#2A8E9E]/35 bg-[#F3F9FA] rounded-[14px] p-6 space-y-4"
              aria-live="polite"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-[10px] bg-[#180D39] text-[#5EEAD4] flex items-center justify-center shrink-0">
                  <Loader2 className="w-5 h-5 animate-spin" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-bold text-[#180D39] truncate">{uploadFileLabel}</p>
                  <p className="text-[12.5px] text-[#516166]">{uploadStageText}</p>
                </div>
                <span className="ml-auto text-[13px] font-bold text-[#2A8E9E] tabular-nums">
                  {uploadProgress}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-white rounded-[4px] overflow-hidden border border-[#D5E5E8]">
                <div
                  className="h-full bg-[#2A8E9E] transition-all duration-400 ease-out"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          ) : !hasDraft ? (
            <div className="border-2 border-dashed border-[#B8D0D4] bg-[#F3F9FA] rounded-[16px] p-6 sm:p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-[14px] bg-[#180D39] text-[#5EEAD4] mx-auto flex items-center justify-center">
                <FileUp className="w-6 h-6" strokeWidth={1.85} />
              </div>

              <div className="space-y-1 max-w-md mx-auto">
                <h2 className="text-[17px] font-bold text-[#180D39]">Belum ada Motivation Letter</h2>
                <p className="text-[12.5px] text-[#516166] leading-relaxed">
                  Mode Prototipe: Klik <strong>Simulasi Upload Draf Awal</strong> untuk lihat review awal, lalu <strong>Simulasi Upload Revisi</strong> untuk simulasi perbaikannya.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSimulatedUpload}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785] transition-colors"
              >
                <Upload className="w-4 h-4" strokeWidth={2} />
                <span>Simulasi Upload Draf Awal</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {ws.motletUploadedFileName ? (
                <div className="px-3.5 py-2 rounded-[10px] bg-[#F3F9FA] border border-[#D5E5E8] flex items-center justify-between gap-3 text-[12.5px]">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#180D39] truncate">
                    <FileText className="w-4 h-4 text-[#2A8E9E] shrink-0" />
                    <span className="truncate">{ws.motletUploadedFileName}</span>
                  </span>
                  <span className="text-[#516166] tabular-nums shrink-0">{wordCount} kata</span>
                </div>
              ) : null}

              <div className="p-4 sm:p-6 rounded-[14px] border border-[#C8DCE0] bg-white text-[14px] leading-[1.8] text-[#1D1E20] whitespace-pre-line">
                {ws.motletDraftText}
              </div>
            </div>
          )}
        </section>

        {/* KOLOM KANAN: HASIL REVIEW (di mobile naik ke atas begitu draf diunggah agar hasil review langsung terlihat) */}
        <aside
          className={`lg:col-span-5 bg-white border border-[#C8DCE0] rounded-[18px] p-4 sm:p-5 space-y-5 lg:sticky lg:top-20 ${
            hasDraft || analyzing ? 'order-first lg:order-none' : ''
          }`}
        >
          <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#E9F3F4]">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#180D39]">
              Hasil Review
            </p>
            <span className="text-[12px] text-[#516166] font-medium">Target ≥ 80%</span>
          </div>

          {uploading ? (
            <div className="py-5 flex items-center gap-3 text-[13px] text-[#516166]" aria-live="polite">
              <Loader2 className="w-4.5 h-4.5 text-[#2A8E9E] animate-spin shrink-0" />
              <span>Menunggu ekstraksi esai selesai...</span>
            </div>
          ) : analyzing ? (
            <div className="space-y-4 py-2" aria-live="polite">
              <div className="flex items-center gap-2.5 text-[13.5px] font-bold text-[#180D39]">
                <Loader2 className="w-4.5 h-4.5 text-[#2A8E9E] animate-spin shrink-0" strokeWidth={2.2} />
                <span>Menganalisis motivation letter...</span>
              </div>

              <div className="space-y-2">
                {MOTLET_LOADING_STAGES.map((label, idx) => (
                  <div key={label} className="flex items-center gap-2.5 text-[12.5px]">
                    {idx < loadingStage ? (
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                    ) : idx === loadingStage ? (
                      <Loader2 className="w-4 h-4 text-[#2A8E9E] animate-spin shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded-[4px] border border-[#D5E5E8] shrink-0" />
                    )}
                    <span className={idx <= loadingStage ? 'text-[#1D1E20] font-medium' : 'text-[#708186]'}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : !review ? (
            <div className="py-6 space-y-2.5">
              <Sparkles className="w-5 h-5 text-[#2A8E9E]" strokeWidth={1.85} />
              <p className="text-[15px] font-bold text-[#180D39]">Menunggu draf esai</p>
              <p className="text-[13px] text-[#516166] leading-relaxed">
                Klik <strong>Simulasi Upload Draf Awal</strong> untuk melihat skor dan saran perbaikan.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4">
                <MatchScoreRing score={review.score} size="md" />
                <div className="space-y-0.5 min-w-0">
                  <p
                    className={`text-[13px] font-bold ${
                      review.passed ? 'text-[#15803D]' : 'text-[#B45309]'
                    }`}
                  >
                    {review.passed ? 'Lolos (≥ 80%)' : `Perlu Revisi · Kurang ${Math.max(1, 80 - review.score)}%`}
                  </p>
                  <p className="text-[13px] text-[#516166] leading-snug">{review.summary}</p>
                </div>
              </div>

              {!review.passed ? (
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleSimulatedUpload}
                  className="w-full h-10 px-4 rounded-[10px] bg-[#180D39] text-white text-[13px] font-semibold hover:bg-[#29175E] disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4 text-[#5EEAD4]" strokeWidth={2} />
                  <span>Simulasi Upload Revisi (Contoh)</span>
                </button>
              ) : null}

              <div className="space-y-2.5 pt-3 border-t border-[#E9F3F4]">
                {review.metrics.map((m) => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between text-[12.5px] tabular-nums">
                      <span className="text-[#1D1E20] font-medium">{m.label}</span>
                      <span className={`font-bold ${m.score >= 80 ? 'text-[#15803D]' : 'text-[#2A8E9E]'}`}>
                        {m.score}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E9F3F4] rounded-[2px] overflow-hidden">
                      <div
                        className={m.score >= 80 ? 'h-full bg-[#15803D]' : 'h-full bg-[#2A8E9E]'}
                        style={{ width: `${m.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {review.improvements.length > 0 ? (
                <div className="space-y-2.5 pt-3 border-t border-[#E9F3F4]">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#B45309]">
                    Perlu Diperbaiki ({review.improvements.length})
                  </p>
                  <ul className="space-y-2">
                    {review.improvements.map((imp) => (
                      <li
                        key={imp.issue}
                        className="p-3 rounded-[10px] bg-[#FFFDF5] border border-[#F59E0B]/30 space-y-0.5"
                      >
                        <div className="flex items-start gap-2 text-[13px] font-bold text-[#1D1E20]">
                          <AlertTriangle
                            className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-0.5"
                            strokeWidth={2.2}
                          />
                          <span>{imp.issue}</span>
                        </div>
                        <p className="text-[12.5px] text-[#516166] pl-5.5 leading-snug">{imp.suggestion}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="space-y-2 pt-3 border-t border-[#E9F3F4]">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#15803D]">
                  Sudah Kuat ({review.strengths.length})
                </p>
                <ul className="space-y-1.5">
                  {review.strengths.map((st) => (
                    <li key={st} className="flex items-start gap-2 text-[13px] text-[#1D1E20] leading-snug">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5"
                        strokeWidth={2.2}
                      />
                      <span>{st}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
