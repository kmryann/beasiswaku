'use client';

import React, { useEffect, useState } from 'react';
import { AlertTriangle, ArrowLeft, ArrowRightLeft, X } from 'lucide-react';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { getScholarshipById } from '@/data/scholarships';
import { formatIndonesianDate } from '@/lib/dateUtils';
import { navigateWorkspace } from '@/components/WorkspaceRouter';

export function TargetQuotaModal() {
  const {
    quotaModalScholarshipId,
    setQuotaModalScholarshipId,
    targetIds,
    replaceTarget,
    getTargetProgress,
  } = useBeasiswaku();
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  useEffect(() => {
    setConfirmRemoveId(null);
  }, [quotaModalScholarshipId]);

  useEffect(() => {
    if (!quotaModalScholarshipId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmRemoveId) {
          setConfirmRemoveId(null);
        } else {
          setQuotaModalScholarshipId(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quotaModalScholarshipId, confirmRemoveId, setQuotaModalScholarshipId]);

  if (!quotaModalScholarshipId) return null;
  const incoming = getScholarshipById(quotaModalScholarshipId);
  if (!incoming) return null;

  const confirmTarget = confirmRemoveId ? getScholarshipById(confirmRemoveId) : null;
  const confirmProgress = confirmRemoveId ? getTargetProgress(confirmRemoveId) : null;

  const handleConfirmSwap = () => {
    if (!confirmRemoveId) return;
    replaceTarget(confirmRemoveId, incoming.id);
    setConfirmRemoveId(null);
    navigateWorkspace(`/target/${incoming.slug}/checklist`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#180D39]/45 backdrop-blur-[3px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quota-modal-title"
        className="w-full max-w-lg bg-white border border-[#C8DCE0] rounded-[20px] p-5 sm:p-6 max-h-[90dvh] overflow-y-auto space-y-5 shadow-[0_24px_64px_rgba(24,13,57,0.24)] animate-fade-slide-up"
      >
        {confirmTarget && confirmProgress ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-[12px] bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" strokeWidth={2.1} />
                </span>
                <div>
                  <h2 id="quota-modal-title" className="text-[18px] font-bold text-[#180D39] leading-snug">
                    Yakin ingin mengganti target ini?
                  </h2>
                  <p className="text-[13.5px] text-[#516166] mt-1 leading-relaxed">
                    <strong className="text-[#180D39]">{confirmTarget.name}</strong> (progres{' '}
                    <span className="tabular-nums font-semibold text-[#180D39]">
                      {confirmProgress.totalPercent}%
                    </span>
                    ) akan diganti dengan{' '}
                    <strong className="text-[#180D39]">{incoming.name}</strong>.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setQuotaModalScholarshipId(null)}
                aria-label="Tutup dialog"
                className="w-8 h-8 rounded-[8px] border border-[#D5E5E8] flex items-center justify-center text-[#516166] hover:text-[#1D1E20] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-[14px] bg-[#FEF2F2] border border-[#B91C1C]/25 text-[13px] text-[#991B1B] leading-relaxed">
              Seluruh progres checklist, hasil review CV ATS, motivation letter, dan riwayat wawancara untuk{' '}
              <strong>{confirmTarget.name}</strong> akan dihapus permanen dan tidak bisa dikembalikan.
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-2 border-t border-[#E9F3F4]">
              <button
                type="button"
                onClick={() => setConfirmRemoveId(null)}
                className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto px-4 h-10 rounded-[10px] border border-[#C8DCE0] text-[13.5px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Pilih Lainnya</span>
              </button>
              <button
                type="button"
                onClick={handleConfirmSwap}
                className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto px-4 h-10 rounded-[10px] bg-[#B91C1C] text-white text-[13.5px] font-semibold hover:bg-[#991B1B] transition-colors"
              >
                <ArrowRightLeft className="w-4 h-4" />
                <span>Ya, Ganti Target</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" strokeWidth={2} />
                <div>
                  <h2 id="quota-modal-title" className="text-[18px] font-bold text-[#1D1E20]">
                    Kuota Target Saya Penuh (2/2)
                  </h2>
                  <p className="text-[13.5px] text-[#516166] mt-1">
                    Agar persiapan tetap fokus, maksimal 2 beasiswa aktif bersamaan. Pilih satu target lama untuk diganti dengan{' '}
                    <strong className="text-[#1D1E20]">{incoming.name}</strong>.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setQuotaModalScholarshipId(null)}
                aria-label="Tutup dialog"
                className="w-8 h-8 rounded-[8px] border border-[#D5E5E8] flex items-center justify-center text-[#516166] hover:text-[#1D1E20] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5">
              {targetIds.map((id) => {
                const item = getScholarshipById(id);
                if (!item) return null;
                const prog = getTargetProgress(id);
                return (
                  <div
                    key={id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-[14px] bg-[#F3F9FA] border border-[#D5E5E8]"
                  >
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-[#1D1E20] sm:truncate">{item.name}</p>
                      <p className="text-[12.5px] text-[#516166] tabular-nums">
                        Progres saat ini: {prog.totalPercent}% · Deadline{' '}
                        {formatIndonesianDate(item.deadline)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setConfirmRemoveId(id)}
                      className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto px-3.5 h-9 rounded-[10px] bg-[#2A8E9E] text-white text-[13px] font-semibold hover:bg-[#227785] shrink-0"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5" />
                      <span>Ganti</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="text-[12.5px] text-[#516166]">
              Catatan: Progres checklist, review berkas, dan wawancara pada target yang diganti akan dihapus.
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setQuotaModalScholarshipId(null)}
                className="px-4 h-10 rounded-[10px] border border-[#B8D0D4] text-[13.5px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E]"
              >
                Batal
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
