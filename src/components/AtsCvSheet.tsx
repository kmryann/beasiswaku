'use client';

import React from 'react';

interface AtsCvSheetProps {
  rawText: string;
  fileName?: string | null;
}

const SECTION_REGEX =
  /^(RINGKASAN.*|PROFILE.*|PROFIL.*|PENDIDIKAN|EDUCATION|PENGALAMAN.*|EXPERIENCE.*|RESEARCH.*|LEADERSHIP.*|CIVIC.*|AKSI.*|PROYEK.*|ACADEMIC.*|COMMUNITY.*|CROSS-CULTURAL.*|PRESTASI.*|HONORS.*|RECOGNITION|KEAHLIAN.*|KOMPETENSI.*|SKILLS.*|YSEALI.*|FOKUS.*)$/;

function isSectionHeading(line: string): boolean {
  if (!line || line.includes('|') || line.includes('—') || line.includes(' - ')) return false;
  return line === line.toUpperCase() && SECTION_REGEX.test(line);
}

function splitTitleAndDate(line: string): { left: string; right: string | null } {
  // Match trailing date in parentheses like "(2025 - Sekarang)" or "(2026)" or pipe "| 2025 - Sekarang"
  const pipeMatch = line.match(/^(.+?)\s*\|\s*((?:20\d{2}|Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des|Present|Sekarang).+)$/i);
  if (pipeMatch) {
    return { left: pipeMatch[1].trim(), right: pipeMatch[2].trim() };
  }
  const parenMatch = line.match(/^(.+?)\s*\(((?:20\d{2}\s*[-–]\s*(?:20\d{2}|Sekarang|Present)|20\d{2}))\)\s*$/i);
  if (parenMatch) {
    return { left: parenMatch[1].trim(), right: parenMatch[2].trim() };
  }
  return { left: line, right: null };
}

export function AtsCvSheet({ rawText, fileName }: AtsCvSheetProps) {
  const lines = rawText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim());

  const nonEmpty = lines.filter(Boolean);
  if (nonEmpty.length === 0) {
    return (
      <div className="border border-dashed border-[#B8D0D4] rounded-[14px] bg-[#F3F9FA] p-10 text-center space-y-2">
        <p className="text-[15px] font-bold text-[#1D1E20]">Belum ada dokumen CV ATS</p>
        <p className="text-[13.5px] text-[#516166]">
          Klik <strong>Muat Draf Awal</strong> atau <strong>Terapkan Draf Revisi</strong> di atas, atau beralih ke tab <strong>Edit Teks CV</strong>.
        </p>
      </div>
    );
  }

  // Extract header block (lines before the first section heading, max 4 lines)
  let firstSectionIdx = lines.findIndex((l) => isSectionHeading(l));
  if (firstSectionIdx === -1) firstSectionIdx = Math.min(3, lines.length);

  const headerLines = lines.slice(0, firstSectionIdx).filter(Boolean);
  const bodyLines = lines.slice(firstSectionIdx);

  const rawName = (headerLines[0] || 'KANDIDAT MAHASISWA S1').replace(/^NAMA:\s*/i, '').replace(/^NAME:\s*/i, '');
  const contactLines = headerLines.slice(1);

  // Parse body into structured ATS sections
  const sections: Array<{ heading: string; entries: string[] }> = [];
  let current: { heading: string; entries: string[] } | null = null;

  for (const line of bodyLines) {
    if (!line) continue;
    if (isSectionHeading(line)) {
      current = { heading: line.toUpperCase(), entries: [] };
      sections.push(current);
    } else {
      if (!current) {
        current = { heading: 'PROFIL & PENGALAMAN', entries: [] };
        sections.push(current);
      }
      current.entries.push(line);
    }
  }

  return (
    <div className="space-y-2.5">
      {/* Meta strip di atas kertas ATS */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#516166]">
        <span>Pratinjau Kertas Standar ATS · Single-Column · Tanpa Tabel/Grafik</span>
        {fileName ? <span className="font-semibold text-[#1D1E20] truncate max-w-full">{fileName}</span> : null}
      </div>

      {/* Lembar Kertas A4 ATS Monokrom Bersih */}
      <div className="bg-white border border-[#B8D0D4] rounded-[10px] px-4 py-5 sm:px-10 sm:py-9 text-[#111827] shadow-[0_6px_20px_rgba(19,70,80,0.05)] break-words">
        {/* Header Nama & Kontak Standar ATS */}
        <header className="text-center pb-4 border-b-[1.5px] border-[#111827]">
          <h2 className="text-[20px] sm:text-[22px] font-bold uppercase tracking-[0.04em] text-[#111827] leading-tight">
            {rawName}
          </h2>
          {contactLines.map((cl, idx) => (
            <p
              key={idx}
              className={`mt-1 leading-snug ${
                idx === 0
                  ? 'text-[12.5px] font-semibold text-[#1F2937]'
                  : 'text-[11.5px] text-[#374151]'
              }`}
            >
              {cl}
            </p>
          ))}
        </header>

        {/* Isi Seksi CV ATS */}
        <div className="mt-5 space-y-5">
          {sections.map((sec, sIdx) => (
            <section key={`${sec.heading}-${sIdx}`} className="space-y-2">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#111827] border-b border-[#111827] pb-1">
                {sec.heading}
              </h3>

              <div className="space-y-1.5">
                {sec.entries.map((entry, eIdx) => {
                  const isBullet = /^[-•*]\s+/.test(entry);
                  if (isBullet) {
                    const bulletText = entry.replace(/^[-•*]\s+/, '');
                    const { left, right } = splitTitleAndDate(bulletText);
                    return (
                      <div key={eIdx} className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-x-3 gap-y-0.5 pl-1.5 sm:pl-3 text-[12.5px] leading-[1.48] text-[#1F2937]">
                        <div className="flex items-start gap-2 min-w-0">
                          <span className="mt-[6px] w-1 h-1 bg-[#111827] shrink-0" aria-hidden="true" />
                          <span>{left}</span>
                        </div>
                        {right ? (
                          <span className="text-[11.5px] font-medium text-[#374151] tabular-nums shrink-0">
                            {right}
                          </span>
                        ) : null}
                      </div>
                    );
                  }

                  const { left, right } = splitTitleAndDate(entry);
                  const looksLikeRoleHeader =
                    Boolean(right) ||
                    entry.includes('—') ||
                    entry.includes(' - ') ||
                    (entry.length < 78 && !entry.endsWith('.'));

                  return (
                    <div
                      key={eIdx}
                      className={`flex flex-wrap sm:flex-nowrap items-baseline justify-between gap-x-3 gap-y-0.5 ${
                        looksLikeRoleHeader ? 'pt-1' : ''
                      }`}
                    >
                      <p
                        className={
                          looksLikeRoleHeader
                            ? 'text-[13px] font-bold text-[#111827] leading-snug'
                            : 'text-[12.5px] leading-[1.52] text-[#1F2937]'
                        }
                      >
                        {left}
                      </p>
                      {right ? (
                        <span className="text-[11.5px] font-semibold text-[#374151] tabular-nums shrink-0">
                          {right}
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
