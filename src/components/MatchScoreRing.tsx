import React from 'react';

interface MatchScoreRingProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  caption?: string;
}

const SIZE_MAP = {
  sm: { px: 46, r: 19, stroke: 4, font: 'text-[12px]' },
  md: { px: 64, r: 27, stroke: 5, font: 'text-[15px]' },
  lg: { px: 84, r: 35, stroke: 6, font: 'text-[20px]' },
};

export function MatchScoreRing({ score, size = 'md', caption }: MatchScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const cfg = SIZE_MAP[size];
  const center = cfg.px / 2;
  const circumference = 2 * Math.PI * cfg.r;
  const offset = circumference - (clamped / 100) * circumference;
  const arcColor = clamped >= 60 ? '#2A8E9E' : '#64748B';

  return (
    <div className="inline-flex flex-col items-center gap-1 shrink-0">
      <div
        className="relative grid place-items-center"
        style={{ width: cfg.px, height: cfg.px }}
        role="img"
        aria-label={`Skor ${clamped} persen`}
      >
        <svg
          width={cfg.px}
          height={cfg.px}
          viewBox={`0 0 ${cfg.px} ${cfg.px}`}
          className="-rotate-90"
        >
          <circle
            cx={center}
            cy={center}
            r={cfg.r}
            fill="none"
            stroke="#E9F3F4"
            strokeWidth={cfg.stroke}
          />
          <circle
            cx={center}
            cy={center}
            r={cfg.r}
            fill="none"
            stroke={arcColor}
            strokeWidth={cfg.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-300 ease-out"
          />
        </svg>
        <span className={`absolute font-bold text-[#1D1E20] tabular-nums ${cfg.font}`}>
          {clamped}%
        </span>
      </div>
      {caption ? (
        <span className="text-[12px] text-[#516166] leading-none">{caption}</span>
      ) : null}
    </div>
  );
}
