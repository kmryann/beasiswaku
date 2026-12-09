'use client';

import React from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  HelpCircle,
  Target,
  XCircle,
} from 'lucide-react';
import { MatchEvaluation, Scholarship } from '@/types/beasiswaku';
import { MatchScoreRing } from '@/components/MatchScoreRing';
import { DeadlineDisplay } from '@/components/DeadlineDisplay';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { navigateWorkspace } from '@/components/WorkspaceRouter';

interface RecommendationCardProps {
  scholarship: Scholarship;
  evaluation: MatchEvaluation;
}

export const RecommendationCard = React.memo(function RecommendationCard({
  scholarship,
  evaluation,
}: RecommendationCardProps) {
  const { targets, addTarget } = useBeasiswaku();
  const isTarget = Boolean(targets[scholarship.id]);

  // Ambil ringkas maksimal 2 poin: 1 kekuatan utama + 1 hal yang perlu diperhatikan (jika ada)
  const metItems = evaluation.criteria.filter((c) => c.status === 'MET');
  const gapItems = evaluation.criteria.filter((c) => c.status !== 'MET');
  const compactCriteria =
    gapItems.length > 0
      ? [...metItems.slice(0, 1), ...gapItems.slice(0, 1)]
      : metItems.slice(0, 2);

  const handleSetTarget = () => {
    if (isTarget) {
      navigateWorkspace(`/target/${scholarship.slug}/checklist`);
      return;
    }
    const res = addTarget(scholarship.id);
    if (res.ok) {
      navigateWorkspace(`/target/${scholarship.slug}/checklist`);
    }
  };

  return (
    <article className="bg-white border border-[#D5E5E8] rounded-[20px] overflow-hidden flex flex-col transition-colors duration-150 hover:border-[#2A8E9E]">
      {/* Banner SVG 20:9 */}
      <div className="relative aspect-[20/9] w-full bg-[#180D39] overflow-hidden">
        <img
          src={scholarship.image}
          alt={scholarship.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Konten Ringkas & Jelas */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col gap-4">
        {/* Judul + Match Score Percentage Circle */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-[#516166] truncate">
              {scholarship.scope === 'DALAM_NEGERI' ? 'Dalam Negeri' : 'Luar Negeri'} ·{' '}
              {scholarship.provider}
            </p>
            <Link href={`/beasiswa/${scholarship.slug}`} className="group">
              <h3 className="text-[17px] sm:text-[18.5px] font-bold text-[#180D39] leading-snug tracking-[-0.015em] group-hover:text-[#2A8E9E] transition-colors mt-0.5">
                {scholarship.name}
              </h3>
            </Link>
          </div>

          <div className="shrink-0">
            <MatchScoreRing score={evaluation.score} size="md" />
          </div>
        </div>

        {/* Ringkasan Singkat Alasan Cocok (maks. 2 baris rapi tanpa terpotong di padding) */}
        <div className="bg-[#F3F9FA] border-l-[3px] border-[#2A8E9E] rounded-r-[10px] px-3.5 py-2.5">
          <p className="text-[13.5px] text-[#1D1E20] leading-relaxed line-clamp-2">
            {evaluation.reasoning}
          </p>
        </div>

        {/* 2 Poin Kunci (Cocok & Kekurangan) secara padat 1 baris per poin */}
        <ul className="space-y-1.5">
          {compactCriteria.map((c) => {
            const Icon =
              c.status === 'MET'
                ? CheckCircle2
                : c.status === 'PARTIAL'
                ? AlertTriangle
                : c.status === 'UNMET'
                ? XCircle
                : HelpCircle;
            const colorClass =
              c.status === 'MET'
                ? 'text-[#15803D]'
                : c.status === 'PARTIAL'
                ? 'text-[#B45309]'
                : c.status === 'UNMET'
                ? 'text-[#B91C1C]'
                : 'text-[#516166]';
            const statusText =
              c.status === 'MET'
                ? 'Terpenuhi'
                : c.status === 'PARTIAL'
                ? 'Perlu dilengkapi'
                : c.status === 'UNMET'
                ? 'Belum terpenuhi'
                : 'Belum diisi';

            return (
              <li
                key={c.id}
                className="flex items-center justify-between gap-2 text-[13px] leading-snug"
              >
                <span className="inline-flex items-center gap-2 min-w-0 text-[#1D1E20]">
                  <Icon className={`w-4 h-4 shrink-0 ${colorClass}`} strokeWidth={2} />
                  <span className="truncate font-medium">{c.label}</span>
                </span>
                <span className={`text-[12px] font-bold shrink-0 ${colorClass}`}>{statusText}</span>
              </li>
            );
          })}
        </ul>

        {/* Footer: Deadline 2 Baris + Aksi */}
        <div className="mt-auto pt-4 border-t border-[#E9F3F4] flex flex-wrap items-center justify-between gap-3">
          <DeadlineDisplay deadline={scholarship.deadline} />

          <div className="w-full sm:w-auto grid grid-cols-[auto_1fr] sm:flex items-center gap-2">
            <Link
              href={`/beasiswa/${scholarship.slug}`}
              className="inline-flex items-center justify-center h-10 px-3.5 rounded-[10px] border border-[#B8D0D4] bg-white text-[13px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E] hover:text-[#2A8E9E] transition-colors"
            >
              Detail
            </Link>
            <button
              type="button"
              onClick={handleSetTarget}
              className={`inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-[10px] text-[13px] font-semibold transition-colors ${
                isTarget
                  ? 'bg-[#180D39] text-white hover:bg-[#29175E]'
                  : 'bg-[#2A8E9E] text-white hover:bg-[#227785]'
              }`}
            >
              {isTarget ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2} />
                  <span>Workspace</span>
                </>
              ) : (
                <>
                  <Target className="w-4 h-4" strokeWidth={2} />
                  <span>Jadikan Target</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
});
