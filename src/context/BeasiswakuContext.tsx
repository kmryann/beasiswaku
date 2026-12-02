'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AlertTriangle, ArrowRight, CheckCircle2, Info, X } from 'lucide-react';
import {
  InterviewAnswerRecord,
  MatchEvaluation,
  SessionState,
  StudentProfile,
  TargetProgressSummary,
  TargetWorkspace,
} from '@/types/beasiswaku';

export type ToastTone = 'success' | 'info' | 'warning';

export interface ToastAction {
  label: string;
  href: string;
}

interface ToastItem {
  id: string;
  message: string;
  tone: ToastTone;
  action?: ToastAction;
}
import { EMPTY_PROFILE, SAMPLE_PERSONAS } from '@/data/personas';
import { getScholarshipById, SCHOLARSHIPS } from '@/data/scholarships';
import { evaluateScholarshipMatch } from '@/lib/matchingEngine';
import { evaluateCvDraft, evaluateMotletDraft } from '@/lib/simulationEngines';
import { getTodayIso } from '@/lib/dateUtils';

const KEYS = {
  SESSION: 'beasiswaku_session_v1',
  PROFILE: 'beasiswaku_profile_v1',
  BOOKMARKS: 'beasiswaku_bookmarks_v2',
  TARGETS: 'beasiswaku_targets_v2',
};

interface BeasiswakuContextValue {
  hydrated: boolean;
  session: SessionState;
  profile: StudentProfile;
  bookmarks: string[];
  targets: Record<string, TargetWorkspace>;
  targetIds: string[];
  evaluations: Record<string, MatchEvaluation>;
  mentorOpen: boolean;
  setMentorOpen: (open: boolean) => void;
  quotaModalScholarshipId: string | null;
  setQuotaModalScholarshipId: (id: string | null) => void;
  lastOriginPath: string;

  // Actions
  registerAccount: (userName: string, email: string) => void;
  login: (userName: string, email: string) => void;
  loginDemo: () => void;
  logout: () => void;
  updateProfile: (next: StudentProfile, markOnboarded?: boolean) => void;
  applyPersona: (personaId: string, markOnboarded?: boolean) => void;
  toggleBookmark: (scholarshipId: string) => void;
  addTarget: (scholarshipId: string) => { ok: boolean; reason?: 'FULL' | 'EXISTS' };
  replaceTarget: (removeId: string, addId: string) => void;
  removeTarget: (scholarshipId: string) => void;
  toggleChecklistItem: (scholarshipId: string, itemId: string) => void;
  checkAllChecklistItems: (scholarshipId: string, itemIds: string[]) => void;
  updateCvDraft: (scholarshipId: string, text: string, uploadedFileName?: string | null) => void;
  runCvReview: (scholarshipId: string, overrideText?: string) => void;
  clearCvDraft: (scholarshipId: string) => void;
  updateMotletDraft: (scholarshipId: string, text: string, uploadedFileName?: string | null) => void;
  runMotletReview: (scholarshipId: string, overrideText?: string) => void;
  clearMotletDraft: (scholarshipId: string) => void;
  setInterviewMode: (scholarshipId: string, mode: 'CHAT' | 'VOICE') => void;
  saveInterviewAnswer: (scholarshipId: string, record: InterviewAnswerRecord, totalQuestions: number) => void;
  resetInterview: (scholarshipId: string) => void;
  markTargetSubmitted: (scholarshipId: string, submitted: boolean) => void;
  addMentorMessage: (scholarshipId: string, sender: 'mentor' | 'user', text: string) => void;
  getTargetProgress: (scholarshipId: string) => TargetProgressSummary;
  showToast: (message: string, tone?: ToastTone, action?: ToastAction) => void;
}

const DEFAULT_SESSION: SessionState = {
  isLoggedIn: false,
  userName: '',
  email: '',
  onboardingCompleted: false,
};

const BeasiswakuContext = createContext<BeasiswakuContextValue | null>(null);

function createEmptyTarget(scholarshipId: string): TargetWorkspace {
  return {
    scholarshipId,
    addedAt: getTodayIso(),
    checkedItemIds: [],
    cvDraftText: '',
    cvUploadedFileName: null,
    cvReview: null,
    motletDraftText: '',
    motletUploadedFileName: null,
    motletReview: null,
    interviewMode: 'CHAT',
    interviewAnswers: [],
    interviewCompleted: false,
    interviewOverallScore: null,
    submittedAt: null,
    mentorMessages: [],
  };
}

export function BeasiswakuProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [hydrated, setHydrated] = useState(false);
  const [session, setSession] = useState<SessionState>(DEFAULT_SESSION);
  const [profile, setProfile] = useState<StudentProfile>(SAMPLE_PERSONAS[0].profile);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [targets, setTargets] = useState<Record<string, TargetWorkspace>>({});
  const [mentorOpen, setMentorOpen] = useState(false);
  const [quotaModalScholarshipId, setQuotaModalScholarshipId] = useState<string | null>(null);
  const [lastOriginPath, setLastOriginPath] = useState<string>('/rekomendasi');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastTimersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    if (
      pathname === '/dashboard' ||
      pathname === '/rekomendasi' ||
      pathname === '/katalog' ||
      pathname === '/profil' ||
      pathname.startsWith('/target/')
    ) {
      setLastOriginPath(pathname);
    }
  }, [pathname]);

  const dismissToast = useCallback((id: string) => {
    if (toastTimersRef.current[id]) {
      window.clearTimeout(toastTimersRef.current[id]);
      delete toastTimersRef.current[id];
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastTone = 'success', action?: ToastAction) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone, action }]);
      if (typeof window !== 'undefined') {
        const duration = action ? 5500 : 3500;
        toastTimersRef.current[id] = window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
    },
    [dismissToast]
  );

  useEffect(() => {
    return () => {
      Object.values(toastTimersRef.current).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  useEffect(() => {
    try {
      const sRaw = localStorage.getItem(KEYS.SESSION);
      const pRaw = localStorage.getItem(KEYS.PROFILE);
      const bRaw = localStorage.getItem(KEYS.BOOKMARKS);
      const tRaw = localStorage.getItem(KEYS.TARGETS);

      if (sRaw) setSession(JSON.parse(sRaw));
      if (pRaw) setProfile(JSON.parse(pRaw));
      if (bRaw) setBookmarks(JSON.parse(bRaw));
      if (tRaw) {
        const parsed = JSON.parse(tRaw) as Record<string, TargetWorkspace>;
        const entries = Object.entries(parsed).slice(0, 2);
        setTargets(Object.fromEntries(entries));
      } else {
        // Default: belum ada beasiswa yang dijadikan target (0/2)
        setTargets({});
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEYS.SESSION, JSON.stringify(session));
      localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
      localStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(bookmarks));
      localStorage.setItem(KEYS.TARGETS, JSON.stringify(targets));
    } catch {
      // ignore quota error
    }
  }, [hydrated, session, profile, bookmarks, targets]);

  const evaluations = useMemo(() => {
    const map: Record<string, MatchEvaluation> = {};
    for (const s of SCHOLARSHIPS) {
      map[s.id] = evaluateScholarshipMatch(profile, s);
    }
    return map;
  }, [profile]);

  const targetIds = useMemo(() => Object.keys(targets), [targets]);

  const registerAccount = useCallback((userName: string, email: string) => {
    const cleanName = userName.trim() || 'Mahasiswa S1';
    const cleanEmail = email.trim() || 'mahasiswa@kampus.ac.id';
    setSession({
      isLoggedIn: true,
      userName: cleanName,
      email: cleanEmail,
      onboardingCompleted: false,
    });
    setProfile({
      ...EMPTY_PROFILE,
      fullName: cleanName,
    });
    setTargets({});
    setBookmarks([]);
    setMentorOpen(false);
    setQuotaModalScholarshipId(null);
  }, []);

  const login = useCallback((userName: string, email: string) => {
    const cleanName = userName.trim() || 'Mahasiswa S1';
    const cleanEmail = email.trim() || 'mahasiswa@kampus.ac.id';
    setSession((prev) => ({
      isLoggedIn: true,
      userName: cleanName,
      email: cleanEmail,
      onboardingCompleted: prev.onboardingCompleted,
    }));
    setProfile((prev) => ({
      ...prev,
      fullName: cleanName,
    }));
  }, []);

  const loginDemo = useCallback(() => {
    const defaultPersona = SAMPLE_PERSONAS[0].profile;
    setSession({
      isLoggedIn: true,
      userName: defaultPersona.fullName,
      email: 'raka.pratama@mail.ugm.ac.id',
      onboardingCompleted: true,
    });
    setProfile({ ...defaultPersona });
  }, []);

  const logout = useCallback(() => {
    setSession(DEFAULT_SESSION);
    setMentorOpen(false);
  }, []);

  const updateProfile = useCallback((next: StudentProfile, markOnboarded = false) => {
    setProfile(next);
    setSession((prev) => ({
      ...prev,
      isLoggedIn: true,
      userName: next.fullName || prev.userName || 'Mahasiswa S1',
      onboardingCompleted: markOnboarded ? true : prev.onboardingCompleted,
    }));
  }, []);

  const applyPersona = useCallback((personaId: string, markOnboarded = false) => {
    const found = SAMPLE_PERSONAS.find((p) => p.id === personaId);
    if (!found) return;
    setProfile({ ...found.profile });
    setSession((prev) => ({
      isLoggedIn: true,
      userName: found.profile.fullName,
      email: `${found.profile.fullName.toLowerCase().replace(/\s+/g, '.')}@mahasiswa.ac.id`,
      onboardingCompleted: markOnboarded ? true : prev.onboardingCompleted,
    }));
  }, []);

  const toggleBookmark = useCallback(
    (scholarshipId: string) => {
      const s = getScholarshipById(scholarshipId);
      const alreadySaved = bookmarks.includes(scholarshipId);
      setBookmarks((prev) =>
        prev.includes(scholarshipId)
          ? prev.filter((id) => id !== scholarshipId)
          : [...prev, scholarshipId]
      );
      showToast(
        alreadySaved
          ? `${s?.name ?? 'Beasiswa'} dihapus dari simpanan.`
          : `${s?.name ?? 'Beasiswa'} berhasil disimpan.`,
        alreadySaved ? 'info' : 'success'
      );
    },
    [bookmarks, showToast]
  );

  const addTarget = useCallback(
    (scholarshipId: string): { ok: boolean; reason?: 'FULL' | 'EXISTS' } => {
      if (targets[scholarshipId]) return { ok: false, reason: 'EXISTS' };
      if (Object.keys(targets).length >= 2) {
        setQuotaModalScholarshipId(scholarshipId);
        showToast('Kuota 2/2 Target Saya penuh. Pilih target yang ingin diganti.', 'warning');
        return { ok: false, reason: 'FULL' };
      }
      const s = getScholarshipById(scholarshipId);
      setTargets((prev) => ({
        ...prev,
        [scholarshipId]: createEmptyTarget(scholarshipId),
      }));
      showToast(`${s?.name ?? 'Beasiswa'} ditambahkan ke Target Saya.`, 'success');
      return { ok: true };
    },
    [targets, showToast]
  );

  const replaceTarget = useCallback(
    (removeId: string, addId: string) => {
      const added = getScholarshipById(addId);
      setTargets((prev) => {
        const next = { ...prev };
        delete next[removeId];
        next[addId] = createEmptyTarget(addId);
        return next;
      });
      setQuotaModalScholarshipId(null);
      showToast(`Target diperbarui ke ${added?.name ?? 'beasiswa pilihanmu'}.`, 'success');
    },
    [showToast]
  );

  const removeTarget = useCallback(
    (scholarshipId: string) => {
      const s = getScholarshipById(scholarshipId);
      setTargets((prev) => {
        const next = { ...prev };
        delete next[scholarshipId];
        return next;
      });
      showToast(`${s?.name ?? 'Beasiswa'} dihapus dari Target Saya.`, 'info');
    },
    [showToast]
  );

  const toggleChecklistItem = useCallback((scholarshipId: string, itemId: string) => {
    setTargets((prev) => {
      const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
      const exists = current.checkedItemIds.includes(itemId);
      return {
        ...prev,
        [scholarshipId]: {
          ...current,
          checkedItemIds: exists
            ? current.checkedItemIds.filter((i) => i !== itemId)
            : [...current.checkedItemIds, itemId],
        },
      };
    });
  }, []);

  const checkAllChecklistItems = useCallback(
    (scholarshipId: string, itemIds: string[]) => {
      setTargets((prev) => {
        const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
        return {
          ...prev,
          [scholarshipId]: {
            ...current,
            checkedItemIds: Array.from(new Set(itemIds)),
          },
        };
      });
      showToast('Seluruh checklist administrasi & gap ditandai selesai.', 'success');
    },
    [showToast]
  );

  const updateCvDraft = useCallback(
    (scholarshipId: string, text: string, uploadedFileName?: string | null) => {
      setTargets((prev) => {
        const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
        return {
          ...prev,
          [scholarshipId]: {
            ...current,
            cvDraftText: text,
            cvUploadedFileName:
              uploadedFileName !== undefined ? uploadedFileName : current.cvUploadedFileName,
          },
        };
      });
    },
    []
  );

  const runCvReview = useCallback(
    (scholarshipId: string, overrideText?: string) => {
      const s = getScholarshipById(scholarshipId);
      if (!s) return;
      setTargets((prev) => {
        const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
        const textToEval = overrideText !== undefined ? overrideText : current.cvDraftText;
        const review = evaluateCvDraft(textToEval, s, profile);
        return {
          ...prev,
          [scholarshipId]: {
            ...current,
            cvDraftText: textToEval,
            cvReview: review,
          },
        };
      });
    },
    [profile]
  );

  const clearCvDraft = useCallback((scholarshipId: string) => {
    setTargets((prev) => {
      const current = prev[scholarshipId];
      if (!current) return prev;
      return {
        ...prev,
        [scholarshipId]: {
          ...current,
          cvDraftText: '',
          cvUploadedFileName: null,
          cvReview: null,
        },
      };
    });
  }, []);

  const updateMotletDraft = useCallback(
    (scholarshipId: string, text: string, uploadedFileName?: string | null) => {
      setTargets((prev) => {
        const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
        return {
          ...prev,
          [scholarshipId]: {
            ...current,
            motletDraftText: text,
            motletUploadedFileName:
              uploadedFileName !== undefined ? uploadedFileName : current.motletUploadedFileName,
          },
        };
      });
    },
    []
  );

  const runMotletReview = useCallback(
    (scholarshipId: string, overrideText?: string) => {
      const s = getScholarshipById(scholarshipId);
      if (!s) return;
      setTargets((prev) => {
        const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
        const textToEval = overrideText !== undefined ? overrideText : current.motletDraftText;
        const review = evaluateMotletDraft(textToEval, s, profile);
        return {
          ...prev,
          [scholarshipId]: {
            ...current,
            motletDraftText: textToEval,
            motletReview: review,
          },
        };
      });
    },
    [profile]
  );

  const clearMotletDraft = useCallback((scholarshipId: string) => {
    setTargets((prev) => {
      const current = prev[scholarshipId];
      if (!current) return prev;
      return {
        ...prev,
        [scholarshipId]: {
          ...current,
          motletDraftText: '',
          motletUploadedFileName: null,
          motletReview: null,
        },
      };
    });
  }, []);

  const setInterviewMode = useCallback((scholarshipId: string, mode: 'CHAT' | 'VOICE') => {
    setTargets((prev) => {
      const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
      return {
        ...prev,
        [scholarshipId]: { ...current, interviewMode: mode },
      };
    });
  }, []);

  const saveInterviewAnswer = useCallback(
    (scholarshipId: string, record: InterviewAnswerRecord, totalQuestions: number) => {
      setTargets((prev) => {
        const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
        const filtered = current.interviewAnswers.filter((a) => a.questionId !== record.questionId);
        const nextAnswers = [...filtered, record];
        const completed = nextAnswers.length >= totalQuestions;
        const avg = completed
          ? Math.round(nextAnswers.reduce((acc, cur) => acc + cur.score, 0) / nextAnswers.length)
          : current.interviewOverallScore;
        return {
          ...prev,
          [scholarshipId]: {
            ...current,
            interviewAnswers: nextAnswers,
            interviewCompleted: completed,
            interviewOverallScore: avg,
          },
        };
      });
    },
    []
  );

  const resetInterview = useCallback((scholarshipId: string) => {
    setTargets((prev) => {
      const current = prev[scholarshipId] || createEmptyTarget(scholarshipId);
      return {
        ...prev,
        [scholarshipId]: {
          ...current,
          interviewAnswers: [],
          interviewCompleted: false,
          interviewOverallScore: null,
        },
      };
    });
  }, []);

  const markTargetSubmitted = useCallback(
    (scholarshipId: string, submitted: boolean) => {
      const scholarship = getScholarshipById(scholarshipId);
      setTargets((prev) => {
        const current = prev[scholarshipId];
        if (!current) return prev;
        return {
          ...prev,
          [scholarshipId]: {
            ...current,
            submittedAt: submitted ? getTodayIso() : null,
          },
        };
      });
      if (submitted) {
        showToast(
          scholarship
            ? `Selamat! ${scholarship.name} ditandai Sudah Mendaftar.`
            : 'Status pendaftaran berhasil ditandai.',
          'success'
        );
      } else {
        showToast('Status pendaftaran dikembalikan ke Siap Daftar.', 'info');
      }
    },
    [showToast]
  );

  const addMentorMessage = useCallback(
    (scholarshipId: string, sender: 'mentor' | 'user', text: string) => {
      setTargets((prev) => {
        const key = scholarshipId || 'global';
        const current = prev[key] || createEmptyTarget(key);
        const msg = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          sender,
          text,
          timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        };
        if (key === 'global') return prev;
        return {
          ...prev,
          [key]: {
            ...current,
            mentorMessages: [...current.mentorMessages, msg],
          },
        };
      });
    },
    []
  );

  const getTargetProgress = useCallback(
    (scholarshipId: string): TargetProgressSummary => {
      const scholarship = getScholarshipById(scholarshipId);
      const ws = targets[scholarshipId];
      const evalObj = evaluations[scholarshipId];
      const allItems = [
        ...(evalObj?.gapActions ?? []),
        ...(scholarship?.mandatoryChecklist ?? []),
      ];
      const totalItems = allItems.length;
      const checkedCount = ws
        ? allItems.filter((item) => ws.checkedItemIds.includes(item.id)).length
        : 0;

      const checklistDone = totalItems > 0 && checkedCount >= totalItems;
      const cvDone = Boolean(ws?.cvReview && ws.cvReview.score >= 80);
      const motletDone = Boolean(ws?.motletReview && ws.motletReview.score >= 80);
      const interviewDone = Boolean(ws?.interviewCompleted);

      // 4 x 25% formula dengan progres parsial checklist dan wawancara (+5% per soal terjawab)
      const checklistPart = checklistDone
        ? 25
        : totalItems > 0
        ? Math.min(20, Math.round((checkedCount / totalItems) * 20))
        : 0;
      const interviewPart = interviewDone
        ? 25
        : Math.min(20, (ws?.interviewAnswers.length ?? 0) * 5);
      const totalPercent =
        checklistPart + (cvDone ? 25 : 0) + (motletDone ? 25 : 0) + interviewPart;

      const isReadyToApply = checklistDone && cvDone && motletDone && interviewDone;
      const submittedAt = ws?.submittedAt ?? null;

      return {
        totalPercent: isReadyToApply ? 100 : totalPercent,
        checklistDone,
        checklistCount: checkedCount,
        checklistTotal: totalItems,
        cvDone,
        motletDone,
        interviewDone,
        isReadyToApply,
        isSubmitted: Boolean(submittedAt),
        submittedAt,
      };
    },
    [evaluations, targets]
  );

  const value = useMemo<BeasiswakuContextValue>(
    () => ({
      hydrated,
      session,
      profile: hydrated ? profile : EMPTY_PROFILE,
      bookmarks,
      targets,
      targetIds,
      evaluations,
      mentorOpen,
      setMentorOpen,
      quotaModalScholarshipId,
      setQuotaModalScholarshipId,
      lastOriginPath,
      registerAccount,
      login,
      loginDemo,
      logout,
      updateProfile,
      applyPersona,
      toggleBookmark,
      addTarget,
      replaceTarget,
      removeTarget,
      toggleChecklistItem,
      checkAllChecklistItems,
      updateCvDraft,
      runCvReview,
      clearCvDraft,
      updateMotletDraft,
      runMotletReview,
      clearMotletDraft,
      setInterviewMode,
      saveInterviewAnswer,
      resetInterview,
      markTargetSubmitted,
      addMentorMessage,
      getTargetProgress,
      showToast,
    }),
    [
      hydrated,
      session,
      profile,
      bookmarks,
      targets,
      targetIds,
      evaluations,
      mentorOpen,
      quotaModalScholarshipId,
      lastOriginPath,
      registerAccount,
      login,
      loginDemo,
      logout,
      updateProfile,
      applyPersona,
      toggleBookmark,
      addTarget,
      replaceTarget,
      removeTarget,
      toggleChecklistItem,
      checkAllChecklistItems,
      updateCvDraft,
      runCvReview,
      clearCvDraft,
      updateMotletDraft,
      runMotletReview,
      clearMotletDraft,
      setInterviewMode,
      saveInterviewAnswer,
      resetInterview,
      markTargetSubmitted,
      addMentorMessage,
      getTargetProgress,
      showToast,
    ]
  );

  return (
    <BeasiswakuContext.Provider value={value}>
      {children}

      {/* Global Toast Viewport: Top-Center Kontras Tinggi agar Langsung Terlihat */}
      {toasts.length > 0 ? (
        <div
          aria-live="polite"
          aria-atomic="false"
          className="fixed top-5 left-1/2 -translate-x-1/2 z-[70] flex flex-col items-center gap-2.5 w-[calc(100vw-2rem)] max-w-[440px] pointer-events-none"
        >
          {toasts.map((toast) => {
            const Icon =
              toast.tone === 'warning'
                ? AlertTriangle
                : toast.tone === 'info'
                ? Info
                : CheckCircle2;
            const iconBg =
              toast.tone === 'warning'
                ? 'bg-[#F59E0B]/20 text-[#FBBF24]'
                : toast.tone === 'info'
                ? 'bg-[#5EEAD4]/20 text-[#5EEAD4]'
                : 'bg-[#2A8E9E] text-white';
            const barColor =
              toast.tone === 'warning'
                ? 'bg-[#FBBF24]'
                : toast.tone === 'info'
                ? 'bg-[#5EEAD4]'
                : 'bg-[#2A8E9E]';

            return (
              <div
                key={toast.id}
                role="status"
                className="pointer-events-auto animate-toast-in w-full bg-[#180D39] text-white border border-white/15 rounded-[14px] overflow-hidden shadow-[0_16px_40px_rgba(24,13,57,0.34)]"
              >
                <div className="px-4 py-3.5 flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 ${iconBg}`}
                  >
                    <Icon className="w-4.5 h-4.5" strokeWidth={2.2} />
                  </span>
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-[13.5px] font-semibold text-white leading-snug">
                      {toast.message}
                    </p>
                    {toast.action ? (
                      <button
                        type="button"
                        onClick={() => {
                          const dest = toast.action?.href;
                          dismissToast(toast.id);
                          if (dest && typeof window !== 'undefined') {
                            if (window.location.pathname !== dest) {
                              window.history.pushState(null, '', dest);
                              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                            }
                          }
                        }}
                        className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#5EEAD4] hover:underline"
                      >
                        <span>{toast.action.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                      </button>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => dismissToast(toast.id)}
                    aria-label="Tutup notifikasi"
                    className="w-7 h-7 rounded-[8px] flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" strokeWidth={2} />
                  </button>
                </div>
                <div className="w-full h-[3px] bg-white/10">
                  <div
                    className={`h-full animate-toast-bar ${barColor}`}
                    style={toast.action ? { animationDuration: '5.5s' } : undefined}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </BeasiswakuContext.Provider>
  );
}

export function useBeasiswaku() {
  const ctx = useContext(BeasiswakuContext);
  if (!ctx) {
    throw new Error('useBeasiswaku must be used inside BeasiswakuProvider');
  }
  return ctx;
}
