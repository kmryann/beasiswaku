'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { AutoFillButton } from '@/components/AutoFillButton';
import { MatchingLoaderScreen } from '@/components/MatchingLoaderScreen';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { SAMPLE_PERSONAS } from '@/data/personas';
import {
  EnglishTestType,
  FacultyCluster,
  FinancialNeedLevel,
  ScopePreference,
  StudentProfile,
} from '@/types/beasiswaku';

const EMPTY_ONBOARDING_DRAFT: StudentProfile = {
  fullName: '',
  university: '',
  facultyCluster: 'STEM',
  major: '',
  semester: 1,
  gpa: null,
  englishTestType: 'NONE',
  englishScore: null,
  financialNeedLevel: null,
  hasKipKOrSktm: false,
  preferredScope: 'SEMUA',
  organizations: [],
  achievements: [],
  hasResearchOrPublication: false,
  researchSummary: '',
  volunteeringSummary: '',
};

const ONBOARDING_STEPS = [
  { num: 1 as const, label: 'Akademik & Bahasa' },
  { num: 2 as const, label: 'Finansial & Cakupan' },
  { num: 3 as const, label: 'Organisasi & Prestasi' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { session, hydrated, updateProfile } = useBeasiswaku();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [hasInteractedStep, setHasInteractedStep] = useState(false);

  const [draft, setDraft] = useState<StudentProfile>(EMPTY_ONBOARDING_DRAFT);
  const [orgRole, setOrgRole] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgLeadership, setOrgLeadership] = useState(false);
  const [achTitle, setAchTitle] = useState('');
  const [achLevel, setAchLevel] = useState<'Kampus' | 'Nasional' | 'Internasional'>('Nasional');
  const prefilledFromSessionRef = useRef(false);

  // Validasi wajib isi per langkah
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [stepAlert, setStepAlert] = useState<string | null>(null);

  // State animasi pencarian rekomendasi pasca-onboarding
  const [isSearchingRecs, setIsSearchingRecs] = useState(false);
  const [searchStage, setSearchStage] = useState(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (!hydrated || prefilledFromSessionRef.current) return;
    if (session.userName && session.userName.trim() && session.userName !== 'Mahasiswa S1') {
      setDraft((prev) => (prev.fullName.trim() ? prev : { ...prev, fullName: session.userName.trim() }));
      prefilledFromSessionRef.current = true;
    }
  }, [hydrated, session.userName]);

  useEffect(() => {
    router.prefetch('/rekomendasi');
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, [router]);

  const hasFormData = Boolean(
    draft.university.trim() ||
      draft.major.trim() ||
      draft.gpa !== null ||
      draft.englishTestType !== 'NONE' ||
      draft.financialNeedLevel !== null ||
      draft.hasKipKOrSktm ||
      orgRole.trim() ||
      orgName.trim() ||
      achTitle.trim() ||
      draft.hasResearchOrPublication ||
      draft.researchSummary.trim() ||
      draft.volunteeringSummary.trim()
  );

  const clearFieldError = (key: string) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setStepAlert(null);
  };

  const validateStep = (targetStep: 1 | 2 | 3): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!draft.fullName.trim()) {
        nextErrors.fullName = 'Wajib diisi.';
      }
      if (!draft.university.trim()) {
        nextErrors.university = 'Wajib diisi.';
      }
      if (!draft.major.trim()) {
        nextErrors.major = 'Wajib diisi.';
      }
      if (draft.semester > 1 && (draft.gpa === null || Number.isNaN(draft.gpa))) {
        nextErrors.gpa = 'Wajib diisi (semester 2+).';
      } else if (draft.gpa !== null && (draft.gpa < 0 || draft.gpa > 4)) {
        nextErrors.gpa = 'Rentang 0.00–4.00.';
      }
      if (
        draft.englishTestType !== 'NONE' &&
        (draft.englishScore === null || Number.isNaN(draft.englishScore) || draft.englishScore <= 0)
      ) {
        nextErrors.englishScore = 'Masukkan skor tes.';
      }
    }

    if (targetStep === 2) {
      if (!draft.financialNeedLevel) {
        nextErrors.financialNeedLevel = 'Pilih salah satu opsi.';
      }
    }

    if (targetStep === 3) {
      const hasOrgRole = Boolean(orgRole.trim());
      const hasOrgName = Boolean(orgName.trim());

      if (hasOrgRole && !hasOrgName) {
        nextErrors.orgName = 'Lengkapi nama organisasi.';
      }
      if (hasOrgName && !hasOrgRole) {
        nextErrors.orgRole = 'Lengkapi peran organisasi.';
      }
    }

    return nextErrors;
  };

  const goToStep = (nextStep: 1 | 2 | 3) => {
    if (nextStep === step) return;

    // Pindah mundur selalu diperbolehkan
    if (nextStep < step) {
      setErrors({});
      setStepAlert(null);
      setSlideDir('prev');
      setHasInteractedStep(true);
      setStep(nextStep);
      return;
    }

    // Pindah maju wajib lulus validasi setiap langkah sebelumnya
    for (let s = step; s < nextStep; s += 1) {
      const checkStep = s as 1 | 2 | 3;
      const stepErrs = validateStep(checkStep);
      if (Object.keys(stepErrs).length > 0) {
        setErrors(stepErrs);
        setStepAlert(`Lengkapi kolom wajib di Langkah ${checkStep}.`);
        if (checkStep !== step) {
          setSlideDir(checkStep > step ? 'next' : 'prev');
          setHasInteractedStep(true);
          setStep(checkStep);
        }
        return;
      }
    }

    setErrors({});
    setStepAlert(null);
    setSlideDir('next');
    setHasInteractedStep(true);
    setStep(nextStep);
  };

  const handleLoadPersona = (personaId: string) => {
    const found = SAMPLE_PERSONAS.find((p) => p.id === personaId);
    if (!found) return;
    setDraft({ ...found.profile });
    setOrgRole(found.profile.organizations[0]?.role || '');
    setOrgName(found.profile.organizations[0]?.orgName || '');
    setOrgLeadership(Boolean(found.profile.organizations[0]?.isLeadership));
    setAchTitle(found.profile.achievements[0]?.title || '');
    setAchLevel(found.profile.achievements[0]?.level || 'Nasional');
    setErrors({});
    setStepAlert(null);
  };

  const handleClearForm = () => {
    setDraft(EMPTY_ONBOARDING_DRAFT);
    setOrgRole('');
    setOrgName('');
    setOrgLeadership(false);
    setAchTitle('');
    setAchLevel('Nasional');
    setErrors({});
    setStepAlert(null);
  };

  const handleFinish = () => {
    if (isSearchingRecs) return;

    // Validasi penuh Langkah 1, 2, dan 3 sebelum membuka rekomendasi
    for (const checkStep of [1, 2, 3] as const) {
      const stepErrs = validateStep(checkStep);
      if (Object.keys(stepErrs).length > 0) {
        setErrors(stepErrs);
        setStepAlert(`Lengkapi kolom wajib di Langkah ${checkStep}.`);
        if (checkStep !== step) {
          setSlideDir(checkStep > step ? 'next' : 'prev');
          setHasInteractedStep(true);
          setStep(checkStep);
        }
        return;
      }
    }

    setErrors({});
    setStepAlert(null);

    const finalProfile: StudentProfile = {
      ...draft,
      fullName: draft.fullName.trim(),
      university: draft.university.trim(),
      major: draft.major.trim(),
      organizations:
        orgRole.trim() || orgName.trim()
          ? [
              {
                role: orgRole.trim() || 'Anggota Aktif',
                orgName: orgName.trim() || 'Organisasi Kampus',
                isLeadership: orgLeadership,
                summary:
                  draft.organizations[0]?.summary || 'Aktif mengelola program kerja mahasiswa.',
              },
            ]
          : [],
      achievements: achTitle.trim()
        ? [{ title: achTitle.trim(), level: achLevel, year: 2026 }]
        : [],
    };

    updateProfile(finalProfile, true);
    setIsSearchingRecs(true);
    setSearchStage(0);

    timersRef.current.forEach((id) => window.clearTimeout(id));
    const t1 = window.setTimeout(() => setSearchStage(1), 900);
    const t2 = window.setTimeout(() => setSearchStage(2), 1850);
    const t3 = window.setTimeout(() => setSearchStage(3), 2650);
    const t4 = window.setTimeout(() => {
      router.push('/rekomendasi');
    }, 3200);

    timersRef.current = [t1, t2, t3, t4];
  };

  // Layar Analisis Pencarian Rekomendasi Pasca-Onboarding
  if (isSearchingRecs) {
    const summaryParts = [
      draft.major.trim() || draft.facultyCluster,
      `Semester ${draft.semester}`,
      draft.gpa !== null ? `IPK ${draft.gpa.toFixed(2)}` : null,
    ].filter(Boolean);

    return (
      <MatchingLoaderScreen
        stage={searchStage}
        profileSummary={summaryParts.join(' · ')}
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#E9F3F4] text-[#1D1E20] flex flex-col">
      {/* Top Bar Bersih (tanpa bypass agar user melengkapi profil) */}
      <header className="w-full bg-white border-b border-[#D5E5E8] px-4 sm:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link href="/">
          <BrandLogo variant="dark" size="md" />
        </Link>
        <p className="text-[13px] font-medium text-[#516166] hidden sm:block">
          3 langkah singkat untuk rekomendasi personalmu
        </p>
      </header>

      {/* Main Fluid Body: 1 Card Utuh (Dot 1-2-3 + Auto-Input / Kosongkan Form + Form Wizard) */}
      <main className="flex-1 w-full px-4 py-5 sm:px-10 sm:py-8 lg:px-16 lg:py-10 flex flex-col justify-center">
        <section className="w-full bg-white border border-[#D5E5E8] rounded-[20px] sm:rounded-[24px] p-4 sm:p-8 lg:p-10 space-y-5 sm:space-y-7 animate-fade-slide-up">
          {/* Bar Atas di Dalam Card: Dot Bernomor 1-2-3 di kiri + Tombol Auto-Input / Kosongkan Form di kanan */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-5 pb-4 sm:pb-6 border-b border-[#C8DCE0]">
            {/* 3 Dot Bernomor 1, 2, 3 */}
            <nav aria-label="Langkah onboarding" className="flex flex-wrap items-center gap-2 sm:gap-3">
              {ONBOARDING_STEPS.map((item, idx) => {
                const isActive = step === item.num;
                const isCompleted = step > item.num;
                return (
                  <React.Fragment key={item.num}>
                    <button
                      type="button"
                      onClick={() => goToStep(item.num)}
                      aria-current={isActive ? 'step' : undefined}
                      className="inline-flex items-center gap-2.5 group"
                    >
                      <span
                        className={`w-8 h-8 rounded-full text-[13px] font-bold tabular-nums flex items-center justify-center transition-all duration-200 shrink-0 ${
                          isActive
                            ? 'bg-[#2A8E9E] text-white ring-4 ring-[#2A8E9E]/20'
                            : isCompleted
                            ? 'bg-[#180D39] text-white'
                            : 'bg-[#F3F9FA] text-[#516166] border border-[#B8D0D4] group-hover:border-[#2A8E9E] group-hover:text-[#2A8E9E]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`text-[13.5px] hidden sm:inline transition-colors ${
                          isActive
                            ? 'font-bold text-[#180D39]'
                            : isCompleted
                            ? 'font-semibold text-[#180D39]'
                            : 'font-medium text-[#708186] group-hover:text-[#1D1E20]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                    {idx < ONBOARDING_STEPS.length - 1 ? (
                      <span
                        className={`w-6 sm:w-10 h-[2px] transition-colors ${
                          step > item.num ? 'bg-[#180D39]' : 'bg-[#D5E5E8]'
                        }`}
                        aria-hidden="true"
                      />
                    ) : null}
                  </React.Fragment>
                );
              })}
            </nav>

            {/* Tombol Auto-Input <-> Kosongkan Form */}
            <AutoFillButton
              onFill={() => handleLoadPersona(SAMPLE_PERSONAS[0].id)}
              onClear={handleClearForm}
              isFilled={hasFormData}
              fillLabel="Isi Contoh Profil"
            />
          </div>

          {/* Kontainer Form dengan Animasi Bergeser tiap Langkah */}
          <div className="overflow-hidden">
            <div
              key={step}
              className={
                hasInteractedStep
                  ? slideDir === 'next'
                    ? 'animate-slide-in-right space-y-7'
                    : 'animate-slide-in-left space-y-7'
                  : 'space-y-7'
              }
            >
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E] mb-1">
                  Langkah {step} dari 3 ·{' '}
                  {step === 1
                    ? 'Akademik & Bahasa'
                    : step === 2
                    ? 'Finansial & Preferensi'
                    : 'Organisasi, Prestasi & Riset'}
                </p>
                <h1 className="text-[20px] sm:text-[24px] lg:text-[28px] font-normal tracking-[-0.025em] text-[#180D39] leading-snug">
                  {step === 1
                    ? 'Data kuliah dan bahasa Inggrismu.'
                    : step === 2
                    ? 'Kebutuhan finansial & cakupan beasiswa.'
                    : 'Pengalaman organisasi, prestasi, atau riset.'}
                </h1>
              </div>

              {step === 1 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                      Nama Lengkap <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      type="text"
                      value={draft.fullName}
                      onChange={(e) => {
                        setDraft({ ...draft, fullName: e.target.value });
                        clearFieldError('fullName');
                      }}
                      placeholder="Contoh: Raka Pratama"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full h-11 px-3.5 rounded-[10px] border bg-[#F3F9FA] text-[14.5px] focus:bg-white focus:outline-none ${
                        errors.fullName
                          ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                          : 'border-[#D5E5E8] focus:border-[#2A8E9E]'
                      }`}
                    />
                    {errors.fullName ? (
                      <p className="text-[12px] font-medium text-[#B91C1C]">{errors.fullName}</p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                      Universitas <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      type="text"
                      value={draft.university}
                      onChange={(e) => {
                        setDraft({ ...draft, university: e.target.value });
                        clearFieldError('university');
                      }}
                      placeholder="Contoh: Universitas Gadjah Mada"
                      aria-invalid={Boolean(errors.university)}
                      className={`w-full h-11 px-3.5 rounded-[10px] border bg-[#F3F9FA] text-[14.5px] focus:bg-white focus:outline-none ${
                        errors.university
                          ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                          : 'border-[#D5E5E8] focus:border-[#2A8E9E]'
                      }`}
                    />
                    {errors.university ? (
                      <p className="text-[12px] font-medium text-[#B91C1C]">{errors.university}</p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                      Rumpun Bidang Studi <span className="text-[#B91C1C]">*</span>
                    </label>
                    <select
                      value={draft.facultyCluster}
                      onChange={(e) => setDraft({ ...draft, facultyCluster: e.target.value as FacultyCluster })}
                      className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14.5px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                    >
                      <option value="STEM">STEM (Sains, Teknik, TI, Pertanian)</option>
                      <option value="Sosial-Humaniora">Sosial &amp; Humaniora</option>
                      <option value="Ekonomi-Bisnis">Ekonomi &amp; Bisnis</option>
                      <option value="Kesehatan">Kesehatan &amp; Kedokteran</option>
                      <option value="Pendidikan-Seni">Pendidikan &amp; Seni</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                      Program Studi / Jurusan <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      type="text"
                      value={draft.major}
                      onChange={(e) => {
                        setDraft({ ...draft, major: e.target.value });
                        clearFieldError('major');
                      }}
                      placeholder="Contoh: Teknik Informatika"
                      aria-invalid={Boolean(errors.major)}
                      className={`w-full h-11 px-3.5 rounded-[10px] border bg-[#F3F9FA] text-[14.5px] focus:bg-white focus:outline-none ${
                        errors.major
                          ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                          : 'border-[#D5E5E8] focus:border-[#2A8E9E]'
                      }`}
                    />
                    {errors.major ? (
                      <p className="text-[12px] font-medium text-[#B91C1C]">{errors.major}</p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                      Semester Aktif Saat Ini <span className="text-[#B91C1C]">*</span>
                    </label>
                    <select
                      value={draft.semester}
                      onChange={(e) => {
                        setDraft({ ...draft, semester: Number(e.target.value) });
                        clearFieldError('gpa');
                      }}
                      className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14.5px] tabular-nums focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                        <option key={sem} value={sem}>
                          Semester {sem}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                      IPK Terakhir (Skala 4.00){' '}
                      {draft.semester > 1 ? (
                        <span className="text-[#B91C1C]">*</span>
                      ) : (
                        <span className="font-normal text-[#708186]">(opsional sem. 1)</span>
                      )}
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="4"
                      value={draft.gpa ?? ''}
                      onChange={(e) => {
                        setDraft({ ...draft, gpa: e.target.value === '' ? null : Number(e.target.value) });
                        clearFieldError('gpa');
                      }}
                      placeholder="Contoh: 3.78"
                      aria-invalid={Boolean(errors.gpa)}
                      className={`w-full h-11 px-3.5 rounded-[10px] border bg-[#F3F9FA] text-[14.5px] tabular-nums focus:bg-white focus:outline-none ${
                        errors.gpa
                          ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                          : 'border-[#D5E5E8] focus:border-[#2A8E9E]'
                      }`}
                    />
                    {errors.gpa ? (
                      <p className="text-[12px] font-medium text-[#B91C1C]">{errors.gpa}</p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Jenis Tes Bahasa Inggris</label>
                    <select
                      value={draft.englishTestType}
                      onChange={(e) => {
                        const val = e.target.value as EnglishTestType;
                        setDraft({
                          ...draft,
                          englishTestType: val,
                          englishScore: val === 'NONE' ? null : draft.englishScore,
                        });
                        clearFieldError('englishScore');
                      }}
                      className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14.5px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                    >
                      <option value="NONE">Belum memiliki sertifikat</option>
                      <option value="IELTS">IELTS Academic (0–9)</option>
                      <option value="TOEFL_ITP">TOEFL ITP (310–677)</option>
                      <option value="TOEFL_IBT">TOEFL iBT (0–120)</option>
                      <option value="DUOLINGO">Duolingo English Test (10–160)</option>
                    </select>
                  </div>

                  {draft.englishTestType !== 'NONE' ? (
                    <div className="space-y-1.5">
                      <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                        Skor Bahasa Inggris <span className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        value={draft.englishScore ?? ''}
                        onChange={(e) => {
                          setDraft({
                            ...draft,
                            englishScore: e.target.value === '' ? null : Number(e.target.value),
                          });
                          clearFieldError('englishScore');
                        }}
                        placeholder="Contoh: 6.5 atau 550"
                        aria-invalid={Boolean(errors.englishScore)}
                        className={`w-full h-11 px-3.5 rounded-[10px] border bg-[#F3F9FA] text-[14.5px] tabular-nums focus:bg-white focus:outline-none ${
                          errors.englishScore
                            ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                            : 'border-[#D5E5E8] focus:border-[#2A8E9E]'
                        }`}
                      />
                      {errors.englishScore ? (
                        <p className="text-[12px] font-medium text-[#B91C1C]">{errors.englishScore}</p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[14px] font-bold text-[#1D1E20]">
                        Kebutuhan Dukungan Finansial <span className="text-[#B91C1C]">*</span>
                      </label>
                      <p className="text-[12.5px] text-[#516166] mt-0.5">Pilih salah satu:</p>
                    </div>
                    <div role="radiogroup" aria-label="Tingkat Kebutuhan Dukungan Finansial" className="space-y-2.5">
                      {[
                        {
                          val: 'TINGGI' as FinancialNeedLevel,
                          title: 'Prioritas Tinggi (Butuh Bantuan UKT / Biaya Hidup)',
                          desc: 'Prioritas beasiswa ekonomi (KSE, Bakti BCA, BSI).',
                        },
                        {
                          val: 'MENENGAH' as FinancialNeedLevel,
                          title: 'Menengah (Prestasi & Bantuan Pendidikan)',
                          desc: 'Seimbang antara dana prestasi dan pengembangan diri.',
                        },
                        {
                          val: 'RENDAH' as FinancialNeedLevel,
                          title: 'Fokus Prestasi & Pengembangan',
                          desc: 'Utamakan kepemimpinan, riset, dan pertukaran luar negeri.',
                        },
                      ].map((opt) => {
                        const selected = draft.financialNeedLevel === opt.val;
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => {
                              setDraft({ ...draft, financialNeedLevel: opt.val });
                              clearFieldError('financialNeedLevel');
                            }}
                            className={`group w-full text-left p-3.5 sm:p-4 rounded-[14px] border cursor-pointer transition-all flex items-start gap-3.5 ${
                              selected
                                ? 'bg-[#F3F9FA] border-[#2A8E9E] ring-2 ring-[#2A8E9E]/15'
                                : errors.financialNeedLevel
                                ? 'bg-white border-[#B91C1C]/60 hover:border-[#2A8E9E] hover:bg-[#FAFDFE]'
                                : 'bg-white border-[#C8DCE0] hover:border-[#2A8E9E] hover:bg-[#FAFDFE]'
                            }`}
                          >
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                selected
                                  ? 'border-[#2A8E9E] bg-[#2A8E9E]'
                                  : 'border-[#94B0B6] bg-white group-hover:border-[#2A8E9E]'
                              }`}
                              aria-hidden="true"
                            >
                              {selected ? <span className="w-2 h-2 rounded-full bg-white" /> : null}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-[14px] font-bold transition-colors ${
                                  selected ? 'text-[#180D39]' : 'text-[#1D1E20] group-hover:text-[#180D39]'
                                }`}
                              >
                                {opt.title}
                              </p>
                              <p className="text-[13px] text-[#516166] mt-0.5">{opt.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {errors.financialNeedLevel ? (
                      <p className="text-[12.5px] font-medium text-[#B91C1C]">
                        {errors.financialNeedLevel}
                      </p>
                    ) : null}

                    <label className="flex items-center gap-3 pt-2 cursor-pointer text-[14px] text-[#1D1E20]">
                      <input
                        type="checkbox"
                        checked={draft.hasKipKOrSktm}
                        onChange={(e) => setDraft({ ...draft, hasKipKOrSktm: e.target.checked })}
                        className="w-4 h-4 accent-[#2A8E9E]"
                      />
                      <span>Saya memiliki SKTM / dokumen dukungan ekonomi keluarga / KIP-K</span>
                    </label>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[14px] font-bold text-[#1D1E20]">
                        Preferensi Cakupan Beasiswa
                      </label>
                      <p className="text-[12.5px] text-[#516166] mt-0.5">Pilih salah satu:</p>
                    </div>
                    <div role="radiogroup" aria-label="Preferensi Cakupan Beasiswa" className="space-y-2.5">
                      {[
                        { val: 'SEMUA' as ScopePreference, title: 'Dalam Negeri & Luar Negeri (Semua)' },
                        { val: 'DALAM_NEGERI' as ScopePreference, title: 'Khusus Beasiswa S1 Dalam Negeri' },
                        { val: 'LUAR_NEGERI' as ScopePreference, title: 'Khusus Pertukaran / Mobilitas S1 Luar Negeri' },
                      ].map((opt) => {
                        const selected = draft.preferredScope === opt.val;
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setDraft({ ...draft, preferredScope: opt.val })}
                            className={`group w-full text-left p-3.5 sm:p-4 rounded-[14px] border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                              selected
                                ? 'bg-[#F3F9FA] border-[#2A8E9E] ring-2 ring-[#2A8E9E]/15'
                                : 'bg-white border-[#C8DCE0] hover:border-[#2A8E9E] hover:bg-[#FAFDFE]'
                            }`}
                          >
                            <span className="inline-flex items-center gap-3.5 min-w-0">
                              <span
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                                  selected
                                    ? 'border-[#2A8E9E] bg-[#2A8E9E]'
                                    : 'border-[#94B0B6] bg-white group-hover:border-[#2A8E9E]'
                                }`}
                                aria-hidden="true"
                              >
                                {selected ? <span className="w-2 h-2 rounded-full bg-white" /> : null}
                              </span>
                              <span
                                className={`text-[14px] font-semibold ${
                                  selected ? 'text-[#180D39] font-bold' : 'text-[#1D1E20]'
                                }`}
                              >
                                {opt.title}
                              </span>
                            </span>
                            {selected ? (
                              <CheckCircle2 className="w-4 h-4 text-[#2A8E9E] shrink-0" strokeWidth={2} />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="space-y-4">
                  <p className="text-[13px] text-[#516166]">
                    <strong className="text-[#180D39]">Opsional</strong> — isi yang kamu punya saja, atau langsung klik <strong>Lihat Rekomendasi Saya</strong>.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                          Peran Organisasi / Kepanitiaan Utama
                        </label>
                        <input
                          type="text"
                          value={orgRole}
                          onChange={(e) => {
                            setOrgRole(e.target.value);
                            clearFieldError('orgRole');
                            clearFieldError('step3Activity');
                          }}
                          placeholder="Contoh: Ketua Himpunan / Staf Riset"
                          className={`w-full h-11 px-3.5 rounded-[10px] border bg-[#F3F9FA] text-[14.5px] focus:bg-white focus:outline-none ${
                            errors.orgRole
                              ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                              : 'border-[#D5E5E8] focus:border-[#2A8E9E]'
                          }`}
                        />
                        {errors.orgRole ? (
                          <p className="text-[12px] font-medium text-[#B91C1C]">{errors.orgRole}</p>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Nama Organisasi</label>
                        <input
                          type="text"
                          value={orgName}
                          onChange={(e) => {
                            setOrgName(e.target.value);
                            clearFieldError('orgName');
                            clearFieldError('step3Activity');
                          }}
                          placeholder="Contoh: Himpunan Mahasiswa Teknik Informatika"
                          className={`w-full h-11 px-3.5 rounded-[10px] border bg-[#F3F9FA] text-[14.5px] focus:bg-white focus:outline-none ${
                            errors.orgName
                              ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                              : 'border-[#D5E5E8] focus:border-[#2A8E9E]'
                          }`}
                        />
                        {errors.orgName ? (
                          <p className="text-[12px] font-medium text-[#B91C1C]">{errors.orgName}</p>
                        ) : null}
                      </div>

                      <label className="flex items-center gap-3 cursor-pointer text-[14px] text-[#1D1E20]">
                        <input
                          type="checkbox"
                          checked={orgLeadership}
                          onChange={(e) => setOrgLeadership(e.target.checked)}
                          className="w-4 h-4 accent-[#2A8E9E]"
                        />
                        <span>Saya memegang peran kepemimpinan inti (Ketua / Wakil / Koordinator)</span>
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                        <div className="sm:col-span-2 space-y-1.5">
                          <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                            Prestasi / Kompetisi Terbaik
                          </label>
                          <input
                            type="text"
                            value={achTitle}
                            onChange={(e) => {
                              setAchTitle(e.target.value);
                              clearFieldError('step3Activity');
                            }}
                            placeholder="Contoh: Juara 2 GEMASTIK Data Mining"
                            className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14.5px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Tingkat</label>
                          <select
                            value={achLevel}
                            onChange={(e) => setAchLevel(e.target.value as 'Kampus' | 'Nasional' | 'Internasional')}
                            className="w-full h-11 px-3 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                          >
                            <option value="Kampus">Kampus</option>
                            <option value="Nasional">Nasional</option>
                            <option value="Internasional">Internasional</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="flex items-center gap-3 cursor-pointer text-[14px] font-semibold text-[#1D1E20]">
                        <input
                          type="checkbox"
                          checked={draft.hasResearchOrPublication}
                          onChange={(e) => setDraft({ ...draft, hasResearchOrPublication: e.target.checked })}
                          className="w-4 h-4 accent-[#2A8E9E]"
                        />
                        <span>Saya memiliki pengalaman riset, asisten lab, atau publikasi ilmiah</span>
                      </label>

                      <div className="space-y-1.5">
                        <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                          Ringkasan Riset / Proyek Akademik
                        </label>
                        <textarea
                          rows={3}
                          value={draft.researchSummary}
                          onChange={(e) => {
                            setDraft({ ...draft, researchSummary: e.target.value });
                            clearFieldError('step3Activity');
                          }}
                          placeholder="Contoh: Riset sistem deteksi dini kekeringan lahan berbasis machine learning..."
                          className="w-full p-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[13.5px] font-semibold text-[#1D1E20]">
                          Aktivitas Sosial / Volunteering
                        </label>
                        <textarea
                          rows={3}
                          value={draft.volunteeringSummary}
                          onChange={(e) => {
                            setDraft({ ...draft, volunteeringSummary: e.target.value });
                            clearFieldError('step3Activity');
                          }}
                          placeholder="Contoh: Relawan literasi desa atau pelatihan digital bagi UMKM sekitar kampus..."
                          className="w-full p-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Tombol Navigasi Langkah + Catatan Validasi Ringkas */}
          <div className="pt-5 sm:pt-6 border-t border-[#C8DCE0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="order-2 sm:order-1">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => goToStep((step - 1) as 1 | 2 | 3)}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 rounded-[10px] border border-[#B8D0D4] bg-white text-[14px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>
              ) : (
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[40px] sm:min-h-0 text-[14px] font-medium text-[#516166] hover:text-[#1D1E20]"
                >
                  &larr; Kembali
                </Link>
              )}
            </div>

            <div className="order-1 sm:order-2 flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto sm:ml-auto">
              {stepAlert ? (
                <span
                  role="alert"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#B91C1C]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>{stepAlert}</span>
                </span>
              ) : null}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => goToStep((step + 1) as 1 | 2 | 3)}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 rounded-[10px] bg-[#2A8E9E] text-white text-[14.5px] font-semibold hover:bg-[#227785] transition-colors"
                >
                  <span>Lanjut ke Langkah {step + 1}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 rounded-[10px] bg-[#2A8E9E] text-white text-[14.5px] font-semibold hover:bg-[#227785] transition-colors"
                >
                  <span>Lihat Rekomendasi Saya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
