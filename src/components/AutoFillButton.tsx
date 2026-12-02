'use client';

import React from 'react';
import { RotateCcw, Wand2 } from 'lucide-react';

interface AutoFillButtonProps {
  onFill: () => void;
  onClear?: () => void;
  isFilled?: boolean;
  fillLabel?: string;
  clearLabel?: string;
}

export function AutoFillButton({
  onFill,
  onClear,
  isFilled = false,
  fillLabel = 'Isi Contoh Otomatis',
  clearLabel = 'Kosongkan Form',
}: AutoFillButtonProps) {
  if (isFilled && onClear) {
    return (
      <button
        type="button"
        onClick={onClear}
        className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-[10px] border border-[#B8D0D4] bg-white text-[#516166] text-[13px] font-semibold hover:border-[#B91C1C] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors shrink-0"
      >
        <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
        <span>{clearLabel}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onFill}
      className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-[10px] border border-[#180D39] bg-[#180D39] text-white text-[13px] font-semibold hover:bg-[#29175E] transition-colors shrink-0"
    >
      <Wand2 className="w-3.5 h-3.5 text-[#5EEAD4]" strokeWidth={2} />
      <span>{fillLabel}</span>
    </button>
  );
}
