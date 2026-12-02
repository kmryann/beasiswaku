import React from 'react';
import { AlertTriangle, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { CriteriaEvaluation, CriteriaStatus } from '@/types/beasiswaku';

const STATUS_META: Record<
  CriteriaStatus,
  { label: string; colorClass: string; Icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }
> = {
  MET: { label: 'Terpenuhi', colorClass: 'text-[#15803D]', Icon: CheckCircle2 },
  PARTIAL: { label: 'Perlu Ditingkatkan', colorClass: 'text-[#B45309]', Icon: AlertTriangle },
  UNMET: { label: 'Tidak Terpenuhi', colorClass: 'text-[#B91C1C]', Icon: XCircle },
  UNKNOWN: { label: 'Belum Bisa Dinilai', colorClass: 'text-[#64748B]', Icon: HelpCircle },
};

interface CriteriaStatusItemProps {
  criterion: CriteriaEvaluation;
  compact?: boolean;
}

export function CriteriaStatusItem({ criterion, compact = false }: CriteriaStatusItemProps) {
  const meta = STATUS_META[criterion.status];
  const Icon = meta.Icon;

  return (
    <div className="flex items-start gap-2 text-[13.5px] leading-snug">
      <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${meta.colorClass}`} strokeWidth={2} />
      <div className="min-w-0">
        <span className="font-semibold text-[#1D1E20]">{criterion.label}</span>
        <span className={`ml-1.5 font-semibold ${meta.colorClass}`}>· {meta.label}</span>
        {!compact ? (
          <p className="text-[13px] text-[#516166] mt-0.5">{criterion.explanation}</p>
        ) : (
          <span className="text-[#516166]"> — {criterion.explanation}</span>
        )}
      </div>
    </div>
  );
}
