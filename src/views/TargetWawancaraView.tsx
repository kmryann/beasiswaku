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
  FileText,
  Lightbulb,
  Loader2,
  Lock,
  MessageSquare,
  Mic,
  MicOff,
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

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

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
    setInterviewMode,
    saveInterviewAnswer,
    resetInterview,
    getTargetProgress,
  } = useBeasiswaku();

  const [answerDraft, setAnswerDraft] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalStageText, setEvalStageText] = useState('Menganalisis struktur jawaban pola STAR...');
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [pendingReview, setPendingReview] = useState<PendingReviewState | null>(null);
  const [showMidHistory, setShowMidHistory] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const timersRef = useRef<number[]>([]);

  const evaluation = scholarship ? evaluations[scholarship.id] : undefined;
  const questions = useMemo(() => {
    if (!scholarship || !evaluation) return [];
    return buildInterviewQuestions(scholarship, profile, evaluation);
  }, [scholarship, profile, evaluation]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore cleanup error
      }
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

  const mode = ws.interviewMode;
  const isShowingFinalSummary = ws.interviewCompleted && !pendingReview;
  const hasMoreAfterPending = pendingReview ? pendingReview.index < questions.length : false;

  const handleReadAloud = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    utter.rate = 1.0;
    window.speechSynthesis.speak(utter);
  };

  const handleToggleVoiceRecord = () => {
    if (isRecording) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsRecording(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceNotice(
        'Browser ini belum mendukung Web Speech API mikrofon secara langsung. Gunakan tombol "Gunakan Contoh Jawaban" atau ketik transkrip di kotak bawah.'
      );
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = 'id-ID';
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (event) => {
        const parts: string[] = [];
        for (let i = 0; i < event.results.length; i++) {
          parts.push(event.results[i][0].transcript);
        }
        setAnswerDraft(parts.join(' ').trim());
      };
      rec.onerror = () => {
        setIsRecording(false);
        setVoiceNotice(
          'Akses mikrofon tidak aktif atau ditolak. Kamu tetap bisa menggunakan "Gunakan Contoh Jawaban" untuk melanjutkan simulasi.'
        );
      };
      rec.onend = () => {
        setIsRecording(false);
      };
      recognitionRef.current = rec;
      rec.start();
      setVoiceNotice(null);
      setIsRecording(true);
    } catch {
      setVoiceNotice('Mikrofon tidak tersedia. Silakan gunakan tombol "Gunakan Contoh Jawaban".');
    }
  };

  const handleSubmitAnswer = () => {
    if (!currentQuestion || !answerDraft.trim() || isEvaluating) return;
    if (isRecording) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsRecording(false);
    }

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
      // Tampilkan evaluasi per soal terlebih dahulu sebelum lanjut ke pertanyaan selanjutnya
      setPendingReview({
        record,
        index: targetQuestion.index,
        topic: targetQuestion.topic,
      });
      setAnswerDraft('');
      setVoiceNotice(null);
      setIsEvaluating(false);
    }, 1350);

    timersRef.current = [t1, t2];
  };

  const handleNextQuestion = () => {
    setPendingReview(null);
    setAnswerDraft('');
    setVoiceNotice(null);
  };

  const handleResetSession = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    resetInterview(scholarship.id);
    setPendingReview(null);
    setAnswerDraft('');
    setVoiceNotice(null);
    setShowMidHistory(false);
    setIsEvaluating(false);
  };

  return (
    <div className="space-y-6">
      <TargetWorkspaceHeader
        scholarship={scholarship}
        activeTab="wawancara"
        hideReadyBanner={isShowingFinalSummary || Boolean(pendingReview && !hasMoreAfterPending)}
      />

      {/* Bar Mode Chat vs Voice + Progres */}
      <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setInterviewMode(scholarship.id, 'CHAT')}
            className={`inline-flex items-center gap-2 h-10 px-4 rounded-[10px] border text-[13.5px] font-semibold transition-colors ${
              mode === 'CHAT'
                ? 'bg-[#2A8E9E] border-[#2A8E9E] text-white'
                : 'bg-[#F3F9FA] border-[#D5E5E8] text-[#1D1E20] hover:border-[#2A8E9E]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Mode Chat</span>
          </button>
          <button
            type="button"
            onClick={() => setInterviewMode(scholarship.id, 'VOICE')}
            className={`inline-flex items-center gap-2 h-10 px-4 rounded-[10px] border text-[13.5px] font-semibold transition-colors ${
              mode === 'VOICE'
                ? 'bg-[#2A8E9E] border-[#2A8E9E] text-white'
                : 'bg-[#F3F9FA] border-[#D5E5E8] text-[#1D1E20] hover:border-[#2A8E9E]'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>Mode Voice (Suara)</span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[13.5px] font-semibold text-[#516166] tabular-nums">
            {pendingReview
              ? `Evaluasi Pertanyaan ${pendingReview.index} dari ${questions.length}`
              : isShowingFinalSummary
              ? `Sesi Selesai (${questions.length}/${questions.length} Pertanyaan)`
              : `Pertanyaan ${Math.min(answeredCount + 1, questions.length)} dari ${questions.length}`}
          </span>
          {answeredCount > 0 ? (
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#516166] hover:text-[#2A8E9E]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Sesi</span>
            </button>
          ) : null}
        </div>
      </section>

      {/* Area Utama Wawancara */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kolom Kiri (8 col): Evaluasi Per Soal / Pertanyaan Aktif / Rapor Akhir */}
        <div className="lg:col-span-8 space-y-5">
          {/* STATE 1: EVALUASI JAWABAN PER SOAL (tepat setelah klik Kirim Jawaban) */}
          {pendingReview ? (
            <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-6 sm:p-8 space-y-6">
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

              {/* Tombol Lanjut Pertanyaan Selanjutnya / Lanjut ke Siap Daftar */}
              <div className="pt-5 border-t border-[#E9F3F4] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13px] text-[#516166] tabular-nums">
                  {hasMoreAfterPending
                    ? `Progres sesi: ${pendingReview.index} dari ${questions.length} pertanyaan terjawab.`
                    : `Seluruh ${questions.length} pertanyaan selesai dinilai — persiapanmu kini 100%.`}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {hasMoreAfterPending ? (
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-semibold hover:bg-[#227785] transition-colors"
                    >
                      <span>Lanjut Pertanyaan Selanjutnya</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2} />
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] border border-[#C8DCE0] bg-white text-[#180D39] text-[13.5px] font-semibold hover:border-[#2A8E9E] hover:text-[#2A8E9E] transition-colors"
                      >
                        <span>Lihat Rapor Wawancara</span>
                      </button>
                      {progress.isReadyToApply ? (
                        <Link
                          href={`/target/${scholarship.slug}/siap-daftar`}
                          className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-[10px] bg-[#15803D] text-white text-[14px] font-semibold hover:bg-[#166534] transition-colors"
                        >
                          <Send className="w-4 h-4" strokeWidth={2} />
                          <span>Lanjut ke Siap Daftar</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={2} />
                        </Link>
                      ) : null}
                    </>
                  )}
                </div>
              </div>
            </section>
          ) : isShowingFinalSummary ? (
            /* STATE 2: RAPOR AKHIR KESELURUHAN */
            <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <MatchScoreRing
                  score={ws.interviewOverallScore ?? 85}
                  size="lg"
                  caption="Skor Wawancara"
                />
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#15803D]">
                    <CheckCircle2 className="w-4 h-4" strokeWidth={2.2} />
                    <span>Tahap Wawancara Tuntas</span>
                  </div>
                  <h2 className="text-[22px] font-normal tracking-[-0.02em] text-[#1D1E20]">
                    Latihan wawancara {scholarship.name} selesai.
                  </h2>
                </div>
              </div>

              {progress.isReadyToApply ? (
                <div className="p-4 sm:p-5 rounded-[14px] bg-[#F3FAF6] border border-[#15803D]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[14.5px] font-bold text-[#180D39]">
                    Persiapan 100% tuntas — buka portal pendaftaran di Tahap Siap Daftar.
                  </p>
                  <Link
                    href={`/target/${scholarship.slug}/siap-daftar`}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] bg-[#15803D] text-white text-[14px] font-semibold hover:bg-[#166534] transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>Lanjut ke Siap Daftar</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : null}
            </section>
          ) : currentQuestion ? (
            /* STATE 3: PERTANYAAN AKTIF */
            <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#2A8E9E] tabular-nums">
                  Pertanyaan {currentQuestion.index} · {currentQuestion.topic}
                </p>
                <button
                  type="button"
                  onClick={() => handleReadAloud(currentQuestion.question)}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#516166] hover:text-[#2A8E9E]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Bacakan Pertanyaan</span>
                </button>
              </div>

              <div className="p-5 rounded-[14px] bg-[#F3F9FA] border-l-[3px] border-[#2A8E9E]">
                <p className="text-[16.5px] leading-relaxed text-[#1D1E20]">
                  &ldquo;{currentQuestion.question}&rdquo;
                </p>
              </div>

              {/* Kontrol Khusus Mode Voice */}
              {mode === 'VOICE' ? (
                <div className="p-5 rounded-[16px] border border-[#D5E5E8] bg-[#F3F9FA] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handleToggleVoiceRecord}
                      className={`inline-flex items-center gap-2.5 h-11 px-5 rounded-[10px] text-[14px] font-semibold transition-colors ${
                        isRecording
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-[#2A8E9E] text-white hover:bg-[#227785]'
                      }`}
                    >
                      {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      <span>
                        {isRecording ? 'Hentikan Rekaman Suara' : 'Mulai Jawab dengan Suara'}
                      </span>
                    </button>

                    {/* Indikator gelombang 2D flat */}
                    <div className="inline-flex items-center gap-2 text-[13px] text-[#516166]">
                      <span>{isRecording ? 'Mendengarkan mikrofon...' : 'Siap merekam'}</span>
                      <div className="inline-flex items-center gap-[3px] h-5" aria-hidden="true">
                        {[8, 16, 20, 12, 18, 10, 15].map((h, i) => (
                          <span
                            key={i}
                            className={`w-[3px] rounded-[1px] ${
                              isRecording ? 'bg-[#2A8E9E]' : 'bg-[#B8D0D4]'
                            }`}
                            style={{ height: `${isRecording ? h : 6}px` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {voiceNotice ? (
                    <p className="text-[13px] text-[#B45309]">{voiceNotice}</p>
                  ) : null}
                </div>
              ) : null}

              {/* Kotak Jawaban / Transkrip */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="interview-answer"
                    className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#516166]"
                  >
                    {mode === 'VOICE'
                      ? 'Transkrip Jawaban (Bisa Diedit Sebelum Dikirim)'
                      : 'Jawabanmu'}
                  </label>
                  <button
                    type="button"
                    onClick={() => setAnswerDraft(currentQuestion.sampleAnswer)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#2A8E9E] hover:underline"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Gunakan Contoh Jawaban</span>
                  </button>
                </div>
                <textarea
                  id="interview-answer"
                  rows={5}
                  value={answerDraft}
                  onChange={(e) => setAnswerDraft(e.target.value)}
                  placeholder={
                    mode === 'VOICE'
                      ? 'Hasil suara akan muncul di sini, atau klik "Gunakan Contoh Jawaban" bila tanpa mikrofon...'
                      : 'Tulis jawabanmu secara terstruktur (Situasi, Tugas, Aksi, Hasil)...'
                  }
                  className="w-full p-4 rounded-[14px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14.5px] leading-relaxed text-[#1D1E20] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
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

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!answerDraft.trim() || isEvaluating}
                  onClick={handleSubmitAnswer}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[14px] font-semibold hover:bg-[#227785] disabled:opacity-50 transition-colors"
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
          {isShowingFinalSummary && ws.interviewAnswers.length > 0 ? (
            <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-6 sm:p-7 space-y-5">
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
          ) : !pendingReview && ws.interviewAnswers.length > 0 ? (
            /* Selama sesi berlangsung, riwayat soal sebelumnya tersedia rapi secara collapsible agar tidak mengganggu fokus */
            <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-5 space-y-4">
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
        <aside className="lg:col-span-4 bg-white border border-[#D5E5E8] rounded-[20px] p-6 space-y-5">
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
