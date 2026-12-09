'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, Check, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CatalogCard } from '@/components/CatalogCard';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { SCHOLARSHIPS } from '@/data/scholarships';
import { getDaysRemaining } from '@/lib/dateUtils';
import { BenefitCategory, ScholarshipScope } from '@/types/beasiswaku';

export default function KatalogPage() {
  const { evaluations } = useBeasiswaku();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'ALL' | ScholarshipScope>('ALL');
  const [benefit, setBenefit] = useState<'ALL' | BenefitCategory>('ALL');
  const [focus, setFocus] = useState<
    'ALL' | 'KEPEMIMPINAN' | 'RISET_PRESTASI' | 'SOSIAL_LINGKUNGAN' | 'SEIMBANG'
  >('ALL');
  const [sortBy, setSortBy] = useState<'DEADLINE' | 'SCORE'>('DEADLINE');
  const [showFilters, setShowFilters] = useState(false);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const sortRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setShowSortMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeDropdownCount =
    (scope !== 'ALL' ? 1 : 0) +
    (benefit !== 'ALL' ? 1 : 0) +
    (focus !== 'ALL' ? 1 : 0);

  const hasActiveFilters =
    query.trim() !== '' || scope !== 'ALL' || benefit !== 'ALL' || focus !== 'ALL';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCHOLARSHIPS.filter((s) => {
      if (scope !== 'ALL' && s.scope !== scope) return false;
      if (benefit !== 'ALL' && !s.benefitCategories.includes(benefit)) return false;
      if (focus !== 'ALL' && s.requirements.portfolioFocus !== focus) return false;
      if (q) {
        const hay = `${s.name} ${s.provider} ${s.programType} ${s.benefitShort}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
      .map((s) => ({
        scholarship: s,
        evaluation: evaluations[s.id],
        daysLeft: getDaysRemaining(s.deadline),
      }))
      .sort((a, b) => {
        if (sortBy === 'SCORE') return b.evaluation.score - a.evaluation.score;
        return a.daysLeft - b.daysLeft;
      });
  }, [query, scope, benefit, focus, sortBy, evaluations]);

  const handleReset = () => {
    setQuery('');
    setScope('ALL');
    setBenefit('ALL');
    setFocus('ALL');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E] mb-1">
            Katalog Beasiswa S1
          </p>
          <h1 className="text-[22px] sm:text-[26px] lg:text-[32px] font-normal tracking-[-0.025em] text-[#180D39] leading-tight">
            Lihat semua 14 program beasiswa S1 yang aktif.
          </h1>
        </div>
        <p className="text-[13.5px] text-[#516166] tabular-nums">
          Menampilkan <strong className="text-[#1D1E20]">{filtered.length}</strong> dari{' '}
          {SCHOLARSHIPS.length} beasiswa
        </p>
      </div>

      {/* Bar Pencarian + Tombol Filter, Urutkan, Disimpan */}
      <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#708186] absolute left-3.5 top-1/2 -translate-y-1/2"
              strokeWidth={2}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama beasiswa, penyelenggara, atau benefit..."
              className="w-full h-11 pl-10 pr-4 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] text-[#1D1E20] placeholder:text-[#708186] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 md:flex items-center gap-2.5">
            {/* Tombol Filter */}
            <button
              type="button"
              onClick={() => {
                setShowFilters((v) => !v);
                setShowSortMenu(false);
              }}
              aria-expanded={showFilters}
              className={`inline-flex items-center justify-center gap-2 w-full md:w-auto h-11 px-4 rounded-[10px] border text-[13.5px] font-semibold transition-colors ${
                showFilters || activeDropdownCount > 0
                  ? 'bg-[#180D39] border-[#180D39] text-white'
                  : 'bg-white border-[#D5E5E8] text-[#1D1E20] hover:border-[#2A8E9E]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={2} />
              <span className="tabular-nums">
                {activeDropdownCount > 0 ? `Filter (${activeDropdownCount})` : 'Filter'}
              </span>
            </button>

            {/* Tombol Urutkan (Sort) dengan ikon + judul */}
            <div className="relative" ref={sortRef}>
              <button
                type="button"
                onClick={() => setShowSortMenu((v) => !v)}
                aria-expanded={showSortMenu}
                className={`inline-flex items-center justify-center gap-2 w-full md:w-auto h-11 px-4 rounded-[10px] border text-[13.5px] font-semibold transition-colors ${
                  showSortMenu || sortBy !== 'DEADLINE'
                    ? 'bg-[#180D39] border-[#180D39] text-white'
                    : 'bg-white border-[#D5E5E8] text-[#1D1E20] hover:border-[#2A8E9E]'
                }`}
              >
                <ArrowUpDown className="w-4 h-4" strokeWidth={2} />
                <span>Urutkan</span>
              </button>

              {showSortMenu ? (
                <div className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] bg-white border border-[#C8DCE0] rounded-[14px] p-1.5 z-30 shadow-lg">
                  {[
                    { val: 'DEADLINE' as const, label: 'Deadline Terdekat' },
                    { val: 'SCORE' as const, label: 'Skor Kecocokan Tertinggi' },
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

        {/* Opsi Filter (hanya muncul setelah tombol Filter diklik) */}
        {showFilters ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#C8DCE0]">
            <div className="space-y-1">
              <label className="block text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#516166]">
                Cakupan Wilayah
              </label>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value as 'ALL' | ScholarshipScope)}
                className="w-full h-10 px-3 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[13.5px] text-[#1D1E20] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
              >
                <option value="ALL">Semua (Dalam &amp; Luar Negeri)</option>
                <option value="DALAM_NEGERI">Dalam Negeri</option>
                <option value="LUAR_NEGERI">Luar Negeri (Pertukaran S1)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#516166]">
                Jenis Benefit
              </label>
              <select
                value={benefit}
                onChange={(e) => setBenefit(e.target.value as 'ALL' | BenefitCategory)}
                className="w-full h-10 px-3 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[13.5px] text-[#1D1E20] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
              >
                <option value="ALL">Semua Benefit</option>
                <option value="UKT">Bantuan UKT / Biaya Kuliah</option>
                <option value="UANG_SAKU">Uang Saku / Biaya Hidup</option>
                <option value="PERTUKARAN">Pertukaran Luar Negeri Penuh</option>
                <option value="PELATIHAN">Pelatihan &amp; Mentorship</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#516166]">
                Fokus Bidang / Nilai
              </label>
              <select
                value={focus}
                onChange={(e) =>
                  setFocus(
                    e.target.value as
                      | 'ALL'
                      | 'KEPEMIMPINAN'
                      | 'RISET_PRESTASI'
                      | 'SOSIAL_LINGKUNGAN'
                      | 'SEIMBANG'
                  )
                }
                className="w-full h-10 px-3 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[13.5px] text-[#1D1E20] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
              >
                <option value="ALL">Semua Fokus Kandidat</option>
                <option value="KEPEMIMPINAN">Kepemimpinan &amp; Organisasi</option>
                <option value="RISET_PRESTASI">Riset &amp; Prestasi Akademik</option>
                <option value="SOSIAL_LINGKUNGAN">Sosial, Ekonomi &amp; Lingkungan</option>
                <option value="SEIMBANG">Pengembangan Diri Seimbang</option>
              </select>
            </div>
          </div>
        ) : null}

        {hasActiveFilters ? (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2A8E9E] hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Semua Filter</span>
            </button>
          </div>
        ) : null}
      </section>

      {/* Grid 3 Kolom Katalog Beasiswa */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D5E5E8] rounded-[20px] p-10 text-center space-y-3">
          <p className="text-[16px] font-bold text-[#1D1E20]">
            Tidak ada beasiswa yang cocok dengan filter ini.
          </p>
          <p className="text-[14px] text-[#516166]">
            Coba hapus kata kunci pencarian atau reset filter untuk melihat seluruh 14 program beasiswa S1.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Filter</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(({ scholarship, evaluation }) => (
            <CatalogCard
              key={scholarship.id}
              scholarship={scholarship}
              evaluation={evaluation}
            />
          ))}
        </div>
      )}
    </div>
  );
}
