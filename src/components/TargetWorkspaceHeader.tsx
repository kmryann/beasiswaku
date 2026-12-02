'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Lock,
  Send,
  Trash2,
} from 'lucide-react';
import { Scholarship } from '@/types/beasiswaku';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { DeadlineDisplay } from '@/components/DeadlineDisplay';
import { ConfirmRemoveTargetModal } from '@/components/ConfirmRemoveTargetModal';
import { navigateWorkspace } from '@/components/WorkspaceRouter';

export type TargetTabKey = 'checklist' | 'cv' | 'motlet' | 'wawancara' | 'siap-daftar';

interface TargetWorkspaceHeaderProps {
  scholarship: Scholarship;
  activeTab: TargetTabKey;
  hideReadyBanner?: boolean;
}

export function TargetWorkspaceHeader({
  scholarship,
  activeTab,
  hideReadyBanner = false,
}: TargetWorkspaceHeaderProps) {
  const { getTargetProgress, removeTarget, showToast } = useBeasiswaku();
  const [confirmRemoveOpen, setConfirmRemoveOpen] = useState(false);
  const progress = getTargetProgress(scholarship.id);

  const handleConfirmRemove = () => {
    setConfirmRemoveOpen(false);
    removeTarget(scholarship.id);
    navigateWorkspace('/dashboard');
  };

  const interviewUnlocked = progress.checklistDone && progress.cvDone && progress.motletDone;

  const steps = [
    {
      num: 1,
      key: 'checklist' as const,
      label: 'Checklist',
      shortLabel: 'Checklist',
      href: `/target/${scholarship.slug}/checklist`,
      done: progress.checklistDone,
      locked: false,
      subLabel: progress.checklistDone ? 'Selesai' : `${progress.checklistCount}/${progress.checklistTotal}`,
    },
    {
      num: 2,
      key: 'cv' as const,
      label: 'CV ATS',
      shortLabel: 'CV ATS',
      href: `/target/${scholarship.slug}/cv-review`,
      done: progress.cvDone,
      locked: false,
      subLabel: progress.cvDone ? 'Selesai' : 'Target ≥ 80%',
    },
    {
      num: 3,
      key: 'motlet' as const,
      label: 'Motivation Letter',
      shortLabel: 'Motlet',
      href: `/target/${scholarship.slug}/motivation-letter`,
      done: progress.motletDone,
      locked: false,
      subLabel: progress.motletDone ? 'Selesai' : 'Target ≥ 80%',
    },
    {
      num: 4,
      key: 'wawancara' as const,
      label: 'Wawancara',
      shortLabel: 'Wawancara',
      href: `/target/${scholarship.slug}/wawancara`,
      done: progress.interviewDone,
      locked: !interviewUnlocked,
      subLabel: progress.interviewDone ? 'Selesai' : interviewUnlocked ? '5 soal' : 'Terkunci',
    },
    {
      num: 5,
      key: 'siap-daftar' as const,
      label: progress.isSubmitted ? 'Sudah Daftar' : 'Siap Daftar',
      shortLabel: 'Siap Daftar',
      href: `/target/${scholarship.slug}/siap-daftar`,
      done: progress.isSubmitted,
      locked: !progress.isReadyToApply,
      subLabel: progress.isSubmitted
        ? 'Tercatat'
        : progress.isReadyToApply
        ? 'Terbuka'
        : 'Terkunci',
    },
  ];

  const currentIdx = steps.findIndex((s) => s.key === activeTab);
  const prevStep = currentIdx > 0 ? steps[currentIdx - 1] : null;
  const nextStep = currentIdx < steps.length - 1 ? steps[currentIdx + 1] : null;

  const handleLockedClick = (stepKey: TargetTabKey) => {
    if (stepKey === 'wawancara') {
      showToast(
        'Tuntaskan Checklist, CV ATS (≥ 80%), dan Motivation Letter (≥ 80%) dulu untuk membuka Wawancara.',
        'info'
      );
      return;
    }
    showToast('Selesaikan 4 tahap persiapan sampai 100% dulu untuk membuka Siap Daftar.', 'info');
  };

  return (
    <div className="space-y-4">
      {/* Banner ajakan halus ke Tahap 5 saat 100% tercapai & user masih di tahap 1–4 */}
      {progress.isReadyToApply && activeTab !== 'siap-daftar' && !hideReadyBanner ? (
        <div className="bg-[#2A8E9E] text-white rounded-[18px] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-[10px] bg-white/15 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-[#5EEAD4]" strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#E9F3F4]">
                {progress.isSubmitted ? 'Pendaftaran Tercatat' : '100% Siap Mendaftar'}
              </p>
              <p className="text-[14.5px] font-medium truncate">
                {progress.isSubmitted
                  ? `${scholarship.name} sudah kamu tandai sebagai Sudah Mendaftar.`
                  : `Tahap 5 (Siap Daftar) untuk ${scholarship.name} sudah terbuka!`}
              </p>
            </div>
          </div>
          <Link
            href={`/target/${scholarship.slug}/siap-daftar`}
            className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-[10px] bg-white text-[#180D39] text-[13px] font-bold hover:bg-[#E9F3F4] transition-colors shrink-0"
          >
            <Send className="w-3.5 h-3.5 text-[#2A8E9E]" strokeWidth={2.2} />
            <span>{progress.isSubmitted ? 'Lihat Ringkasan Daftar' : 'Buka Tahap Siap Daftar'}</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
          </Link>
        </div>
      ) : null}

      {/* Card Atas: Identitas + Navigasi Prev/Next + Stepper 1 -> 2 -> 3 -> 4 -> 5 */}
      <section className="bg-white border border-[#C8DCE0] rounded-[20px] p-5 sm:p-6 space-y-4">
        {/* Baris 1: Identitas Beasiswa + Deadline + Kesiapan + Hapus Target */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
            <h1 className="text-[22px] lg:text-[25px] font-bold tracking-[-0.02em] text-[#180D39] leading-tight">
              {scholarship.name}
            </h1>
            <Link
              href={`/beasiswa/${scholarship.slug}`}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#2A8E9E] hover:underline shrink-0"
            >
              <span>Detail</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5 shrink-0">
            <DeadlineDisplay deadline={scholarship.deadline} />
            <div className="h-8 w-px bg-[#D5E5E8] hidden sm:block" aria-hidden="true" />
            <div className="text-left sm:text-right">
              <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#708186]">
                {progress.isSubmitted ? 'Status' : 'Kesiapan'}
              </p>
              <p
                className={`text-[17px] font-bold tabular-nums leading-tight ${
                  progress.isReadyToApply ? 'text-[#15803D]' : 'text-[#180D39]'
                }`}
              >
                {progress.isSubmitted ? 'Sudah Daftar' : `${progress.totalPercent}%`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmRemoveOpen(true)}
              aria-label="Hapus dari Target Saya"
              title="Hapus dari Target Saya"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[10px] border border-[#D5E5E8] bg-white text-[12.5px] font-semibold text-[#516166] hover:border-[#B91C1C] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Hapus Target</span>
            </button>
          </div>
        </div>

        {/* Baris 2: Stepper 5 Tahap Persiapan (1 -> 2 -> 3 -> 4 -> 5 Siap Daftar) */}
        <nav
          aria-label="Tahap persiapan beasiswa"
          className="pt-4 border-t border-[#D5E5E8] grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2.5"
        >
          {steps.map((step) => {
            const isActive = activeTab === step.key;
            const isStep5Unlocked = step.key === 'siap-daftar' && !step.locked;

            if (step.locked) {
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => handleLockedClick(step.key)}
                  title={
                    step.key === 'wawancara'
                      ? 'Selesaikan Checklist, CV ATS, dan Motivation Letter dulu'
                      : 'Selesaikan 4 tahap persiapan dulu untuk membuka Siap Daftar'
                  }
                  className="group relative flex items-center gap-2.5 px-3 py-2.5 rounded-[12px] border border-dashed border-[#C8DCE0] bg-[#FAFDFE] text-left opacity-80 hover:opacity-100 hover:border-[#2A8E9E]/60 transition-all"
                >
                  <span className="w-7 h-7 rounded-full bg-[#E9F3F4] text-[#708186] flex items-center justify-center shrink-0">
                    <Lock className="w-3.5 h-3.5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] font-semibold text-[#708186] truncate leading-snug">
                      {step.label}
                    </p>
                    <p className="text-[10.5px] text-[#708186] truncate">
                      {step.subLabel}
                    </p>
                  </div>
                </button>
              );
            }

            return (
              <Link
                key={step.key}
                href={step.href}
                aria-current={isActive ? 'step' : undefined}
                className={`group relative flex items-center gap-2.5 px-3 py-2.5 rounded-[12px] border transition-all ${
                  isActive
                    ? isStep5Unlocked
                      ? 'bg-[#F3FAF6] border-[#15803D]'
                      : 'bg-[#F3F9FA] border-[#2A8E9E]'
                    : isStep5Unlocked && !step.done
                    ? 'bg-[#F3FAF6]/70 border-[#15803D]/50 hover:border-[#15803D]'
                    : step.done
                    ? 'bg-white border-[#D5E5E8] hover:border-[#15803D]'
                    : 'bg-white border-[#E9F3F4] hover:border-[#B8D0D4]'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full text-[12px] font-bold tabular-nums flex items-center justify-center shrink-0 transition-colors ${
                    step.done
                      ? 'bg-[#15803D] text-white'
                      : isStep5Unlocked
                      ? 'bg-[#15803D] text-white ring-4 ring-[#15803D]/20'
                      : isActive
                      ? 'bg-[#2A8E9E] text-white ring-4 ring-[#2A8E9E]/20'
                      : 'bg-[#F3F9FA] text-[#516166] border border-[#C8DCE0] group-hover:border-[#2A8E9E]'
                  }`}
                >
                  {step.done ? (
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  ) : isStep5Unlocked ? (
                    <Send className="w-3.5 h-3.5" strokeWidth={2.2} />
                  ) : (
                    step.num
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[12.5px] truncate leading-snug ${
                      isActive
                        ? 'font-bold text-[#180D39]'
                        : step.done || isStep5Unlocked
                        ? 'font-semibold text-[#15803D]'
                        : 'font-medium text-[#516166] group-hover:text-[#1D1E20]'
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-[10.5px] text-[#708186] tabular-nums truncate">
                    {step.subLabel}
                  </p>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Baris 3: Navigasi Sebelumnya / Lanjut langsung di header atas */}
        <div className="pt-3 border-t border-[#E9F3F4] flex flex-wrap items-center justify-between gap-3">
          <div>
            {prevStep ? (
              <Link
                href={prevStep.href}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[10px] border border-[#C8DCE0] bg-white text-[13px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E] hover:text-[#2A8E9E] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
                <span>{prevStep.shortLabel}</span>
              </Link>
            ) : (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 h-9 px-2 text-[13px] font-medium text-[#516166] hover:text-[#180D39] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Dashboard</span>
              </Link>
            )}
          </div>

          <p className="hidden md:block text-[12.5px] text-[#516166] tabular-nums">
            Tahap <strong className="text-[#180D39]">{currentIdx + 1}/5</strong>
          </p>

          <div>
            {nextStep ? (
              nextStep.locked ? (
                <button
                  type="button"
                  onClick={() => handleLockedClick(nextStep.key)}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[13px] font-semibold text-[#708186] hover:border-[#2A8E9E]/50 transition-colors"
                >
                  <Lock className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>{nextStep.shortLabel}</span>
                </button>
              ) : (
                <Link
                  href={nextStep.href}
                  className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-[10px] text-[13px] font-semibold transition-colors ${
                    nextStep.key === 'siap-daftar'
                      ? 'bg-[#15803D] text-white hover:bg-[#166534]'
                      : 'bg-[#2A8E9E] text-white hover:bg-[#227785]'
                  }`}
                >
                  <span>Lanjut: {nextStep.shortLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </Link>
              )
            ) : (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[10px] bg-[#180D39] text-white text-[13px] font-semibold hover:bg-[#29175E] transition-colors"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </Link>
            )}
          </div>
        </div>
      </section>

      <ConfirmRemoveTargetModal
        open={confirmRemoveOpen}
        scholarshipName={scholarship.name}
        onCancel={() => setConfirmRemoveOpen(false)}
        onConfirm={handleConfirmRemove}
      />
    </div>
  );
}
