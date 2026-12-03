import {
  DocumentReviewResult,
  InterviewQuestion,
  MatchEvaluation,
  Scholarship,
  StudentProfile,
} from '@/types/beasiswaku';
import { getTodayIso } from '@/lib/dateUtils';

export function buildInitialCvDraft(
  scholarship: Scholarship,
  profile: StudentProfile
): string {
  const name = profile.fullName?.trim() || 'Raka Pratama';
  const emailSlug = name.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '') || 'mahasiswa';
  const university = profile.university?.trim() || 'Universitas Gadjah Mada';
  const major = profile.major?.trim() || 'Teknik Informatika';
  const gpaText = profile.gpa !== null ? profile.gpa.toFixed(2) : '3.38';
  const orgRole = profile.organizations[0]?.role || 'Staf Divisi Acara';
  const orgName = profile.organizations[0]?.orgName || 'Himpunan Mahasiswa Jurusan';
  const achTitle = profile.achievements[0]?.title || 'Finalis Lomba Karya Tulis Ilmiah Fakultas';
  const volText =
    profile.volunteeringSummary?.trim() ||
    'Panitia bakti sosial jurusan bersama mahasiswa baru di sekitar kampus.';

  return `NAMA: ${name}
Email: ${emailSlug}@mail.ac.id · Indonesia

RINGKASAN DIRI
Mahasiswa aktif S1 jurusan ${major} semester ${profile.semester} di ${university} yang memiliki semangat belajar tinggi, mampu bekerja sama dalam tim, dan tertarik mengikuti program ${scholarship.name} untuk mengembangkan potensi diri.

PENDIDIKAN
${university} — S1 ${major} (2024 - Sekarang)
- IPK Sementara: ${gpaText} / 4.00
- Aktif mengikuti perkuliahan reguler serta praktikum wajib jurusan.

PENGALAMAN ORGANISASI & KEPANITIAAN
${orgRole} — ${orgName} (2025 - Sekarang)
- Membantu menyusun susunan acara untuk kegiatan seminar rutin dan pertemuan jurusan.
- Mengikuti rapat mingguan bersama pengurus lain serta bertugas menyiapkan kebutuhan teknis saat hari pelaksanaan.
- Membantu koordinasi peserta dan mendokumentasikan jalannya kegiatan organisasi.

Panitia Kegiatan Kampus — Pengenalan Mahasiswa Baru (2024)
- Bertugas di divisi operasional untuk membantu mengatur jadwal dan kebutuhan panitia selama acara berlangsung.
- Bekerja sama dengan beberapa divisi lain agar seluruh rangkaian kegiatan dapat berjalan dengan lancar.

AKTIVITAS SOSIAL & PRESTASI
- ${achTitle} (2025): Mengerjakan makalah kelompok bersama teman satu angkatan untuk kompetisi tingkat fakultas.
- Kegiatan Sosial: ${volText}

KEAHLIAN
Microsoft Word, PowerPoint, Google Docs, Canva, Kerja Tim, Manajemen Waktu, Komunikasi.`;
}

export function buildInitialMotletDraft(
  scholarship: Scholarship,
  profile: StudentProfile
): string {
  const name = profile.fullName?.trim() || 'Raka Pratama';
  const university = profile.university?.trim() || 'Universitas Gadjah Mada';
  const major = profile.major?.trim() || 'Teknik Informatika';
  const gpaText = profile.gpa !== null ? profile.gpa.toFixed(2) : '3.38';
  const orgRole = profile.organizations[0]?.role || 'Staf Divisi Acara';
  const orgName = profile.organizations[0]?.orgName || 'Himpunan Mahasiswa';

  return `Kepada Tim Seleksi ${scholarship.name},

Perkenalkan, saya ${name}, mahasiswa S1 semester ${profile.semester} program studi ${major} di ${university} dengan IPK ${gpaText}. Saya sangat tertarik untuk mendaftar ${scholarship.name} karena program ini sangat terkenal, bergengsi, dan banyak membantu mahasiswa di Indonesia. Bagi saya, mendapatkan bantuan pendidikan dan pengembangan diri dari program ini akan sangat meringankan biaya kuliah sekaligus menambah pengalaman baru yang bermanfaat bagi masa depan saya.

Selama menjalani masa kuliah, saya berusaha membagi waktu antara kegiatan akademik dan kegiatan di luar kelas. Saat ini saya ikut aktif sebagai ${orgRole} di ${orgName}, di mana saya banyak membantu berbagai kegiatan jurusan serta belajar bekerja sama dengan teman-teman pengurus lainnya. Selain itu, saya juga pernah mengikuti kegiatan kepanitiaan kampus dan kegiatan sosial jurusan yang membuat saya lebih memahami pentingnya komunikasi serta tanggung jawab dalam organisasi.

Saya menyadari bahwa perjalanan saya sebagai mahasiswa masih panjang dan masih banyak hal yang perlu saya tingkatkan. Apabila diberikan kesempatan untuk menjadi penerima ${scholarship.name}, saya berjanji akan belajar lebih rajin, menjaga prestasi akademik dengan baik, serta mengikuti seluruh rangkaian kegiatan pembinaan yang diselenggarakan oleh pihak penyelenggara. Besar harapan saya agar dapat diterima pada program ini. Terima kasih atas waktu dan perhatian Bapak/Ibu.`;
}

export function evaluateCvDraft(
  draft: string,
  scholarship: Scholarship,
  profile: StudentProfile
): DocumentReviewResult {
  const clean = draft.trim();
  const words = clean ? clean.split(/\s+/).length : 0;
  const lower = clean.toLowerCase();

  // 1. Keterbacaan ATS & Struktur + Kata Kerja Aktif
  const hasSections =
    /(pengalaman|experience|organisasi|prestasi|achievement|pendidikan|education|riset|research)/i.test(clean);
  const hasBullets = /(^|\n)\s*[-•]/m.test(clean);
  const passiveHits = (
    clean.match(/\b(membantu|mengikuti|bertugas|mengerjakan|berusaha|ikut aktif)\b/gi) || []
  ).length;
  const activeHits = (
    clean.match(
      /\b(memimpin|merancang|menginisiasi|mengelola|meningkatkan|mengembangkan|mengoordinasikan|menggerakkan|menyusun|membangun|menghimpun|mendampingi|mengajar|menganalisis|meneliti|led|designed|built|developed|managed|initiated|coordinated|organized|researched|published|mentored|created|launched|implemented|achieved)\b/gi
    ) || []
  ).length;

  const atsBase =
    (words >= 95 ? 42 : Math.min(36, (words / 95) * 42)) +
    (hasSections ? 25 : 8) +
    (hasBullets ? 18 : 6) +
    (activeHits >= 2 ? 14 : activeHits >= 1 ? 8 : 0) -
    Math.min(18, passiveHits * 4);
  const atsScore = Math.min(96, Math.max(42, Math.round(atsBase)));

  // 2. Kuantifikasi Dampak (abaikan tahun 2020-2029, skala IPK 4.00, dan angka IPK/semester dasar)
  const strippedForMetrics = clean
    .replace(/\b20\d{2}\b/g, '')
    .replace(/\b[0-4]\.\d{2}\b/g, '')
    .replace(/semester\s*\d+/gi, '')
    .replace(/S1\b/gi, '');
  const metricMatches =
    strippedForMetrics.match(
      /\b\d+(\.\d+)?(%|\+|x|\s*(orang|siswa|mahasiswa|peserta|desa|umkm|anggota|pengurus|keluarga|bibit|bulan|tahun|paper|proyek|divisi|kampus|universitas|sekolah|modul|juta|ribu|kegiatan|program|tim|relawan|students|volunteers|projects|participants|months|villages|schools|teams|papers))?/gi
    ) || [];
  const meaningfulMetrics = metricMatches.filter((m) => /\d/.test(m.trim()));
  const uniqueMetrics = new Set(meaningfulMetrics.map((m) => m.trim().toLowerCase())).size;
  const impactScore = Math.min(95, Math.round(38 + Math.min(uniqueMetrics, 6) * 9.5));

  // 3. Kesesuaian Nilai Beasiswa (Core Values — bilingual ID & EN)
  const valueKeywords = [
    ...scholarship.coreValues.join(' ').toLowerCase().split(/[\s,/()-]+/),
    ...scholarship.name.toLowerCase().split(/[\s,/()-]+/),
    'dampak',
    'impact',
    'memimpin',
    'lead',
    'kolaborasi',
    'collaborat',
    'inovasi',
    'innovat',
    'komunitas',
    'community',
    'riset',
    'research',
    'literasi',
    'literacy',
    'diplomasi',
    'diplomacy',
    'keberlanjutan',
    'sustainab',
    'pemberdayaan',
    'empower',
    'integritas',
    'integrity',
    'inklusi',
    'cross-cultural',
    'exchange',
    'global',
    'civic',
    'academic',
    'korea',
    'asean',
    'social',
    'sosial',
    'lingkungan',
    'environment',
    'ekonomi',
    'mentoring',
    'volunt',
    'relawan',
  ].filter((w) => w.length >= 4 && !['yang', 'untuk', 'dengan', 'dari', 'pada', 'atau', 'beasiswa', 'program', 'scholarship'].includes(w));

  const matchedValues = Array.from(new Set(valueKeywords.filter((kw) => lower.includes(kw))));
  const valuesScore = Math.min(96, Math.round(38 + Math.min(matchedValues.length, 6) * 9.5));

  const overall = Math.round(atsScore * 0.34 + impactScore * 0.34 + valuesScore * 0.32);
  const passed = overall >= 80;

  const strengths: string[] = [];
  if (hasSections && hasBullets) {
    strengths.push('Format 1 kolom ATS dan pembagian seksi sudah rapi dan mudah dipindai.');
  }
  if (uniqueMetrics >= 4) {
    strengths.push('Pencapaian dilengkapi angka dampak terukur sehingga langsung meyakinkan penilai.');
  }
  if (matchedValues.length >= 4) {
    strengths.push(`Narasi pengalaman selaras dengan nilai inti ${scholarship.name} (${scholarship.coreValues[0]}).`);
  }
  if (activeHits >= 3) {
    strengths.push('Menggunakan kata kerja aksi aktif yang menonjolkan kontribusi langsung.');
  }
  if (strengths.length === 0) {
    strengths.push('Identitas akademik dan riwayat kegiatan dasar sudah tercantum lengkap.');
  }

  const improvements: Array<{ issue: string; suggestion: string }> = [];
  if (uniqueMetrics < 4) {
    improvements.push({
      issue: 'Belum ada angka dampak terukur di poin pengalaman.',
      suggestion: 'Tambahkan skala nyata, misal jumlah peserta, anggota tim, atau persentase peningkatan hasil.',
    });
  }
  if (passiveHits >= 3 || activeHits < 2) {
    improvements.push({
      issue: 'Terlalu banyak frasa deskriptif umum ("membantu", "mengikuti", "bertugas").',
      suggestion: 'Ganti awalan poin dengan kata kerja aktif: Memimpin, Merancang, Menginisiasi, atau Mengelola.',
    });
  }
  if (valuesScore < 82) {
    improvements.push({
      issue: `Belum cukup menonjolkan nilai inti ${scholarship.name}.`,
      suggestion: `Tonjolkan bukti pengalaman terkait "${scholarship.coreValues[0]}" dan "${scholarship.coreValues[1] || scholarship.coreValues[0]}".`,
    });
  }
  if (/(semangat belajar tinggi|mengembangkan potensi diri|mampu bekerja sama dalam tim)/i.test(clean)) {
    improvements.push({
      issue: 'Ringkasan diri masih klise dan terlalu umum.',
      suggestion: `Ganti dengan 2 kalimat fokus keahlian ${profile.major || 'S1'} dan bukti capaian utamamu.`,
    });
  }
  if (words < 95) {
    improvements.push({
      issue: 'Uraian pengalaman masih terlalu ringkas.',
      suggestion: `Jabarkan 2–3 pengalaman ${profile.major || 'S1'} dengan pola Aksi + Skala + Hasil.`,
    });
  }
  if (!hasBullets) {
    improvements.push({
      issue: 'Format paragraf sulit dipindai cepat oleh penilai.',
      suggestion: 'Pecah uraian menjadi 2–3 poin ringkas per pengalaman.',
    });
  }

  return {
    score: overall,
    passed,
    summary: passed
      ? `CV siap untuk ${scholarship.name} (${overall}%) — rapi, terukur, dan selaras nilai penyelenggara.`
      : `CV perlu diperbaiki (${overall}%) — tambahkan angka dampak, kata kerja aktif, dan nilai inti beasiswa.`,
    metrics: [
      { label: 'Struktur ATS & Kata Kerja Aktif', score: atsScore },
      { label: 'Kuantifikasi Dampak', score: impactScore },
      { label: `Kesesuaian Nilai ${scholarship.name.split(' ')[0]}`, score: valuesScore },
    ],
    strengths,
    improvements,
    evaluatedAt: getTodayIso(),
  };
}

export function evaluateMotletDraft(
  draft: string,
  scholarship: Scholarship,
  profile: StudentProfile
): DocumentReviewResult {
  const clean = draft.trim();
  const words = clean ? clean.split(/\s+/).length : 0;
  const paragraphs = clean.split(/\n\s*\n/).filter((p) => p.trim().length > 20);
  const lower = clean.toLowerCase();

  const hasCliche =
    /(sangat terkenal|sangat bagus|belajar lebih rajin|belajar dengan rajin|menambah pengalaman baru|meringankan biaya kuliah)/i.test(
      clean
    );

  // 1. Struktur Naratif & Kekuatan Pembuka
  const structureBase =
    (paragraphs.length >= 3 ? 48 : paragraphs.length * 16) +
    (words >= 120 ? 44 : Math.min(40, (words / 120) * 44)) -
    (hasCliche ? 22 : 0);
  const structureScore = Math.min(96, Math.max(44, Math.round(structureBase)));

  // 2. Keselarasan Core Values Beasiswa (bilingual ID & EN)
  const targetNameWords = scholarship.name.toLowerCase().split(/[\s()]+/).filter((w) => w.length >= 3);
  const mentionsScholarship = targetNameWords.some((w) => lower.includes(w));
  const valueHits = [
    ...scholarship.coreValues.join(' ').toLowerCase().split(/[\s,/()-]+/),
    'kontribusi',
    'contribution',
    'dampak',
    'impact',
    'komunitas',
    'community',
    'kepemimpinan',
    'leadership',
    'budaya',
    'cultural',
    'culture',
    'inovasi',
    'innovation',
    'keberlanjutan',
    'sustainability',
    'kolaborasi',
    'collaboration',
    'literasi',
    'literacy',
    'pemberdayaan',
    'integritas',
    'research',
    'riset',
    'global',
    'exchange',
    'korea',
    'asean',
    'civic',
    'diplomacy',
    'diplomasi',
    'academic',
    'social',
    'indonesia',
  ]
    .filter((w) => w.length >= 4 && !['yang', 'untuk', 'dengan', 'dari', 'pada', 'atau', 'beasiswa', 'program', 'scholarship'].includes(w))
    .filter((kw) => lower.includes(kw));

  const uniqueHits = new Set(valueHits).size;
  const valuesScore = Math.min(
    96,
    Math.round((mentionsScholarship ? 28 : 14) + Math.min(uniqueHits, 7) * 9.5)
  );

  // 3. Spesifisitas Bukti & Rencana Pasca-Beasiswa (abaikan tahun, IPK, semester)
  const stripped = clean
    .replace(/\b20\d{2}\b/g, '')
    .replace(/\b[0-4]\.\d{2}\b/g, '')
    .replace(/semester\s*\d+/gi, '')
    .replace(/S1\b/gi, '');
  const concreteNumbers = (stripped.match(/\b\d+(\.\d+)?%?/g) || []).length;
  const hasConcreteNumbers = concreteNumbers >= 1;
  const hasConcretePlan =
    /(menargetkan|bulan ke depan|berencana|proyek|komunitas binaan|menginisiasi|perluasan|upon returning|return|akan menjalankan|roadmap|target|plan to|aim to|bring back|contribute|apply|implement|build|launch|establish)/i.test(
      clean
    );
  const specificityScore = Math.min(
    95,
    Math.round(34 + (hasConcreteNumbers ? 32 : 10) + (hasConcretePlan ? 29 : 8))
  );

  const overall = Math.round(structureScore * 0.34 + valuesScore * 0.33 + specificityScore * 0.33);
  const passed = overall >= 80;

  const strengths: string[] = [];
  if (paragraphs.length >= 3 && !hasCliche) {
    strengths.push('Alur 3 paragraf solid dari pengalaman nyata hingga rencana kontribusi.');
  } else if (paragraphs.length >= 3) {
    strengths.push('Panjang esai dan pembagian 3 paragraf sudah sesuai standar motivation letter.');
  }
  if (mentionsScholarship && uniqueHits >= 4) {
    strengths.push(`Motivasi tertaut spesifik pada misi dan nilai ${scholarship.name}.`);
  }
  if (hasConcreteNumbers && hasConcretePlan) {
    strengths.push('Didukung bukti angka konkret serta rencana kontribusi pasca-beasiswa yang terukur.');
  }
  if (strengths.length === 0) {
    strengths.push('Latar belakang kuliah dan niat mendaftar sudah disampaikan dengan sopan.');
  }

  const improvements: Array<{ issue: string; suggestion: string }> = [];
  if (hasCliche) {
    improvements.push({
      issue: 'Pembuka dan penutup masih klise ("sangat terkenal", "belajar lebih rajin").',
      suggestion: 'Awali langsung dengan 1 cerita masalah nyata yang pernah kamu alami di kampus/masyarakat.',
    });
  }
  if (!hasConcreteNumbers) {
    improvements.push({
      issue: 'Cerita pengalaman belum disertai bukti atau skala konkret.',
      suggestion: `Tambahkan angka nyata dari aktivitas ${profile.major || 'kuliah'} atau organisasimu (jumlah peserta, dampak, atau hasil).`,
    });
  }
  if (valuesScore < 76) {
    improvements.push({
      issue: `Kaitan dengan nilai khas ${scholarship.name} masih tipis.`,
      suggestion: `Hubungkan pengalamanmu ke "${scholarship.coreValues[0]}" dan "${scholarship.coreValues[1] || scholarship.coreValues[0]}".`,
    });
  }
  if (!hasConcretePlan) {
    improvements.push({
      issue: 'Belum ada rencana aksi terukur setelah menerima beasiswa.',
      suggestion: 'Tutup paragraf akhir dengan 1 rencana proyek atau kontribusi spesifik dalam 12 bulan ke depan.',
    });
  }
  if (words < 130 || paragraphs.length < 3) {
    improvements.push({
      issue: 'Struktur esai belum mencapai 3 bagian utuh.',
      suggestion: 'Susun menjadi 3 paragraf: pemicu masalah, bukti aksi, dan rencana kontribusi.',
    });
  }

  return {
    score: overall,
    passed,
    summary: passed
      ? `Motivation letter kuat & selaras ${scholarship.name} (${overall}%).`
      : `Esai masih terlalu umum (${overall}%) — tajamkan cerita konkret, nilai beasiswa, dan rencana kontribusi.`,
    metrics: [
      { label: 'Struktur & Kekuatan Pembuka', score: structureScore },
      { label: 'Keselarasan Nilai Beasiswa', score: valuesScore },
      { label: 'Bukti Konkret & Rencana Aksi', score: specificityScore },
    ],
    strengths,
    improvements,
    evaluatedAt: getTodayIso(),
  };
}

export function buildInterviewQuestions(
  scholarship: Scholarship,
  profile: StudentProfile,
  evaluation: MatchEvaluation
): InterviewQuestion[] {
  const major = profile.major || 'bidang studimu';
  const orgRole = profile.organizations[0]
    ? `${profile.organizations[0].role} di ${profile.organizations[0].orgName}`
    : 'pengalaman kerja tim di kampus';
  const topGap = evaluation.criteria.find((c) => c.status !== 'MET');
  const coreVal1 = scholarship.coreValues[0];
  const coreVal2 = scholarship.coreValues[1] || scholarship.coreValues[0];

  return [
    {
      id: 'q1-motivation',
      index: 1,
      topic: 'Motivasi & Nilai Beasiswa',
      question: `Mengapa kamu memilih ${scholarship.name}, dan bagaimana latar belakangmu di ${major} sejalan dengan nilai "${coreVal1}"?`,
      sampleAnswer: `Saya tertarik mendaftar ${scholarship.name} karena ingin berkembang di luar kelas, terutama soal ${coreVal1.toLowerCase()}. Lewat pengalaman sebagai ${orgRole}, saya mulai belajar bekerja bersama teman-teman dan ingin mengasah diri lebih jauh.`,
      expectedKeywords: ['nilai', 'dampak', 'kontribusi', major.toLowerCase().split(' ')[0], scholarship.name.toLowerCase().split(' ')[0]],
    },
    {
      id: 'q2-experience',
      index: 2,
      topic: 'Pendalaman Pengalaman',
      question: `Di profilmu tertulis keterlibatan pada ${orgRole}. Ceritakan satu pencapaian yang paling berkesan beserta hasilnya.`,
      sampleAnswer: `Pengalaman yang paling berkesan adalah saat membantu menyusun acara seminar jurusan bersama tim divisi. Meski sempat kesulitan mencari pembicara dan membagi jadwal kuliah, kami berkoordinasi rutin hingga acara berjalan lancar dan diikuti mahasiswa baru.`,
      expectedKeywords: ['tim', 'hasil', 'dampak', 'berhasil', 'target'],
    },
    {
      id: 'q3-star-challenge',
      index: 3,
      topic: 'Situasional (STAR)',
      question: `Ceritakan momen ketika tim yang kamu ikuti mengalami kendala atau beda pendapat. Bagaimana kamu menyelesaikannya?`,
      sampleAnswer: `Pernah terjadi miskomunikasi jadwal antar-divisi menjelang acara kampus. Saya mengusulkan rapat singkat untuk menyamakan prioritas dan membagi ulang tugas yang tertunda. Akhirnya kegiatan selesai tepat waktu dan saya belajar pentingnya ${coreVal2.toLowerCase()}.`,
      expectedKeywords: ['diskusi', 'solusi', 'belajar', 'tanggung', 'hasil'],
    },
    {
      id: 'q4-contribution',
      index: 4,
      topic: 'Rencana Kontribusi',
      question: `Jika lolos ${scholarship.name}, kontribusi konkret apa yang ingin kamu jalankan dalam 12 bulan ke depan?`,
      sampleAnswer: `Ke depannya saya ingin memanfaatkan pembinaan ${scholarship.name} untuk membantu adik tingkat belajar bersama di jurusan, serta lebih aktif mengikuti kegiatan sosial yang bermanfaat bagi lingkungan sekitar.`,
      expectedKeywords: ['rencana', 'bulan', 'komunitas', 'kampus', 'dampak'],
    },
    {
      id: 'q5-gap-readiness',
      index: 5,
      topic: 'Kesiapan & Penutup',
      question: topGap
        ? `Di evaluasi profilmu masih ada catatan pada "${topGap.label}". Bagaimana rencanamu menutup celah tersebut?`
        : `Apa pembeda paling jujur yang membuat panelis layak memilihmu sebagai penerima ${scholarship.name}?`,
      sampleAnswer: topGap
        ? `Saya menyadari celah di ${topGap.label.toLowerCase()} dan sedang menyiapkannya bertahap sebelum tenggat. Saya sudah menyusun jadwal belajar rutin dan fokus memperbaiki poin tersebut supaya lebih siap bersaing.`
        : `Saya punya kemauan belajar yang konsisten dan siap terlibat aktif di komunitas ${scholarship.provider}. Meski pengalaman saya masih berkembang, saya berkomitmen menyelesaikan setiap amanah dengan sungguh-sungguh.`,
      expectedKeywords: ['strategi', 'konsisten', 'komitmen', 'persiapan', 'siap'],
    },
  ];
}

export function evaluateInterviewAnswer(
  question: InterviewQuestion,
  answerText: string
): { score: number; strength: string; tip: string } {
  const clean = answerText.trim();
  const words = clean ? clean.split(/\s+/).length : 0;
  const lower = clean.toLowerCase();

  const keywordHits = question.expectedKeywords.filter((k) => lower.includes(k)).length;
  const hasConcreteCue = /(\d+|semester|bulan|tim|proyek|komunitas|hasil|dampak|strategi)/i.test(clean);

  let score = 55;
  if (words >= 35) score += 18;
  else if (words >= 18) score += 10;
  else score -= 8;

  score += Math.min(18, keywordHits * 5);
  if (hasConcreteCue) score += 9;
  score = Math.min(96, Math.max(45, Math.round(score)));

  const strength =
    score >= 82
      ? 'Jawaban terstruktur, konkret, dan langsung menjawab inti pertanyaan panelis.'
      : 'Arah jawaban sudah relevan dengan topik pertanyaan wawancara.';

  const tip =
    words < 28
      ? 'Perluas jawaban dengan alur STAR (Situasi, Tugas, Aksi, Hasil) sekitar 3–4 kalimat agar lebih meyakinkan.'
      : !hasConcreteCue
      ? 'Tambahkan satu contoh angka atau kejadian spesifik dari pengalaman kuliah/organisasimu.'
      : 'Pertahankan intonasi tenang dan tegaskan kembali keterkaitan jawaban dengan misi penyelenggara.';

  return { score, strength, tip };
}

export function getProactiveMentorGreeting(
  pathname: string,
  profile: StudentProfile,
  scholarship?: Scholarship,
  evaluation?: MatchEvaluation,
  targetCount?: number
): { opener: string; quickPrompts: string[] } {
  const firstName = profile.fullName ? profile.fullName.split(' ')[0] : 'Teman';

  if (scholarship && pathname.includes('/cv-review')) {
    return {
      opener: `Halo ${firstName}, lagi rapikan CV untuk ${scholarship.name}? Pastikan 3 pengalaman teratasmu punya angka dampak yang jelas dan nyambung dengan nilai "${scholarship.coreValues[0]}".`,
      quickPrompts: [
        `Kata kunci apa yang paling dicari ${scholarship.name}?`,
        'Gimana cara ubah tugas organisasi jadi angka dampak?',
        'Apakah CV buat beasiswa harus 1 halaman saja?',
      ],
    };
  }

  if (scholarship && pathname.includes('/motivation-letter')) {
    return {
      opener: `Halo ${firstName}, untuk Motivation Letter ${scholarship.name}, hindari pembuka yang terlalu umum soal butuh dana. Mulai dari masalah nyata yang pernah kamu lihat di ${profile.major || 'jurusanmu'}, lalu kaitkan dengan misi ${scholarship.provider}.`,
      quickPrompts: [
        'Struktur 3 paragraf esai yang enak dibaca seperti apa?',
        `Cara mengaitkan jurusan ${profile.major || 'S1'} ke ${scholarship.name}?`,
        'Kesalahan umum apa yang sering bikin esai kurang kuat?',
      ],
    };
  }

  if (scholarship && pathname.includes('/wawancara')) {
    return {
      opener: `Halo ${firstName}, di wawancara ${scholarship.name} panelis biasanya mengecek kecocokan antara profil dan ceritamu. Pakai pola STAR (Situasi–Tugas–Aksi–Hasil) sekitar 60–90 detik per jawaban biar tetap fokus.`,
      quickPrompts: [
        'Cara jawab pertanyaan soal kekurangan di profil?',
        'Tips biar nggak gugup waktu latihan mode suara?',
        `Pertanyaan apa yang sering bikin pelamar ${scholarship.name} ragu?`,
      ],
    };
  }

  if (scholarship && evaluation) {
    const gap = evaluation.criteria.find((c) => c.status !== 'MET');
    return {
      opener: gap
        ? `Halo ${firstName}, kecocokanmu untuk ${scholarship.name} sekarang di ${evaluation.score}%. Fokus terdekatmu bereskan bagian "${gap.label}" sambil nyicil draf CV dan esai.`
        : `Halo ${firstName}, profilmu sudah kuat banget untuk ${scholarship.name} (${evaluation.score}%). Tinggal poles CV, esai, dan latihan wawancara sampai siap daftar.`,
      quickPrompts: [
        `Minggu ini enaknya mulai dari mana untuk ${scholarship.name}?`,
        'Gimana cara minta surat rekomendasi ke dosen?',
        'Cara bagi waktu kalau ngejar 2 beasiswa sekaligus?',
      ],
    };
  }

  if (targetCount === 0) {
    return {
      opener: `Halo ${firstName}, kamu belum pilih beasiswa target. Yuk pilih 1–2 program dulu di halaman Rekomendasi supaya checklist, review CV & esai, sampai latihan wawancaranya langsung aktif.`,
      quickPrompts: [
        'Gimana cara pilih 2 target beasiswa paling pas buatku?',
        'Beasiswa mana yang paling realistis buat profilku sekarang?',
        'Apa aja yang kebuka setelah aku pilih target?',
      ],
    };
  }

  return {
    opener: `Halo ${firstName}, aku AI Mentor Beasiswaku. Aku sudah lihat profil ${profile.major || 'S1'} (Semester ${profile.semester}, IPK ${profile.gpa?.toFixed(2) ?? '-'}) milikmu dan siap bantu dari pilih target sampai rapikan berkas.`,
    quickPrompts: [
      'Beasiswa mana yang paling realistis buat profilku sekarang?',
      'Strateginya gimana kalau sertifikat bahasa belum ada?',
      'Apa bedanya CV ATS dengan CV biasa untuk beasiswa?',
    ],
  };
}

export function generateMentorReply(
  userQuestion: string,
  profile: StudentProfile,
  scholarship?: Scholarship,
  evaluation?: MatchEvaluation
): string {
  const q = userQuestion.toLowerCase();
  const name = scholarship?.name ?? 'beasiswa targetmu';
  const val1 = scholarship?.coreValues[0] ?? 'kepemimpinan dan dampak sosial';
  const val2 = scholarship?.coreValues[1] ?? 'konsistensi akademik';

  if (/(rekomendasi|dosen|surat)/i.test(q)) {
    return `Untuk surat rekomendasi ${name}, hubungi dosen wali atau pembina organisasi minimal 3 minggu sebelum deadline. Kirimkan ringkasan 1 halaman berisi CV terbarumu, 3 pencapaian utama di ${profile.major || 'kuliah'}, dan nilai inti ${name} (${val1}) biar dosen lebih mudah menulis rekomendasi yang spesifik, bukan template umum.`;
  }

  if (/(cv|ats|halaman|angka|dampak)/i.test(q)) {
    return `Untuk mahasiswa S1, CV ATS paling ideal cukup 1 halaman rapi tanpa desain yang ramai. Ubah setiap poin pengalaman ke pola [Kata Kerja Aktif] + [Angka/Skala] + [Hasil]. Khusus ${name}, taruh pengalaman yang paling mencerminkan "${val1}" di bagian atas biar langsung terlihat dalam 15 detik pertama.`;
  }

  if (/(esai|essay|motlet|motivation|paragraf|nulis)/i.test(q)) {
    return `Pakai alur 3 bagian sederhana untuk Motivation Letter ${name}: (1) pengalaman nyata di ${profile.major || 'kampus'} yang memicu kepedulianmu, (2) bukti aksi terukur yang nyambung dengan nilai "${val1}" dan "${val2}", lalu (3) rencana kontribusimu dalam 12 bulan setelah menerima beasiswa. Hindari kalimat klise yang bisa dipakai pelamar mana saja.`;
  }

  if (/(wawancara|interview|gugup|suara|jebakan|star|ragu)/i.test(q)) {
    return `Kunci wawancara ${name} itu jujur dan runtut. Untuk pertanyaan pengalaman, pakai pola STAR (1 kalimat Situasi, 1 kalimat Tugas, 2 kalimat Aksimu, 1 kalimat Hasil). Kalau ditanya soal kekurangan di profil, akui saja dengan tenang lalu ceritakan langkah konkret yang lagi kamu kerjakan untuk menutupnya.`;
  }

  if (/(bahasa|ielts|toefl|duolingo|inggris)/i.test(q)) {
    return `Kalau kamu mengincar program luar negeri seperti IISMA atau Global UGRAD, pasang jadwal tes bahasa minimal 45 hari sebelum deadline. Khusus IISMA, TOEFL ITP tidak berlaku—opsi paling cepat dan terjangkau biasanya Duolingo English Test (minimal 100) atau IELTS Academic (minimal 6.0).`;
  }

  if (/(gap|kurang|ipk|semester|realistis|cocok|pilih|target|tentukan)/i.test(q)) {
    const gap = evaluation?.criteria.find((c) => c.status !== 'MET');
    if (gap) {
      return `Dari cek profilmu di ${name}, catatan terbesarnya ada di "${gap.label}" (${gap.explanation}). Saranku: ${gap.gapAction || 'jadikan ini prioritas pertama di Checklist & Timeline'}. Sambil menutup bagian itu, pasangkan dengan 1 target lain yang skor kecocokannya sudah di atas 80% biar peluangmu tetap aman.`;
    }
    return `Cara paling aman buat 2 slot target: pilih 1 beasiswa dengan kecocokan tertinggi (≥ 85%) sebagai prioritas utama, lalu 1 program pembanding yang deadlinenya nggak mepet biar persiapan CV, esai, dan wawancara nggak numpuk di minggu yang sama.`;
  }

  return `Untuk ${name}, fokus utamanya menyelaraskan cerita profil ${profile.major || 'S1'} (Semester ${profile.semester}) dengan dua nilai intinya: "${val1}" dan "${val2}". Mulai dari bereskan checklist syarat dulu, lalu cek CV dan motivation letter sampai skornya lewat 80%. Ada bagian tertentu yang mau kita bahas lebih detail?`;
}
