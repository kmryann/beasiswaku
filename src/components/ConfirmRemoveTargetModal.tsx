'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ConfirmRemoveTargetModalProps {
  open: boolean;
  scholarshipName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmRemoveTargetModal({
  open,
  scholarshipName,
  onCancel,
  onConfirm,
}: ConfirmRemoveTargetModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-remove-target-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-[#180D39]/45 backdrop-blur-[4px]"
        onClick={onCancel}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[420px] bg-white border border-[#C8DCE0] rounded-[20px] p-5 sm:p-6 max-h-[90dvh] overflow-y-auto space-y-5 shadow-[0_24px_64px_rgba(24,13,57,0.24)] animate-fade-slide-up">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-[12px] bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" strokeWidth={2.1} />
            </span>
            <div>
              <h2
                id="confirm-remove-target-title"
                className="text-[17px] font-bold text-[#180D39] leading-snug"
              >
                Hapus dari Target Saya?
              </h2>
              <p className="text-[13.5px] text-[#516166] mt-1 leading-relaxed">
                Seluruh checklist, review berkas, dan progres wawancara untuk{' '}
                <strong className="text-[#180D39]">{scholarshipName}</strong> akan dihapus.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup dialog"
            className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[#708186] hover:bg-[#F3F9FA] hover:text-[#180D39] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-2 border-t border-[#E9F3F4]">
          <button
            type="button"
            onClick={onCancel}
            className="h-10 px-4 w-full sm:w-auto rounded-[10px] border border-[#C8DCE0] bg-white text-[13.5px] font-semibold text-[#1D1E20] hover:border-[#2A8E9E] transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 w-full sm:w-auto rounded-[10px] bg-[#B91C1C] text-white text-[13.5px] font-semibold hover:bg-[#991B1B] transition-colors"
          >
            <Trash2 className="w-4 h-4" strokeWidth={2} />
            <span>Ya, Hapus Target</span>
          </button>
        </div>
      </div>
    </div>
  );
}
