'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  Loader2,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { getScholarshipBySlug } from '@/data/scholarships';
import { generateMentorReply, getProactiveMentorGreeting } from '@/lib/simulationEngines';

interface LocalMsg {
  id: string;
  sender: 'mentor' | 'user';
  text: string;
  timestamp: string;
}

export function AiMentorDrawer() {
  const pathname = usePathname();
  const {
    mentorOpen,
    setMentorOpen,
    profile,
    evaluations,
    targets,
    targetIds,
    addMentorMessage,
  } = useBeasiswaku();

  const [input, setInput] = useState('');
  const [globalMessages, setGlobalMessages] = useState<LocalMsg[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingLabel, setThinkingLabel] = useState('Membaca profil & konteks beasiswamu...');
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  // Deteksi apakah user sedang di /beasiswa/[slug] atau /target/[slug]/*
  const activeScholarship = useMemo(() => {
    const match = pathname.match(/^\/(?:beasiswa|target)\/([^/]+)/);
    if (!match) return undefined;
    return getScholarshipBySlug(match[1]);
  }, [pathname]);

  const activeEval = activeScholarship ? evaluations[activeScholarship.id] : undefined;
  const isTargetContext = Boolean(activeScholarship && targets[activeScholarship.id]);

  const proactive = useMemo(
    () =>
      getProactiveMentorGreeting(
        pathname,
        profile,
        activeScholarship,
        activeEval,
        targetIds.length
      ),
    [pathname, profile, activeScholarship, activeEval, targetIds.length]
  );

  const messages: LocalMsg[] =
    isTargetContext && activeScholarship
      ? targets[activeScholarship.id].mentorMessages
      : globalMessages;

  useEffect(() => {
    if (mentorOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, mentorOpen, isThinking]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSend = (promptText?: string) => {
    const q = (promptText ?? input).trim();
    if (!q || isThinking) return;

    const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    setInput('');

    if (isTargetContext && activeScholarship) {
      addMentorMessage(activeScholarship.id, 'user', q);
    } else {
      setGlobalMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: 'user', text: q, timestamp: now },
      ]);
    }

    setIsThinking(true);
    setThinkingLabel('Membaca profil & konteks beasiswamu...');

    timersRef.current.forEach((id) => window.clearTimeout(id));
    const t1 = window.setTimeout(() => {
      setThinkingLabel('Menyiapkan saran yang pas untukmu...');
    }, 550);

    const t2 = window.setTimeout(() => {
      const reply = generateMentorReply(q, profile, activeScholarship, activeEval);
      const replyTime = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
      if (isTargetContext && activeScholarship) {
        addMentorMessage(activeScholarship.id, 'mentor', reply);
      } else {
        setGlobalMessages((prev) => [
          ...prev,
          { id: `m-${Date.now()}`, sender: 'mentor', text: reply, timestamp: replyTime },
        ]);
      }
      setIsThinking(false);
    }, 1150);

    timersRef.current = [t1, t2];
  };

  if (!mentorOpen) return null;

  const hasMessages = messages.length > 0 || isThinking;
  const firstName = profile.fullName ? profile.fullName.split(' ')[0] : 'Teman';

  return (
    <>
      {/* Backdrop Blur Penuh — halaman belakang tetap utuh, fokus penuh ke drawer */}
      <div
        className="fixed inset-0 z-40 bg-[#180D39]/25 backdrop-blur-[5px] transition-opacity"
        onClick={() => setMentorOpen(false)}
        aria-hidden="true"
      />

      {/* Overlay Drawer Setengah Layar (Desain Modern, Lega & Nyaman Dibaca) */}
      <aside
        aria-label="Panel AI Mentor"
        className="fixed top-0 right-0 z-50 h-[100dvh] w-full md:w-1/2 md:min-w-[540px] bg-white border-l border-[#C8DCE0] shadow-[0_24px_64px_rgba(24,13,57,0.22)] flex flex-col animate-drawer-in"
      >
        {/* Header Bersih & Modern */}
        <header className="px-4 sm:px-8 py-3.5 sm:py-4 bg-white border-b border-[#C8DCE0] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-[12px] bg-[#180D39] text-[#5EEAD4] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-[16px] font-bold text-[#180D39] leading-tight">AI Mentor</p>
                <span className="w-2 h-2 rounded-full bg-[#2A8E9E]" aria-hidden="true" />
              </div>
              <p className="text-[12.5px] text-[#516166] truncate mt-0.5">
                {activeScholarship
                  ? `Fokus: ${activeScholarship.name}`
                  : `${profile.major || 'Mahasiswa S1'} · Pendamping Beasiswa`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isTargetContext && globalMessages.length > 0 ? (
              <button
                type="button"
                onClick={() => setGlobalMessages([])}
                title="Mulai obrolan baru"
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[10px] border border-[#D5E5E8] text-[12.5px] font-semibold text-[#516166] hover:border-[#2A8E9E] hover:text-[#2A8E9E] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
                <span className="hidden sm:inline">Chat Baru</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => setMentorOpen(false)}
              aria-label="Minimize AI Mentor"
              title="Minimize AI Mentor"
              className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3.5 rounded-[10px] border border-[#C8DCE0] bg-[#F3F9FA] text-[12.5px] font-semibold text-[#180D39] hover:border-[#180D39] hover:bg-[#180D39] hover:text-white transition-colors"
            >
              <Minimize2 className="w-3.5 h-3.5" strokeWidth={2} />
              <span className="hidden sm:inline">Minimize</span>
              <span className="sm:hidden">Tutup</span>
            </button>
          </div>
        </header>

        {/* Area Konten / Percakapan */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-5 sm:py-6 bg-[#FAFDFE] flex flex-col">
          {!hasMessages ? (
            /* Tampilan Awal yang Lega & Mengundang */
            <div className="my-auto max-w-[540px] mx-auto w-full space-y-6 py-4">
              <div className="space-y-2">
                <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#2A8E9E]">
                  Halo, {firstName}
                </p>
                <h2 className="text-[21px] sm:text-[26px] font-normal tracking-[-0.025em] text-[#180D39] leading-snug">
                  Ada yang mau kita bahas soal beasiswamu?
                </h2>
              </div>

              {/* Catatan Kontekstual Mentor */}
              <div className="bg-white border border-[#C8DCE0] border-l-[3px] border-l-[#2A8E9E] rounded-r-[16px] rounded-l-[4px] p-4 sm:p-5">
                <p className="text-[14px] text-[#1D1E20] leading-[1.65]">{proactive.opener}</p>
              </div>

              {/* Pilihan Topik Cepat */}
              <div className="space-y-2.5">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#708186]">
                  Atau langsung mulai dari sini
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {proactive.quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isThinking}
                      onClick={() => handleSend(prompt)}
                      className="group w-full text-left text-[13.5px] font-medium text-[#180D39] bg-white border border-[#C8DCE0] rounded-[14px] px-4 py-3.5 hover:border-[#2A8E9E] hover:bg-[#F3F9FA] disabled:opacity-50 transition-colors flex items-center justify-between gap-3"
                    >
                      <span className="leading-snug">{prompt}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#708186] group-hover:text-[#2A8E9E] shrink-0 transition-colors"
                        strokeWidth={2}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Tampilan Thread Obrolan Aktif */
            <div className="space-y-5 flex-1">
              {/* Ringkasan Konteks Awal di Puncak Thread */}
              <div className="bg-white border border-[#D5E5E8] rounded-[14px] px-4 py-3 text-[13px] text-[#516166] leading-relaxed">
                <span className="font-bold text-[#180D39]">Catatan Mentor: </span>
                {proactive.opener}
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'mentor' ? (
                    <span className="w-8 h-8 rounded-[10px] bg-[#180D39] text-[#5EEAD4] flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4" strokeWidth={2} />
                    </span>
                  ) : null}

                  <div
                    className={`flex flex-col max-w-[88%] sm:max-w-[82%] ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`rounded-[18px] px-4 py-3 text-[14px] leading-[1.65] ${
                        msg.sender === 'user'
                          ? 'bg-[#180D39] text-white rounded-br-[4px]'
                          : 'bg-white border border-[#C8DCE0] text-[#1D1E20] rounded-bl-[4px]'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[11px] text-[#708186] mt-1 tabular-nums px-1">
                      {msg.sender === 'user' ? 'Kamu' : 'AI Mentor'} · {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isThinking ? (
                <div className="flex items-start gap-3" aria-live="polite">
                  <span className="w-8 h-8 rounded-[10px] bg-[#180D39] text-[#5EEAD4] flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" strokeWidth={2} />
                  </span>
                  <div className="rounded-[18px] rounded-bl-[4px] px-4 py-3 bg-white border border-[#2A8E9E]/40 flex items-center gap-2.5 text-[13.5px] text-[#1D1E20]">
                    <Loader2 className="w-4 h-4 text-[#2A8E9E] animate-spin shrink-0" strokeWidth={2} />
                    <span>{thinkingLabel}</span>
                  </div>
                </div>
              ) : null}

              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Footer Composer + Saran Lanjutan Ringkas saat Sudah Chat */}
        <div className="px-4 sm:px-8 py-3.5 sm:py-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-[#C8DCE0] bg-white space-y-3 shrink-0">
          {hasMessages && !isThinking ? (
            <div className="flex flex-wrap gap-2">
              {proactive.quickPrompts.slice(0, 2).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="text-[12px] font-medium text-[#516166] bg-[#F3F9FA] border border-[#D5E5E8] rounded-[8px] px-3 py-1.5 hover:border-[#2A8E9E] hover:text-[#180D39] transition-colors truncate max-w-full"
                >
                  {prompt}
                </button>
              ))}
            </div>
          ) : null}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 p-1.5 rounded-[14px] border border-[#C8DCE0] bg-[#F3F9FA] focus-within:bg-white focus-within:border-[#2A8E9E] transition-colors"
          >
            <input
              type="text"
              value={input}
              disabled={isThinking}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanya soal beasiswa, CV, esai, atau wawancara..."
              className="flex-1 min-w-0 h-10 px-3 bg-transparent text-[14px] text-[#1D1E20] placeholder:text-[#708186] focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isThinking || !input.trim()}
              aria-label="Kirim pesan ke AI Mentor"
              className="h-10 px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold inline-flex items-center gap-1.5 shrink-0 hover:bg-[#227785] disabled:opacity-45 transition-colors"
            >
              {isThinking ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span className="hidden sm:inline">Kirim</span>
                  <Send className="w-3.5 h-3.5" strokeWidth={2} />
                </>
              )}
            </button>
          </form>

          <p className="text-[11.5px] text-[#708186]">
            Riwayat obrolan tetap tersimpan saat panel kamu minimize.
          </p>
        </div>
      </aside>
    </>
  );
}
