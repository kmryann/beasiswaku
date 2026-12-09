'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  FileText,
  Lightbulb,
  Loader2,
  Lock,
  MessageSquare,
  Mic,
  RotateCcw,
  Send,
  Volume2,
  Wand2,
} from 'lucide-react';
import { TargetWorkspaceHeader } from '@/components/TargetWorkspaceHeader';
import { MatchScoreRing } from '@/components/MatchScoreRing';
import { getScholarshipBySlug } from '@/data/scholarships';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { buildInterviewQuestions, evaluateInterviewAnswer } from '@/lib/simulationEngines';
import { InterviewAnswerRecord } from '@/types/beasiswaku';

interface PendingReviewState {
  record: InterviewAnswerRecord;
  index: number;
  topic: string;
}

export default function TargetWawancaraView({ slug }: { slug: string }) {
  const scholarship = getScholarshipBySlug(slug);
  const {
    profile,
    evaluations,
    targets,
    addTarget,
    saveInterviewAnswer,
    resetInterview,
    getTargetProgress,
    showToast,
  } = useBeasiswaku();

  const [answerDraft, setAnswerDraft] = useState('');
  const [showVoicePreview, setShowVoicePreview] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalStageText, setEvalStageText] = useState('Menganalisis struktur jawaban pola STAR...');
  const [pendingReview, setPendingReview] = useState<PendingReviewState | null>(null);
  const [showMidHistory, setShowMidHistory] = useState(false);

  const timersRef = useRef<number[]>([]);

  const evaluation = scholarship ? evaluations[scholarship.id] : undefined;
  const questions = useMemo(() => {
    if (!scholarship || !evaluation) return [];
    return buildInterviewQuestions(scholarship, profile, evaluation);
  }, [scholarship, profile, evaluation]);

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

  const answeredCount = ws.interviewAnswers.length;
  const currentQuestion = questions[answeredCount];
  const progress = getTargetProgress(scholarship.id);
  const interviewUnlocked = progress.checklistDone && progress.cvDone && progress.motletDone;

  if (!interviewUnlocked) {
    const prerequisites = [
      {
        title: '1. Checklist & Timeline',
        done: progress.checklistDone,
        status: `${progress.checklistCount}/${progress.checklistTotal} syarat tuntas`,
        href: `/target/${scholarship.slug}/checklist`,
        Icon: ClipboardCheck,
      },
      {
        title: '2. CV ATS (≥ 80%)',
        done: progress.cvDone,
        status: ws.cvReview ? `Skor saat ini ${ws.cvReview.score}%` : 'Belum diunggah',
        href: `/target/${scholarship.slug}/cv-review`,
        Icon: FileText,
      },
      {
        title: '3. Motivation Letter (≥ 80%)',
        done: progress.motletDone,
        status: ws.motletReview ? `Skor saat ini ${ws.motletReview.score}%` : 'Belum diunggah',
        href: `/target/${scholarship.slug}/motivation-letter`,
        Icon: BookOpen,
      },
    ];
    const remaining = prerequisites.filter((p) => !p.done);

    return (
      <div className="space-y-6">
        <TargetWorkspaceHeader scholarship={scholarship} activeTab="wawancara" />

        <section className="bg-white border border-[#C8DCE0] rounded-[24px] p-7 sm:p-9 max-w-3xl space-y-6">
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 rounded-[14px] bg-[#F3F9FA] border border-[#C8DCE0] text-[#516166] flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" strokeWidth={2} />
            </span>
            <div className="space-y-1.5">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                Tahap 4 Terkunci
              </p>
              <h2 className="text-[20px] font-bold text-[#180D39]">
                Selesaikan {remaining.length} tahap sebelumnya dulu.
              </h2>
              <p className="text-[13.5px] text-[#516166]">
                Wawancara terbuka setelah Checklist, CV ATS (≥ 80%), dan Motivation Letter (≥ 80%) tuntas.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#D5E5E8] border border-[#D5E5E8] rounded-[16px] overflow-hidden">
            {prerequisites.map((item) => (
              <div
                key={item.title}
                className="px-5 py-4 bg-white flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" strokeWidth={2.2} />
                  ) : (
                    <item.Icon className="w-5 h-5 text-[#2A8E9E] shrink-0" strokeWidth={2} />
                  )}
                  <div>
                    <p
                      className={`text-[14.5px] font-bold ${
                        item.done ? 'text-[#15803D]' : 'text-[#180D39]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-[12.5px] text-[#516166]">{item.status}</p>
                  </div>
                </div>
                {item.done ? (
                  <span className="text-[12.5px] font-bold text-[#15803D]">Selesai</span>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13px] font-semibold hover:bg-[#227785]"
                  >
                    <span>Selesaikan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const isShowingFinalSummary = ws.interviewCompleted && !pendingReview;
  const hasMoreAfterPending = pendingReview ? pendingReview.index < questions.length : false;
  const isSampleFilled = Boolean(
    currentQuestion && answerDraft.trim() === currentQuestion.sampleAnswer.trim()
  );

  const handleReadAloud = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    utter.rate = 1.0;
    window.speechSynthesis.speak(utter);
  };

  const handleSubmitAnswer = () => {
    if (!currentQuestion || !answerDraft.trim() || isEvaluating) return;

    const submittedText = answerDraft.trim();
    const targetQuestion = currentQuestion;

    setIsEvaluating(true);
    setEvalStageText('Menganalisis struktur jawaban pola STAR...');

    timersRef.current.forEach((id) => window.clearTimeout(id));
    const t1 = window.setTimeout(() => {
      setEvalStageText(`Menilai keselarasan dengan nilai ${scholarship.name} & menyusun review...`);
    }, 600);

    const t2 = window.setTimeout(() => {
      const result = evaluateInterviewAnswer(targetQuestion, submittedText);
      const record: InterviewAnswerRecord = {
        questionId: targetQuestion.id,
        question: targetQuestion.question,
        answerText: submittedText,
        score: result.score,
        strength: result.strength,
        tip: result.tip,
      };
      saveInterviewAnswer(scholarship.id, record, questions.length);
      if (targetQuestion.index >= questions.length) {
        showToast(
          `4/4 tahap persiapan ${scholarship.name} tuntas! Halaman Siap Daftar kini terbuka.`,
          'success',
          {
            label: 'Buka Siap Daftar',
            href: `/target/${scholarship.slug}/siap-daftar`,
          }
        );
      }
      // Tampilkan evaluasi per soal terlebih dahulu sebelum lanjut ke pertanyaan selanjutnya
      setPendingReview({
        record,
        index: targetQuestion.index,
        topic: targetQuestion.topic,
      });
      setAnswerDraft('');
      setIsEvaluating(false);
    }, 1350);

    timersRef.current = [t1, t2];
  };

  const handleNextQuestion = () => {
    setPendingReview(null);
    setAnswerDraft('');
  };

  const handleResetSession = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    resetInterview(scholarship.id);
    setPendingReview(null);
    setAnswerDraft('');
    setShowVoicePreview(false);
    setShowMidHistory(false);
    setIsEvaluating(false);
  };

  return (
    <div className="space-y-4">
      <TargetWorkspaceHeader scholarship={scholarship} activeTab="wawancara" />

      {/* Bar Mode Chat vs Voice (Coming Soon) + Progres (Ringkas) */}
      <section className="bg-white border border-[#C8DCE0] rounded-[16px] px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-[#F3F9FA] border border-[#D5E5E8]">
          <button
            type="button"
            onClick={() => setShowVoicePreview(false)}
            className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-[8px] text-[13px] font-semibold transition-colors ${
              !showVoicePreview
                ? 'bg-[#2A8E9E] text-white'
                : 'text-[#516166] hover:text-[#180D39]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat</span>
          </button>
          <button
            type="button"
            onClick={() => setShowVoicePreview(true)}
            className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] text-[13px] font-semibold transition-colors ${
              showVoicePreview
                ? 'bg-[#180D39] text-white'
                : 'text-[#708186] hover:text-[#180D39]'
            }`}
          >
            <Mic className="w-3.5 h-3.5 shrink-0" />
            <span>Voice</span>
            <span
              className={`px-1.5 py-0.5 rounded-[5px] text-[10px] font-bold uppercase tracking-[0.04em] leading-none ${
                showVoicePreview
                  ? 'bg-white/15 text-[#5EEAD4]'
                  : 'bg-[#E2EFF1] text-[#2A8E9E]'
              }`}
            >
              Coming Soon
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3.5">
          <span className="text-[13px] font-semibold text-[#516166] tabular-nums">
            {pendingReview
              ? `Evaluasi Soal ${pendingReview.index}/${questions.length}`
              : isShowingFinalSummary
              ? `Selesai (${questions.length}/${questions.length})`
              : `Soal ${Math.min(answeredCount + 1, questions.length)}/${questions.length}`}
          </span>
          {answeredCount > 0 ? (
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#516166] hover:text-[#2A8E9E]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi</span>
            </button>
          ) : null}
        </div>
      </section>

      {/* Area Utama Wawancara */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Kolom Kiri (8 col): Preview Voice / Evaluasi Per Soal / Pertanyaan Aktif / Rapor Akhir */}
        <div className="lg:col-span-8 space-y-4">
          {showVoicePreview ? (
            /* STATE 0: PREVIEW MODE VOICE (COMING SOON) */
            <section className="bg-white border border-[#C8DCE0] rounded-[18px] p-4 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                    <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                    <span>Coming Soon · Mode Voice</span>
                  </div>
                  <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#180D39] leading-snug">
                    Simulasi wawancara suara segera hadir.
                  </h2>
                  <p className="text-[13.5px] text-[#516166] leading-relaxed max-w-xl">
                    Fitur latihan wawancara suara real-time dengan transkrip otomatis dan analisis intonasi AI sedang dalam tahap pengembangan.
                  </p>
                </div>
                <span className="w-11 h-11 rounded-[12px] bg-[#180D39] text-[#5EEAD4] flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" strokeWidth={2} />
                </span>
              </div>

              <div className="p-4 rounded-[14px] border border-dashed border-[#B8D0D4] bg-[#F3F9FA] flex flex-wrap items-center justify-between gap-4 opacity-80">
                <div className="inline-flex items-center gap-2.5 h-10 px-4 rounded-[9px] bg-[#E2EFF1] text-[#516166] text-[13px] font-semibold select-none">
                  <Lock className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                  <span>Rekam Jawaban Suara</span>
                </div>

                <div className="inline-flex items-center gap-2.5 text-[12.5px] text-[#708186]">
                  <span>Analisis suara AI · Segera tersedia</span>
                  <div className="inline-flex items-center gap-[3px] h-5" aria-hidden="true">
                    {[6, 12, 18, 10, 15, 8, 13, 7].map((h, i) => (
                      <span
                        key={i}
                        className="w-[3px] rounded-[1px] bg-[#B8D0D4]"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E9F3F4] flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px] text-[#516166]">
                  Gunakan <strong>Mode Chat</strong> untuk menyelesaikan simulasi wawancara sekarang.
                </p>
                <button
                  type="button"
                  onClick={() => setShowVoicePreview(false)}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785] transition-colors shrink-0"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>Lanjut di Mode Chat</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                </button>
              </div>
            </section>
          ) : pendingReview ? (
            <section className="bg-white border border-[#C8DCE0] rounded-[18px] p-4 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E9F3F4]">
                <div className="space-y-1">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E] tabular-nums">
                    Evaluasi Pertanyaan {pendingReview.index} · {pendingReview.topic}
                  </p>
                  <h2 className="text-[21px] font-normal tracking-[-0.02em] text-[#1D1E20] leading-snug">
                    Umpan balik jawabanmu
                  </h2>
                </div>
                <MatchScoreRing
                  score={pendingReview.record.score}
                  size="md"
                  caption={`Skor Soal ${pendingReview.index}`}
                />
              </div>

              {/* Konteks Soal & Jawaban yang Dikirim */}
              <div className="space-y-3">
                <p className="text-[13.5px] font-bold text-[#1D1E20]">
                  Pertanyaan: &ldquo;{pendingReview.record.question}&rdquo;
                </p>
                <div className="p-4 rounded-[14px] bg-[#F3F9FA] border border-[#E9F3F4] space-y-1">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#516166]">
                    Jawaban yang Kamu Kirim
                  </p>
                  <p className="text-[14px] text-[#1D1E20] leading-relaxed">
                    {pendingReview.record.answerText}
                  </p>
                </div>
              </div>

              {/* Evaluasi Kekuatan & Saran Penajaman */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-[14px] bg-[#F3FAF6] border border-[#15803D]/25 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#15803D]">
                    <CheckCircle2 className="w-4 h-4" strokeWidth={2.2} />
                    <span>Kekuatan Jawaban</span>
                  </div>
                  <p className="text-[13.5px] text-[#1D1E20] leading-relaxed">
                    {pendingReview.record.strength}
                  </p>
                </div>

                <div className="p-4 rounded-[14px] bg-[#F3F9FA] border border-[#2A8E9E]/30 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#2A8E9E]">
                    <Lightbulb className="w-4 h-4" strokeWidth={2} />
                    <span>Saran Penajaman</span>
                  </div>
                  <p className="text-[13.5px] text-[#1D1E20] leading-relaxed">
                    {pendingReview.record.tip}
                  </p>
                </div>
              </div>

              {/* Tombol Lanjut Pertanyaan Selanjutnya / Lihat Rapor / Siap Daftar */}
              <div className="pt-5 border-t border-[#E9F3F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[13px] text-[#516166] tabular-nums">
                  {hasMoreAfterPending
                    ? `Progres sesi: ${pendingReview.index}/${questions.length} terjawab.`
                    : progress.isReadyToApply
                    ? '4/4 tahap selesai — halaman Siap Daftar kini terbuka.'
                    : `Semua ${questions.length} pertanyaan selesai dinilai.`}
                </span>
                {hasMoreAfterPending ? (
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785] transition-colors"
                  >
                    <span>Pertanyaan Selanjutnya</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                ) : progress.isReadyToApply ? (
                  <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto h-10 px-4 rounded-[10px] border border-[#C8DCE0] bg-white text-[#180D39] text-[13.5px] font-semibold hover:border-[#2A8E9E] hover:text-[#2A8E9E] transition-colors"
                    >
                      <span>Lihat Rapor</span>
                    </button>
                    <Link
                      href={`/target/${scholarship.slug}/siap-daftar`}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-5 rounded-[10px] bg-[#15803D] text-white text-[13.5px] font-bold hover:bg-[#166534] transition-colors"
                    >
                      <Send className="w-4 h-4 shrink-0" strokeWidth={2.1} />
                      <span>
                        {progress.isSubmitted ? 'Lihat Status Pendaftaran' : 'Lanjut ke Siap Daftar'}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold hover:bg-[#227785] transition-colors"
                  >
                    <span>Lihat Rapor Wawancara</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} />
                  </button>
                )}
              </div>
            </section>
          ) : isShowingFinalSummary ? (
            /* STATE 2: RAPOR AKHIR KESELURUHAN */
            <section className="bg-white border border-[#15803D]/40 rounded-[18px] overflow-hidden">
              <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
                <MatchScoreRing
                  score={ws.interviewOverallScore ?? 85}
                  size="lg"
                  caption="Skor Wawancara"
                />
                <div className="space-y-1.5 min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#15803D]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                    <span>
                      {progress.isReadyToApply
                        ? '4/4 Tahap Selesai · Persiapan 100%'
                        : 'Tahap Wawancara Tuntas'}
                    </span>
                  </div>
                  <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#180D39] leading-snug">
                    Latihan wawancara {scholarship.name} selesai.
                  </h2>
                  <p className="text-[13.5px] text-[#516166] leading-relaxed">
                    {progress.isReadyToApply
                      ? 'Checklist, CV ATS, Motivation Letter, dan Wawancara sudah tuntas.'
                      : 'Lengkapi tahap sebelumnya untuk membuka halaman Siap Daftar.'}
                  </p>
                </div>
              </div>

              {progress.isReadyToApply ? (
                <div className="px-4 py-4 sm:px-6 bg-[#F3FAF6] border-t border-[#15803D]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[13.5px] font-semibold text-[#180D39]">
                    {progress.isSubmitted
                      ? 'Pendaftaran sudah tercatat — tinjau ringkasan berkasmu.'
                      : `Langkah akhir: buka portal resmi ${scholarship.provider} dan tandai pendaftaran.`}
                  </p>
                  <Link
                    href={`/target/${scholarship.slug}/siap-daftar`}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-5 rounded-[10px] bg-[#15803D] text-white text-[14px] font-bold hover:bg-[#166534] transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                    <span>
                      {progress.isSubmitted ? 'Lihat Halaman Sudah Daftar' : 'Lanjut ke Siap Daftar'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  </Link>
                </div>
              ) : null}
            </section>
          ) : currentQuestion ? (
            /* STATE 3: PERTANYAAN AKTIF */
            <section className="bg-white border border-[#C8DCE0] rounded-[18px] p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#2A8E9E] tabular-nums">
                  Soal {currentQuestion.index} · {currentQuestion.topic}
                </p>
                <button
                  type="button"
                  onClick={() => handleReadAloud(currentQuestion.question)}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#516166] hover:text-[#2A8E9E]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Bacakan</span>
                </button>
              </div>

              <div className="p-4 rounded-[12px] bg-[#F3F9FA] border-l-[3px] border-[#2A8E9E]">
                <p className="text-[15.5px] leading-relaxed text-[#1D1E20]">
                  &ldquo;{currentQuestion.question}&rdquo;
                </p>
              </div>

              {/* Kotak Jawaban */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="interview-answer"
                    className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#516166]"
                  >
                    Jawabanmu
                  </label>
                  <span className="text-[12px] text-[#708186]">Pola STAR</span>
                </div>
                <textarea
                  id="interview-answer"
                  rows={4}
                  value={answerDraft}
                  onChange={(e) => setAnswerDraft(e.target.value)}
                  placeholder='Tulis jawaban singkat (Situasi, Tugas, Aksi, Hasil), atau klik "Isi Cepat Jawaban" di bawah...'
                  className="w-full p-3.5 rounded-[12px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] leading-relaxed text-[#1D1E20] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>

              {isEvaluating ? (
                <div
                  className="p-4 rounded-[14px] bg-[#F3F9FA] border border-[#2A8E9E]/35 flex items-center gap-3"
                  aria-live="polite"
                >
                  <Loader2
                    className="w-5 h-5 text-[#2A8E9E] animate-spin shrink-0"
                    strokeWidth={2}
                  />
                  <div>
                    <p className="text-[13.5px] font-bold text-[#1D1E20]">
                      Sedang menganalisis jawaban wawancara...
                    </p>
                    <p className="text-[12.5px] text-[#516166] mt-0.5">{evalStageText}</p>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3 pt-1">
                {isSampleFilled ? (
                  <button
                    type="button"
                    disabled={isEvaluating}
                    onClick={() => setAnswerDraft('')}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-4 rounded-[10px] border border-[#B8D0D4] bg-white text-[#516166] text-[13.5px] font-semibold hover:border-[#B91C1C] hover:text-[#B91C1C] hover:bg-[#FEF2F2] disabled:opacity-50 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" strokeWidth={2} />
                    <span>Kosongkan Jawaban</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isEvaluating}
                    onClick={() => setAnswerDraft(currentQuestion.sampleAnswer)}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-4 rounded-[10px] border border-[#180D39] bg-[#180D39] text-white text-[13.5px] font-semibold hover:bg-[#29175E] disabled:opacity-50 transition-colors"
                  >
                    <Wand2 className="w-4 h-4 text-[#5EEAD4] shrink-0" strokeWidth={2} />
                    <span>Isi Cepat Jawaban</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={!answerDraft.trim() || isEvaluating}
                  onClick={handleSubmitAnswer}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-semibold hover:bg-[#227785] disabled:opacity-50 transition-colors"
                >
                  {isEvaluating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menganalisis Jawaban...</span>
                    </>
                  ) : (
                    <>
                      <span>Kirim Jawaban &amp; Nilai</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </section>
          ) : null}

          {/* RIWAYAT EVALUASI KESELURUHAN JAWABAN */}
          {!showVoicePreview && isShowingFinalSummary && ws.interviewAnswers.length > 0 ? (
            <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-4 sm:p-7 space-y-5">
              <div className="pb-3.5 border-b border-[#E9F3F4]">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
                  Riwayat Evaluasi ({ws.interviewAnswers.length} Pertanyaan)
                </p>
              </div>

              <div className="divide-y divide-[#E9F3F4]">
                {ws.interviewAnswers.map((ans, i) => (
                  <article key={ans.questionId} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[14px] font-bold text-[#1D1E20] leading-snug">
                        {i + 1}. {ans.question}
                      </p>
                      <span className="text-[14px] font-bold text-[#2A8E9E] tabular-nums shrink-0">
                        {ans.score}%
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[#516166] bg-[#F3F9FA] p-3.5 rounded-[10px] leading-relaxed">
                      {ans.answerText}
                    </p>
                    <div className="space-y-1 text-[13px]">
                      <p className="text-[#15803D]">
                        <strong>Kekuatan:</strong> {ans.strength}
                      </p>
                      <p className="text-[#516166]">
                        <strong className="text-[#1D1E20]">Saran Penajaman:</strong> {ans.tip}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : !showVoicePreview && !pendingReview && ws.interviewAnswers.length > 0 ? (
            /* Selama sesi berlangsung, riwayat soal sebelumnya tersedia rapi secara collapsible agar tidak mengganggu fokus */
            <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-4 sm:p-5 space-y-4">
              <button
                type="button"
                onClick={() => setShowMidHistory((prev) => !prev)}
                className="w-full flex items-center justify-between gap-3 text-left"
              >
                <span className="text-[12.5px] font-bold uppercase tracking-[0.07em] text-[#516166] tabular-nums">
                  Riwayat Evaluasi Sebelumnya ({ws.interviewAnswers.length})
                </span>
                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#2A8E9E]">
                  <span>{showMidHistory ? 'Sembunyikan' : 'Lihat Riwayat'}</span>
                  {showMidHistory ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {showMidHistory ? (
                <div className="pt-3 border-t border-[#E9F3F4] divide-y divide-[#E9F3F4]">
                  {ws.interviewAnswers.map((ans, i) => (
                    <article key={ans.questionId} className="py-4 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-[13.5px] font-bold text-[#1D1E20]">
                          {i + 1}. {ans.question}
                        </p>
                        <span className="text-[13.5px] font-bold text-[#2A8E9E] tabular-nums shrink-0">
                          {ans.score}%
                        </span>
                      </div>
                      <p className="text-[13px] text-[#15803D]">
                        <strong>Kekuatan:</strong> {ans.strength}
                      </p>
                      <p className="text-[13px] text-[#516166]">
                        <strong className="text-[#1D1E20]">Saran:</strong> {ans.tip}
                      </p>
                    </article>
                  ))}
                </div>
              ) : null}
            </section>
          ) : null}
        </div>

        {/* Kolom Kanan (4 col): Panduan & Peta Pertanyaan */}
        <aside className="lg:col-span-4 bg-white border border-[#D5E5E8] rounded-[20px] p-4 sm:p-6 space-y-5">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#2A8E9E]">
              Peta 5 Pertanyaan
            </p>
          </div>

          <ol className="space-y-2.5">
            {questions.map((q, idx) => {
              const isReviewingThis = pendingReview?.index === q.index;
              const done = idx < answeredCount && !isReviewingThis;
              const current = !pendingReview && idx === answeredCount && !ws.interviewCompleted;
              return (
                <li
                  key={q.id}
                  className={`p-3 rounded-[12px] border text-[13px] flex items-center justify-between gap-2 ${
                    isReviewingThis || current
                      ? 'bg-[#F3F9FA] border-[#2A8E9E] font-bold text-[#1D1E20]'
                      : done
                      ? 'bg-white border-[#D5E5E8] text-[#15803D]'
                      : 'bg-white border-[#E9F3F4] text-[#516166]'
                  }`}
                >
                  <span className="truncate">
                    {q.index}. {q.topic}
                  </span>
                  {isReviewingThis ? (
                    <span className="text-[11.5px] text-[#2A8E9E] shrink-0">Evaluasi</span>
                  ) : done ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  ) : current ? (
                    <span className="text-[11.5px] text-[#2A8E9E] shrink-0">Aktif</span>
                  ) : null}
                </li>
              );
            })}
          </ol>

          <div className="pt-4 border-t border-[#E9F3F4] space-y-1 text-[13px] text-[#516166]">
            <p className="font-bold text-[#1D1E20]">Tips Pola STAR</p>
            <p>Sebutkan singkat: Situasi, Tugas, Aksi nyatamu, dan Hasil terukurnya.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
