import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ variant = 'dark', size = 'md' }: BrandLogoProps) {
  const iconDim = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;
  const textSize =
    size === 'sm' ? 'text-[18px]' : size === 'lg' ? 'text-[24px]' : 'text-[21px]';

  const isLight = variant === 'light';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none leading-none ${textSize} tracking-[-0.03em]`}
    >
      {/* Freeform Geometric Mark tanpa kotak */}
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Mahkota Akademik 2-Tone (Kiri & Kanan) */}
        <path
          d="M18 4L3.5 12.2L18 20.2V4Z"
          fill={isLight ? '#5EEAD4' : '#2A8E9E'}
        />
        <path
          d="M18 4L32.5 12.2L18 20.2V4Z"
          fill={isLight ? '#FFFFFF' : '#180D39'}
        />

        {/* Fondasi Lengkungan Buku Terbuka */}
        <path
          d="M8.8 17.8V24.6C8.8 27.5 13 30 18 30C23 30 27.2 27.5 27.2 24.6V17.8"
          stroke={isLight ? '#FFFFFF' : '#180D39'}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Tali Toga / Arah di Sisi Kanan */}
        <path
          d="M31.2 13.8V23.4"
          stroke={isLight ? '#5EEAD4' : '#2A8E9E'}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle
          cx="31.2"
          cy="25.6"
          r="2.1"
          fill={isLight ? '#5EEAD4' : '#2A8E9E'}
        />

        {/* Bintang Kompas Pencocokan di Tengah Atas */}
        <path
          d="M18 9.2L19.05 11.45L21.3 12.5L19.05 13.55L18 15.8L16.95 13.55L14.7 12.5L16.95 11.45L18 9.2Z"
          fill={isLight ? '#180D39' : '#FFFFFF'}
        />
      </svg>

      <span className="font-bold">
        <span className={isLight ? 'text-white' : 'text-[#180D39]'}>Beasiswa</span>
        <span className={isLight ? 'text-[#5EEAD4]' : 'text-[#2A8E9E]'}>ku</span>
      </span>
    </span>
  );
}
