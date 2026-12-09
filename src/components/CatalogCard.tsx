'use client';

import React from 'react';
import Link from 'next/link';
import { Award, ChevronRight } from 'lucide-react';
import { MatchEvaluation, Scholarship } from '@/types/beasiswaku';
import { MatchScoreRing } from '@/components/MatchScoreRing';
import { DeadlineDisplay } from '@/components/DeadlineDisplay';
import { useBeasiswaku } from '@/context/BeasiswakuContext';

interface CatalogCardProps {
  scholarship: Scholarship;
  evaluation: MatchEvaluation;
}

export const CatalogCard = React.memo(function CatalogCard({
  scholarship,
  evaluation,
}: CatalogCardProps) {
  const { targets } = useBeasiswaku();
  const isTarget = Boolean(targets[scholarship.id]);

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

      {/* Konten Ringkas (3 Kolom Katalog) */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[12px] text-[#516166] mb-1.5">
          <span>
            {scholarship.scope === 'DALAM_NEGERI' ? 'Dalam Negeri' : 'Luar Negeri'}
            <span className="mx-1.5 text-[#B8D0D4]">|</span>
            {scholarship.programType}
          </span>
          {isTarget ? (
            <span className="font-semibold text-[#2A8E9E] shrink-0">Target Aktif</span>
          ) : null}
        </div>

        <Link href={`/beasiswa/${scholarship.slug}`} className="group">
          <h3 className="text-[17px] font-bold text-[#1D1E20] leading-snug tracking-[-0.015em] group-hover:text-[#2A8E9E] transition-colors">
            {scholarship.name}
          </h3>
        </Link>
        <p className="text-[13px] text-[#516166] mt-0.5">{scholarship.provider}</p>

        <div className="flex items-start gap-2 mt-3.5 mb-4 text-[13px] text-[#1D1E20] leading-snug">
          <Award className="w-4 h-4 text-[#2A8E9E] shrink-0 mt-0.5" strokeWidth={1.75} />
          <p className="line-clamp-2">{scholarship.benefitShort}</p>
        </div>

        {/* Footer: Kiri Deadline 2 Baris, Kanan Percentage Circle + Lihat Detail */}
        <div className="mt-auto pt-4 border-t border-[#E9F3F4] flex items-end justify-between gap-3">
          <DeadlineDisplay deadline={scholarship.deadline} />
          <div className="flex items-center gap-3 shrink-0">
            <MatchScoreRing score={evaluation.score} size="sm" />
            <Link
              href={`/beasiswa/${scholarship.slug}`}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#2A8E9E] hover:text-[#227785]"
            >
              <span>Detail</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
});
