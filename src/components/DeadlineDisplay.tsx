import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { formatIndonesianDate, formatRemainingDaysText } from '@/lib/dateUtils';

interface DeadlineDisplayProps {
  deadline: string; // YYYY-MM-DD
  showLabel?: boolean;
  align?: 'left' | 'right';
}

export function DeadlineDisplay({
  deadline,
  showLabel = false,
  align = 'left',
}: DeadlineDisplayProps) {
  const { text, isUrgent } = formatRemainingDaysText(deadline);
  const formattedDate = formatIndonesianDate(deadline);
  const alignCls = align === 'right' ? 'items-end text-right' : 'items-start text-left';

  return (
    <div className={`flex flex-col gap-0.5 ${alignCls}`}>
      {showLabel ? (
        <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#516166]">
          Deadline
        </span>
      ) : null}
      <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1D1E20] tabular-nums leading-snug">
        <Calendar className="w-3.5 h-3.5 text-[#516166] shrink-0" strokeWidth={1.75} />
        <span>{formattedDate}</span>
      </span>
      <span
        className={`inline-flex items-center gap-1 text-[12.5px] tabular-nums leading-snug ${
          isUrgent ? 'text-[#B91C1C] font-semibold' : 'text-[#516166]'
        }`}
      >
        {isUrgent ? <Clock className="w-3 h-3 shrink-0" strokeWidth={2} /> : null}
        <span>{text}</span>
      </span>
    </div>
  );
}
