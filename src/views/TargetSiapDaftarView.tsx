'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileText,
  Lock,
  Mic,
  RotateCcw,
  Send,
  Target,
} from 'lucide-react';
import { TargetWorkspaceHeader } from '@/components/TargetWorkspaceHeader';
import { getScholarshipById, getScholarshipBySlug } from '@/data/scholarships';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { formatIndonesianDate } from '@/lib/dateUtils';

export default function TargetSiapDaftarView({ slug }: { slug: string }) {
  const scholarship = getScholarshipBySlug(slug);
  const {
    profile,
    targets,
    targetIds,
    addTarget,
    getTargetProgress,
    markTargetSubmitted,
    showToast,
  } = useBeasiswaku();
  const [copied, setCopied] = useState(false);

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

  const progress = getTargetProgress(scholarship.id);
  const firstName = profile.fullName ? profile.fullName.split(' ')[0] : 'Teman';

  const otherTargetId = targetIds.find((id) => id !== scholarship.id);
  const otherTarget = otherTargetId ? getScholarshipById(otherTargetId) : null;

  const stageItems = [
    {
      title: 'Checklist & Timeline',
      done: progress.checklistDone,
      status: `${progress.checklistCount}/${progress.checklistTotal} syarat tuntas`,
      detail: 'Dokumen administrasi & penutupan gap syarat profil sudah lengkap.',
      href: `/target/${scholarship.slug}/checklist`,
      Icon: ClipboardCheck,
    },
    {
      title: 'CV ATS',
      done: progress.cvDone,
      status: ws.cvReview ? `Skor ${ws.cvReview.score}%` : 'Belum diunggah',
      detail: ws.cvUploadedFileName || 'Draf CV ATS terverifikasi',
      href: `/target/${scholarship.slug}/cv-review`,
      Icon: FileText,
    },
    {
      title: 'Motivation Letter',
      done: progress.motletDone,
      status: ws.motletReview ? `Skor ${ws.motletReview.score}%` : 'Belum diunggah',
      detail: ws.motletUploadedFileName || 'Draf Motivation Letter terverifikasi',
      href: `/target/${scholarship.slug}/motivation-letter`,
      Icon: BookOpen,
    },
    {
      title: 'Simulasi Wawancara',
      done: progress.interviewDone,
      status:
        ws.interviewOverallScore !== null
          ? `Rata-rata ${ws.interviewOverallScore}%`
          : `${ws.interviewAnswers.length}/5 soal`,
      detail: '5 pertanyaan inti (motivasi, pengalaman, STAR, kontribusi, kesiapan).',
      href: `/target/${scholarship.slug}/wawancara`,
      Icon: Mic,
    },
  ];

  const handleCopySummary = () => {
    const lines = [
      `Paket Siap Daftar — ${scholarship.name} (${scholarship.provider})`,
      `Deadline: ${formatIndonesianDate(scholarship.deadline)}`,
      `Portal Resmi: ${scholarship.sourceUrl}`,
      '',
      `1. Checklist & Syarat: ${progress.checklistCount}/${progress.checklistTotal} selesai`,
      `2. CV ATS: ${ws.cvUploadedFileName || 'Siap'} (Skor ${ws.cvReview?.score ?? 0}%)`,
      `3. Motivation Letter: ${ws.motletUploadedFileName || 'Siap'} (Skor ${ws.motletReview?.score ?? 0}%)`,
      `4. Latihan Wawancara: ${ws.interviewAnswers.length}/5 soal (Rata-rata ${ws.interviewOverallScore ?? 0}%)`,
    ].join('\n');

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines).then(() => {
        setCopied(true);
        showToast('Ringkasan paket berkas berhasil disalin.', 'info');
        window.setTimeout(() => setCopied(false), 2200);
      });
    }
  };

  // Gate jika user mengakses langsung sebelum 4 tahap tuntas 100%
  if (!progress.isReadyToApply) {
    const pendingStages = stageItems.filter((s) => !s.done);
    return (
      <div className="space-y-6">
        <TargetWorkspaceHeader scholarship={scholarship} activeTab="siap-daftar" />

        <section className="bg-white border border-[#C8DCE0] rounded-[24px] p-7 sm:p-9 max-w-3xl space-y-6">
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 rounded-[14px] bg-[#F3F9FA] border border-[#C8DCE0] text-[#516166] flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" strokeWidth={2} />
            </span>
            <div className="space-y-1.5">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                Tahap 5 Terkunci
              </p>
              <h2 className="text-[22px] font-bold text-[#180D39]">
                Selesaikan {pendingStages.length} tahap lagi agar siap daftar 100%.
              </h2>
              <p className="text-[14px] text-[#516166] leading-relaxed">
                Tahap Siap Daftar akan terbuka otomatis begitu seluruh checklist, CV ATS (≥ 80%), Motivation Letter (≥ 80%), dan latihan wawancara tuntas.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#D5E5E8] border border-[#D5E5E8] rounded-[16px] overflow-hidden">
            {pendingStages.map((stage) => (
              <div
                key={stage.title}
                className="px-5 py-4 bg-white flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <stage.Icon className="w-4.5 h-4.5 text-[#2A8E9E] shrink-0" strokeWidth={2} />
                  <div>
                    <p className="text-[14.5px] font-bold text-[#180D39]">{stage.title}</p>
                    <p className="text-[12.5px] text-[#516166]">{stage.status}</p>
                  </div>
                </div>
                <Link
                  href={stage.href}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13px] font-semibold hover:bg-[#227785]"
                >
                  <span>Lanjutkan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <TargetWorkspaceHeader scholarship={scholarship} activeTab="siap-daftar" />

      {/* HERO RINGKAS: Status 100% / Sudah Mendaftar */}
      <section
        className={`rounded-[20px] px-4 py-4 sm:px-7 sm:py-6 text-white transition-colors ${
          progress.isSubmitted ? 'bg-[#180D39]' : 'bg-[#2A8E9E]'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#5EEAD4]">
              <CheckCircle2 className="w-4 h-4" strokeWidth={2.3} />
              <span>
                {progress.isSubmitted
                  ? `Sudah Mendaftar · ${
                      progress.submittedAt ? formatIndonesianDate(progress.submittedAt) : ''
                    }`
                  : 'Persiapan 100% Tuntas'}
              </span>
            </div>
            <h2 className="text-[20px] sm:text-[25px] font-normal tracking-[-0.025em] leading-snug">
              {progress.isSubmitted
                ? `Pendaftaran ${scholarship.name} sudah tercatat.`
                : `${firstName}, kamu siap mendaftar ${scholarship.name}.`}
            </h2>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5EEAD4]">
              Batas Pendaftaran
            </p>
            <p className="text-[17px] font-bold tabular-nums leading-tight mt-0.5">
              {formatIndonesianDate(scholarship.deadline)}
            </p>
          </div>
        </div>
      </section>

      {/* GRID UTAMA: Rekap 4 Tahap (7 col) + 2 Langkah Aksi (5 col — tampil duluan di mobile agar CTA aksi langsung di atas) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Kiri: Rekap Ringkas 4 Tahap */}
        <section className="lg:col-span-7 bg-white border border-[#C8DCE0] rounded-[20px] p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#E9F3F4]">
            <h3 className="text-[16px] font-bold text-[#180D39]">Rekap Persiapan</h3>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[9px] border border-[#C8DCE0] bg-white text-[12.5px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E] hover:text-[#2A8E9E] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#15803D]" strokeWidth={2.4} />
                  <span className="text-[#15803D]">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Salin Ringkasan</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stageItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group p-4 rounded-[14px] border border-[#D5E5E8] bg-[#FAFDFE] hover:border-[#2A8E9E] hover:bg-white transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#180D39] group-hover:text-[#2A8E9E]">
                    <item.Icon className="w-4 h-4 text-[#2A8E9E]" strokeWidth={2} />
                    <span>{item.title}</span>
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" strokeWidth={2.2} />
                </div>
                <p className="text-[14.5px] font-bold text-[#15803D] tabular-nums">{item.status}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Kanan: 2 Langkah Aksi Langsung (di mobile naik ke atas agar tombol portal & Tandai Sudah Mendaftar langsung terlihat) */}
        <section className="order-first lg:order-none lg:col-span-5 bg-white border border-[#C8DCE0] rounded-[20px] p-4 sm:p-6 space-y-5">
          <h3 className="text-[16px] font-bold text-[#180D39] pb-3.5 border-b border-[#E9F3F4]">
            Langkah Terakhir
          </h3>

          <div className="space-y-4">
            {/* Langkah 1 */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#2A8E9E] text-white text-[12px] font-bold tabular-nums flex items-center justify-center shrink-0">
                  1
                </span>
                <p className="text-[14px] font-semibold text-[#180D39]">
                  Unggah berkas di portal resmi {scholarship.provider}
                </p>
              </div>
              <a
                href={scholarship.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-bold hover:bg-[#227785] transition-colors flex items-center justify-center gap-2"
              >
                <span>Buka Portal Resmi Pendaftaran</span>
                <ExternalLink className="w-4 h-4" strokeWidth={2.2} />
              </a>
            </div>

            {/* Langkah 2 */}
            <div className="pt-4 border-t border-[#E9F3F4] space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#180D39] text-white text-[12px] font-bold tabular-nums flex items-center justify-center shrink-0">
                  2
                </span>
                <p className="text-[14px] font-semibold text-[#180D39]">
                  Setelah kirim berkas, catat status pendaftaranmu
                </p>
              </div>

              {!progress.isSubmitted ? (
                <button
                  type="button"
                  onClick={() => markTargetSubmitted(scholarship.id, true)}
                  className="w-full h-11 px-5 rounded-[10px] bg-[#180D39] text-white text-[14px] font-semibold hover:bg-[#29175E] transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#5EEAD4]" strokeWidth={2} />
                  <span>Tandai Sudah Mendaftar</span>
                </button>
              ) : (
                <div className="p-3.5 rounded-[12px] bg-[#F3FAF6] border border-[#15803D]/30 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[#15803D]">
                    <CheckCircle2 className="w-4.5 h-4.5 shrink-0" strokeWidth={2.2} />
                    <span className="text-[13.5px] font-bold">
                      Sudah Mendaftar (
                      {progress.submittedAt ? formatIndonesianDate(progress.submittedAt) : ''})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => markTargetSubmitted(scholarship.id, false)}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#516166] hover:text-[#180D39]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Batalkan</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* LANGKAH SELANJUTNYA PASCA-DAFTAR (ringkas) */}
      {progress.isSubmitted ? (
        <section className="bg-white border border-[#C8DCE0] rounded-[20px] p-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-[16px] font-bold text-[#180D39]">
            {otherTarget
              ? `Lanjut siapkan target kedua: ${otherTarget.name}`
              : 'Masih ada 1 slot target kosong — mau pilih target kedua?'}
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full sm:w-auto shrink-0">
            {otherTarget ? (
              <Link
                href={`/target/${otherTarget.slug}/checklist`}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785]"
              >
                <Target className="w-4 h-4" strokeWidth={2} />
                <span>Lanjut {otherTarget.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                href="/rekomendasi"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785]"
              >
                <Award className="w-4 h-4" strokeWidth={2} />
                <span>Pilih Target Kedua</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto h-10 px-4 rounded-[10px] border border-[#C8DCE0] bg-white text-[13.5px] font-semibold text-[#180D39] hover:border-[#2A8E9E]"
            >
              <span>Dashboard</span>
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
