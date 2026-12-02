// Tanggal referensi stabil untuk siklus prototipe aktif (2026-11-30)
// Jika browser berjalan di tahun lain, tetap gunakan 2026-11-30 bila selisih > 90 hari agar demo deadline selalu relevan.
const PROTOTYPE_ANCHOR_ISO = '2026-11-30';

const INDONESIAN_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatIndonesianDate(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = INDONESIAN_MONTHS[monthIdx];
  if (!monthName || Number.isNaN(day) || Number.isNaN(year)) return isoDate;
  return `${day} ${monthName} ${year}`;
}

export function getReferenceDate(): Date {
  const now = new Date();
  const anchor = new Date(`${PROTOTYPE_ANCHOR_ISO}T00:00:00`);
  const diffDays = Math.abs((now.getTime() - anchor.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 60) {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
  return anchor;
}

export function getDaysRemaining(deadlineIso: string): number {
  const ref = getReferenceDate();
  const target = new Date(`${deadlineIso}T00:00:00`);
  const diffMs = target.getTime() - ref.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function formatRemainingDaysText(deadlineIso: string): {
  text: string;
  days: number;
  isUrgent: boolean;
  isClosed: boolean;
} {
  const days = getDaysRemaining(deadlineIso);
  if (days < 0) {
    return { text: 'Pendaftaran ditutup', days, isUrgent: false, isClosed: true };
  }
  if (days === 0) {
    return { text: 'Hari terakhir pendaftaran', days: 0, isUrgent: true, isClosed: false };
  }
  return {
    text: `Sisa ${days} hari lagi`,
    days,
    isUrgent: days <= 14,
    isClosed: false,
  };
}

function subtractDaysIso(deadlineIso: string, daysToSubtract: number): string {
  const target = new Date(`${deadlineIso}T00:00:00`);
  target.setDate(target.getDate() - daysToSubtract);
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, '0');
  const d = String(target.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export interface TimelineMilestone {
  code: string;
  offset: number;
  targetDate: string;
  title: string;
  description: string;
  isPastDue: boolean;
  isCurrentFocus: boolean;
  isDeadline?: boolean;
}

export function buildBackwardTimeline(deadlineIso: string): TimelineMilestone[] {
  const daysLeft = getDaysRemaining(deadlineIso);
  const raw = [
    {
      code: 'H-60',
      offset: 60,
      title: 'Tutup Celah Profil & Sertifikat',
      description: 'Lengkapi tes bahasa, transkrip, atau dokumen syarat utama.',
    },
    {
      code: 'H-30',
      offset: 30,
      title: 'Susun CV ATS & Motivation Letter',
      description: 'Review draf CV dan esai hingga skor minimal 80%.',
    },
    {
      code: 'H-14',
      offset: 14,
      title: 'Finalisasi Rekomendasi & Berkas',
      description: 'Minta surat rekomendasi dosen dan cek ulang semua berkas.',
    },
    {
      code: 'H-3',
      offset: 3,
      title: 'Simulasi Wawancara & Cek Akhir',
      description: 'Selesaikan latihan 5 soal wawancara dan pastikan PDF rapi.',
    },
    {
      code: 'Deadline',
      offset: 0,
      title: 'Batas Akhir Pendaftaran',
      description: 'Kirim seluruh berkas di portal resmi sebelum tutup.',
      isDeadline: true,
    },
  ];

  // Tentukan fase fokus saat ini berdasarkan sisa hari menuju deadline
  // Jika daysLeft >= 60 -> fokus H-60; jika 30..59 -> fokus H-30; jika 14..29 -> H-14; jika 1..13 -> H-3; jika <=0 -> Deadline
  let activeIndex = raw.length - 1;
  if (daysLeft >= 60) {
    activeIndex = 0;
  } else if (daysLeft >= 30) {
    activeIndex = 1;
  } else if (daysLeft >= 14) {
    activeIndex = 2;
  } else if (daysLeft >= 1) {
    activeIndex = 3;
  } else {
    activeIndex = 4;
  }

  return raw.map((item, idx) => ({
    code: item.code,
    offset: item.offset,
    targetDate: subtractDaysIso(deadlineIso, item.offset),
    title: item.title,
    description: item.description,
    isPastDue: idx < activeIndex,
    isCurrentFocus: idx === activeIndex,
    isDeadline: Boolean(item.isDeadline),
  }));
}

export function getTodayIso(): string {
  const ref = getReferenceDate();
  const y = ref.getFullYear();
  const m = String(ref.getMonth() + 1).padStart(2, '0');
  const d = String(ref.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
