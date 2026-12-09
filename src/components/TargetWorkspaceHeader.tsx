'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Lock,
  Send,
  Trash2,
} from 'lucide-react';
import { Scholarship } from '@/types/beasiswaku';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { ConfirmRemoveTargetModal } from '@/components/ConfirmRemoveTargetModal';
import { navigateWorkspace } from '@/components/WorkspaceRouter';
import { formatIndonesianDate, formatRemainingDaysText } from '@/lib/dateUtils';

export type TargetTabKey = 'checklist' | 'cv' | 'motlet' | 'wawancara' | 'siap-daftar';

interface TargetWorkspaceHeaderProps {
  scholarship: Scholarship;
  activeTab: TargetTabKey;
}

export function TargetWorkspaceHeader({ scholarship, activeTab }: TargetWorkspaceHeaderProps) {
  const { getTargetProgress, removeTarget, showToast } = useBeasiswaku();
  const [confirmRemoveOpen, setConfirmRemoveOpen] = useState(false);
  const progress = getTargetProgress(scholarship.id);
  const remaining = formatRemainingDaysText(scholarship.deadline);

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
      href: `/target/${scholarship.slug}/checklist`,
      done: progress.checklistDone,
      locked: false,
      meta: progress.checklistDone ? '✓' : `${progress.checklistCount}/${progress.checklistTotal}`,
    },
    {
      num: 2,
      key: 'cv' as const,
      label: 'CV ATS',
      href: `/target/${scholarship.slug}/cv-review`,
      done: progress.cvDone,
      locked: false,
      meta: progress.cvDone ? '✓' : '≥80%',
    },
    {
      num: 3,
      key: 'motlet' as const,
      label: 'Motlet',
      href: `/target/${scholarship.slug}/motivation-letter`,
      done: progress.motletDone,
      locked: false,
      meta: progress.motletDone ? '✓' : '≥80%',
    },
    {
      num: 4,
      key: 'wawancara' as const,
      label: 'Wawancara',
      href: `/target/${scholarship.slug}/wawancara`,
      done: progress.interviewDone,
      locked: !interviewUnlocked,
      meta: progress.interviewDone ? '✓' : interviewUnlocked ? '5 soal' : '',
    },
    {
      num: 5,
      key: 'siap-daftar' as const,
      label: progress.isSubmitted ? 'Sudah Daftar' : 'Siap Daftar',
      href: `/target/${scholarship.slug}/siap-daftar`,
      done: progress.isSubmitted,
      locked: !progress.isReadyToApply,
      meta: progress.isSubmitted ? '' : progress.isReadyToApply ? 'Buka' : '',
    },
  ];

  const currentIdx = steps.findIndex((s) => s.key === activeTab);
  const sequentialNext =
    currentIdx >= 0 && currentIdx < steps.length - 1 ? steps[currentIdx + 1] : null;
  const nextStep =
    progress.isReadyToApply && activeTab !== 'siap-daftar'
      ? steps[steps.length - 1]
      : sequentialNext;
  const isReadyCta = Boolean(nextStep && nextStep.key === 'siap-daftar' && !nextStep.locked);

  const handleLockedClick = (stepKey: TargetTabKey) => {
    if (stepKey === 'wawancara') {
      showToast(
        'Selesaikan Checklist, CV ATS (≥ 80%), dan Motivation Letter (≥ 80%) dulu untuk membuka Wawancara.',
        'info'
      );
      return;
    }
    showToast('Selesaikan 4 tahap persiapan sampai 100% dulu untuk membuka Siap Daftar.', 'info');
  };

  return (
    <div>
      {/* Card Atas Ringkas (2 baris tipis: Identitas + Stepper 5 Tahap) */}
      <section className="bg-white border border-[#C8DCE0] rounded-[16px] px-3.5 py-3 sm:px-5 sm:py-3.5 space-y-2.5">
        {/* Baris 1: Nama Beasiswa + Deadline Inline + Kesiapan + Hapus */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
            <h1 className="text-[17px] sm:text-[20px] font-bold tracking-[-0.02em] text-[#180D39] leading-snug sm:truncate">
              {scholarship.name}
            </h1>
            <Link
              href={`/beasiswa/${scholarship.slug}`}
              className="inline-flex items-center gap-0.5 text-[12.5px] font-semibold text-[#2A8E9E] hover:underline shrink-0"
            >
              <span>Detail</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
            <span className="hidden md:inline text-[#C8DCE0]" aria-hidden="true">|</span>
            <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[#516166] tabular-nums">
              <Calendar className="w-3.5 h-3.5 text-[#708186] shrink-0" strokeWidth={1.85} />
              <span>{formatIndonesianDate(scholarship.deadline)}</span>
              <span className={remaining.isUrgent ? 'font-semibold text-[#B91C1C]' : 'text-[#708186]'}>
                ({remaining.text})
              </span>
            </span>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-2.5 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E9F3F4] shrink-0">
            <div className="inline-flex items-center gap-1.5 text-[12.5px] tabular-nums sm:pr-1">
              <span className="text-[#708186] font-medium">Progres</span>
              <span
                className={`font-bold ${
                  progress.isReadyToApply ? 'text-[#15803D]' : 'text-[#2A8E9E]'
                }`}
              >
                {progress.isSubmitted ? 'Sudah Daftar' : `${progress.totalPercent}%`}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {nextStep ? (
                nextStep.locked ? (
                  <button
                    type="button"
                    onClick={() => handleLockedClick(nextStep.key)}
                    className="inline-flex items-center gap-1.5 h-8 px-3 sm:px-3.5 rounded-[9px] border border-[#D5E5E8] bg-[#F3F9FA] text-[12.5px] font-semibold text-[#708186] hover:border-[#2A8E9E]/50 transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5" strokeWidth={2} />
                    <span>Lanjut: {nextStep.label}</span>
                  </button>
                ) : isReadyCta ? (
                  <Link
                    href={nextStep.href}
                    className="inline-flex items-center gap-1.5 h-8 px-3.5 sm:px-4 rounded-[9px] bg-[#15803D] text-white text-[12.5px] font-bold hover:bg-[#166534] ring-2 ring-[#15803D]/25 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                    <span>{progress.isSubmitted ? 'Lihat Sudah Daftar' : 'Lanjut ke Siap Daftar'}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                  </Link>
                ) : (
                  <Link
                    href={nextStep.href}
                    className="inline-flex items-center gap-1.5 h-8 px-3 sm:px-3.5 rounded-[9px] bg-[#2A8E9E] text-white text-[12.5px] font-semibold hover:bg-[#227785] transition-colors"
                  >
                    <span>Lanjut: {nextStep.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                  </Link>
                )
              ) : null}

              <button
                type="button"
                onClick={() => setConfirmRemoveOpen(true)}
                aria-label="Hapus dari Target Saya"
                title="Hapus dari Target Saya"
                className="inline-flex items-center justify-center h-8 w-8 rounded-[9px] border border-[#D5E5E8] bg-white text-[#516166] hover:border-[#B91C1C] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Baris 2: Stepper 5 Tahap Tipis (2x2 + baris penuh ke-5 di mobile; 1 baris di desktop) */}
        <nav
          aria-label="Tahap persiapan beasiswa"
          className="pt-2.5 border-t border-[#E9F3F4] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5 sm:gap-2"
        >
          {steps.map((step) => {
            const isActive = activeTab === step.key;
            const isStep5Unlocked = step.key === 'siap-daftar' && !step.locked;
            const colSpanCls = step.key === 'siap-daftar' ? 'col-span-2 sm:col-span-1' : '';

            if (step.locked) {
              return (
                <button
                  key={step.key}
                  type="button"
                  onClick={() => handleLockedClick(step.key)}
                  className={`${colSpanCls} flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[10px] border border-dashed border-[#D5E5E8] bg-[#FAFDFE] text-left opacity-75 hover:opacity-100 hover:border-[#2A8E9E]/50 transition-all`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Lock className="w-3.5 h-3.5 text-[#708186] shrink-0" strokeWidth={2} />
                    <span className="text-[12.5px] font-medium text-[#708186] truncate">
                      {step.label}
                    </span>
                  </span>
                </button>
              );
            }

            return (
              <Link
                key={step.key}
                href={step.href}
                aria-current={isActive ? 'step' : undefined}
                className={`${colSpanCls} flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[10px] border transition-all ${
                  isActive
                    ? isStep5Unlocked
                      ? 'bg-[#F3FAF6] border-[#15803D]'
                      : 'bg-[#F3F9FA] border-[#2A8E9E]'
                    : isStep5Unlocked && !step.done
                    ? 'bg-[#F3FAF6] border-[#15803D] hover:bg-[#E7F6EC]'
                    : step.done
                    ? 'bg-white border-[#D5E5E8] hover:border-[#15803D]'
                    : 'bg-white border-[#E9F3F4] hover:border-[#B8D0D4]'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0 ${
                      step.done
                        ? 'bg-[#15803D] text-white'
                        : isStep5Unlocked
                        ? 'bg-[#15803D] text-white'
                        : isActive
                        ? 'bg-[#2A8E9E] text-white'
                        : 'bg-[#F3F9FA] text-[#516166] border border-[#C8DCE0]'
                    }`}
                  >
                    {step.done ? (
                      <Check className="w-3 h-3" strokeWidth={2.6} />
                    ) : isStep5Unlocked ? (
                      <Send className="w-2.5 h-2.5" strokeWidth={2.2} />
                    ) : (
                      step.num
                    )}
                  </span>
                  <span
                    className={`text-[12.5px] truncate ${
                      isActive
                        ? 'font-bold text-[#180D39]'
                        : step.done || isStep5Unlocked
                        ? 'font-semibold text-[#15803D]'
                        : 'font-medium text-[#516166]'
                    }`}
                  >
                    {step.label}
                  </span>
                </span>
                {step.meta && !step.done && !(isStep5Unlocked && isActive) ? (
                  isStep5Unlocked ? (
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#15803D] shrink-0">
                      <span>{step.meta}</span>
                      <ArrowRight className="w-3 h-3" strokeWidth={2.4} />
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-[#708186] tabular-nums shrink-0">
                      {step.meta}
                    </span>
                  )
                ) : null}
              </Link>
            );
          })}
        </nav>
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
