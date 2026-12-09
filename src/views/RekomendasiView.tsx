'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpDown, Check, SlidersHorizontal } from 'lucide-react';
import { RecommendationCard } from '@/components/RecommendationCard';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { SCHOLARSHIPS } from '@/data/scholarships';
import { getDaysRemaining } from '@/lib/dateUtils';

const MATCH_THRESHOLD = 70;

export default function RekomendasiPage() {
  const { profile, evaluations } = useBeasiswaku();
  const [scopeFilter, setScopeFilter] = useState<'ALL' | 'DALAM_NEGERI' | 'LUAR_NEGERI'>('ALL');
  const [sortBy, setSortBy] = useState<'SCORE' | 'DEADLINE'>('SCORE');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const filterRef = useRef<HTMLDivElement | null>(null);
  const sortRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setShowFilterMenu(false);
      }
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setShowSortMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { matchedList, excludedCount, isFallback } = useMemo(() => {
    const scoped = SCHOLARSHIPS.filter((s) =>
      scopeFilter === 'ALL' ? true : s.scope === scopeFilter
    ).map((s) => ({
      scholarship: s,
      evaluation: evaluations[s.id],
      daysLeft: getDaysRemaining(s.deadline),
    }));

    const qualifying = scoped.filter((item) => item.evaluation.score >= MATCH_THRESHOLD);
    const useFallback = qualifying.length === 0;
    const base = useFallback
      ? [...scoped].sort((a, b) => b.evaluation.score - a.evaluation.score).slice(0, 4)
      : qualifying;

    const sorted = [...base].sort((a, b) => {
      if (sortBy === 'DEADLINE') return a.daysLeft - b.daysLeft;
      return b.evaluation.score - a.evaluation.score;
    });

    return {
      matchedList: sorted,
      excludedCount: Math.max(0, scoped.length - sorted.length),
      isFallback: useFallback,
    };
  }, [evaluations, scopeFilter, sortBy]);

  const activeFilterCount = scopeFilter !== 'ALL' ? 1 : 0;

  return (
    <div className="space-y-6">
      {/* Header + Popover Filter & Urutkan (tanpa memunculkan card tambahan) */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
            Rekomendasi Untukmu
          </p>
          <h1 className="text-[22px] sm:text-[26px] lg:text-[32px] font-normal tracking-[-0.025em] text-[#180D39] leading-tight">
            Beasiswa yang paling cocok buat profil S1 milikmu.
          </h1>
          <p className="text-[13.5px] text-[#516166] tabular-nums">
            Ada <strong className="text-[#180D39]">{matchedList.length} beasiswa cocok</strong>{' '}
            untuk <strong className="text-[#1D1E20]">{profile.fullName || 'Mahasiswa S1'}</strong>
            {' · '}
            {profile.major || profile.facultyCluster}
            {' · '}Semester {profile.semester}
            {profile.gpa ? ` · IPK ${profile.gpa.toFixed(2)}` : ''}
            {profile.preferredScope === 'DALAM_NEGERI'
              ? ' · Dalam Negeri'
              : profile.preferredScope === 'LUAR_NEGERI'
              ? ' · Luar Negeri'
              : ''}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 w-full sm:w-auto shrink-0">
          {/* Tombol Filter Popover (seperti Urutkan, tidak memunculkan card) */}
          <div className="relative" ref={filterRef}>
            <button
              type="button"
              onClick={() => {
                setShowFilterMenu((v) => !v);
                setShowSortMenu(false);
              }}
              aria-expanded={showFilterMenu}
              className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-4 rounded-[10px] border text-[13.5px] font-semibold transition-colors ${
                showFilterMenu || activeFilterCount > 0
                  ? 'bg-[#180D39] border-[#180D39] text-white'
                  : 'bg-white border-[#D5E5E8] text-[#1D1E20] hover:border-[#2A8E9E]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={2} />
              <span className="tabular-nums">
                {activeFilterCount > 0 ? `Filter (${activeFilterCount})` : 'Filter'}
              </span>
            </button>

            {showFilterMenu ? (
              <div className="absolute left-0 lg:left-auto lg:right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] bg-white border border-[#C8DCE0] rounded-[14px] p-1.5 z-30 shadow-lg">
                <p className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.07em] text-[#708186]">
                  Cakupan Wilayah
                </p>
                {[
                  { val: 'ALL' as const, label: 'Semua (DN & LN)' },
                  { val: 'DALAM_NEGERI' as const, label: 'Dalam Negeri Saja' },
                  { val: 'LUAR_NEGERI' as const, label: 'Luar Negeri Saja' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => {
                      setScopeFilter(opt.val);
                      setShowFilterMenu(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[10px] text-[13.5px] transition-colors ${
                      scopeFilter === opt.val
                        ? 'bg-[#F3F9FA] text-[#180D39] font-bold'
                        : 'text-[#1D1E20] hover:bg-[#F3F9FA]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {scopeFilter === opt.val ? (
                      <Check className="w-4 h-4 text-[#2A8E9E]" strokeWidth={2.2} />
                    ) : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Tombol Urutkan Popover */}
          <div className="relative" ref={sortRef}>
            <button
              type="button"
              onClick={() => {
                setShowSortMenu((v) => !v);
                setShowFilterMenu(false);
              }}
              aria-expanded={showSortMenu}
              className={`inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-4 rounded-[10px] border text-[13.5px] font-semibold transition-colors ${
                showSortMenu || sortBy !== 'SCORE'
                  ? 'bg-[#180D39] border-[#180D39] text-white'
                  : 'bg-white border-[#D5E5E8] text-[#1D1E20] hover:border-[#2A8E9E]'
              }`}
            >
              <ArrowUpDown className="w-4 h-4" strokeWidth={2} />
              <span>Urutkan</span>
            </button>

            {showSortMenu ? (
              <div className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] bg-white border border-[#C8DCE0] rounded-[14px] p-1.5 z-30 shadow-lg">
                <p className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.07em] text-[#708186]">
                  Urutkan Berdasarkan
                </p>
                {[
                  { val: 'SCORE' as const, label: 'Kecocokan Tertinggi' },
                  { val: 'DEADLINE' as const, label: 'Deadline Terdekat' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.val);
                      setShowSortMenu(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-[10px] text-[13.5px] transition-colors ${
                      sortBy === opt.val
                        ? 'bg-[#F3F9FA] text-[#180D39] font-bold'
                        : 'text-[#1D1E20] hover:bg-[#F3F9FA]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {sortBy === opt.val ? (
                      <Check className="w-4 h-4 text-[#2A8E9E]" strokeWidth={2.2} />
                    ) : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Grid 1-2 Kolom Analitis (KHUSUS Rekomendasi cocok >= 70%) */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {matchedList.map(({ scholarship, evaluation }) => (
          <RecommendationCard
            key={scholarship.id}
            scholarship={scholarship}
            evaluation={evaluation}
          />
        ))}
      </div>

      {/* Catatan transparan program di bawah ambang kecocokan */}
      {excludedCount > 0 ? (
        <div className="bg-white border border-[#C8DCE0] rounded-[18px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-[14px] font-bold text-[#180D39]">
              {isFallback
                ? 'Lengkapi profilmu agar skor kecocokan mencapai ≥ 70%.'
                : `${excludedCount} program lain berada di bawah ambang kecocokan ${MATCH_THRESHOLD}%.`}
            </p>
            <p className="text-[13px] text-[#516166]">
              Seluruh program tetap bisa ditinjau di Katalog Beasiswa.
            </p>
          </div>
          <Link
            href="/katalog"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-10 px-4 rounded-[10px] border border-[#180D39] bg-white text-[#180D39] text-[13px] font-semibold hover:bg-[#180D39] hover:text-white transition-colors shrink-0"
          >
            <span>Buka Katalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
