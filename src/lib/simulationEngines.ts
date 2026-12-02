import {
  DocumentReviewResult,
  InterviewQuestion,
  MatchEvaluation,
  Scholarship,
  StudentProfile,
} from '@/types/beasiswaku';
import { getTodayIso } from '@/lib/dateUtils';

export function evaluateCvDraft(
  draft: string,
  scholarship: Scholarship,
  profile: StudentProfile
): DocumentReviewResult {
  const clean = draft.trim();
  const words = clean ? clean.split(/\s+/).length : 0;
  const lower = clean.toLowerCase();

  // 1. Keterbacaan ATS & Struktur
  const hasSections =
    /(pengalaman|experience|organisasi|prestasi|achievement|pendidikan|education|riset|research)/i.test(clean);
  const hasBullets = /(^|\n)\s*[-•]/m.test(clean);
  const atsScore = Math.min(
    96,
    Math.round(
      (words >= 95 ? 45 : Math.min(40, (words / 95) * 45)) +
        (hasSections ? 28 : 10) +
        (hasBullets ? 20 : 6)
    )
  );

  // 2. Kuantifikasi Dampak (angka, %, jumlah orang/proyek)
  const metricMatches = clean.match(/\b\d+(\.\d+)?(%|\+| orang| siswa| mahasiswa| peserta| desa| umkm| anggota| pengurus| keluarga| bibit| bulan| tahun| paper| proyek| divisi| kampus)?\b/gi) || [];
  const uniqueMetrics = new Set(metricMatches.map((m) => m.toLowerCase())).size;
  const impactScore = Math.min(95, Math.round(32 + Math.min(uniqueMetrics, 9) * 7));

  // 3. Kesesuaian Nilai Beasiswa (Core Values)
  const valueKeywords = [
    ...scholarship.coreValues.join(' ').toLowerCase().split(/[\s,/()-]+/),
    scholarship.name.toLowerCase().split(' ')[0],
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
    'diplomasi',
    'diplomacy',
    'keberlanjutan',
    'sustainab',
  ].filter((w) => w.length >= 4);

  const matchedValues = Array.from(new Set(valueKeywords.filter((kw) => lower.includes(kw))));
  const valuesScore = Math.min(96, Math.round(35 + Math.min(matchedValues.length, 8) * 7.5));

  const overall = Math.round(atsScore * 0.35 + impactScore * 0.35 + valuesScore * 0.3);
  const passed = overall >= 80;

  const strengths: string[] = [];
  if (hasSections && hasBullets) {
    strengths.push('Struktur CV sudah mudah dipindai mesin ATS dengan pembagian seksi dan poin pencapaian.');
  }
  if (uniqueMetrics >= 5) {
    strengths.push('Pencapaian dilengkapi angka kuantitatif yang membuktikan skala dampak secara objektif.');
  }
  if (matchedValues.length >= 4) {
    strengths.push(`Narasi pengalaman sudah selaras dengan nilai inti ${scholarship.name} (${scholarship.coreValues[0]}).`);
  }
  if (profile.gpa && clean.includes(profile.gpa.toFixed(2))) {
    strengths.push(`Mencantumkan capaian akademik IPK ${profile.gpa.toFixed(2)} secara transparan.`);
  }
  if (strengths.length === 0) {
    strengths.push('Identitas dasar mahasiswa S1 sudah tercantum sebagai fondasi awal penyusunan CV.');
  }

  const improvements: Array<{ issue: string; suggestion: string }> = [];
  if (words < 90) {
    improvements.push({
      issue: 'Isi CV masih terlalu singkat dan deskriptif umum.',
      suggestion: `Jabarkan 2–3 pengalaman paling relevan dari profil ${profile.major || 'S1'} dengan pola Aksi + Skala + Hasil.`,
    });
  }
  if (uniqueMetrics < 5) {
    improvements.push({
      issue: 'Minim angka atau indikator dampak terukur.',
      suggestion: 'Ubah kalimat umum seperti "membantu kegiatan kampus" menjadi "mengoordinasikan 30 relawan untuk 120 peserta hingga menaikkan partisipasi 29%".',
    });
  }
  if (valuesScore < 78) {
    improvements.push({
      issue: `Belum cukup menonjolkan kata kunci nilai inti ${scholarship.name}.`,
      suggestion: `Sisipkan bukti nyata yang berkaitan langsung dengan "${scholarship.coreValues[0]}" dan "${scholarship.coreValues[1] || scholarship.coreValues[0]}".`,
    });
  }
  if (!hasBullets) {
    improvements.push({
      issue: 'Format paragraf menyulitkan penilai membaca poin capaian dalam 15 detik.',
      suggestion: 'Gunakan poin ringkas berawalan kata kerja aktif (Memimpin, Merancang, Menginisiasi, Mengembangkan).',
    });
  }

  return {
    score: overall,
    passed,
    summary: passed
      ? `CV sudah kuat untuk ${scholarship.name} (${overall}%). Struktur ATS rapi, berdampak terukur, dan selaras nilai penyelenggara.`
      : `CV masih perlu penajaman (${overall}%). Tingkatkan angka dampak dan keselarasan nilai ${scholarship.name} hingga ≥ 80%.`,
    metrics: [
      { label: 'Keterbacaan Struktur ATS', score: atsScore },
      { label: 'Kuantifikasi Dampak & Hasil', score: impactScore },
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

  // 1. Struktur Naratif (Hook -> Bukti -> Rencana Kontribusi)
  const structureScore = Math.min(
    96,
    Math.round(
      (paragraphs.length >= 3 ? 45 : paragraphs.length * 16) +
        (words >= 140 ? 48 : Math.min(44, (words / 140) * 48))
    )
  );

  // 2. Keselarasan Core Values Beasiswa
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
    'inovasi',
    'innovation',
    'keberlanjutan',
    'sustainability',
    'kolaborasi',
    'collaboration',
  ]
    .filter((w) => w.length >= 4)
    .filter((kw) => lower.includes(kw));

  const uniqueHits = new Set(valueHits).size;
  const valuesScore = Math.min(
    96,
    Math.round((mentionsScholarship ? 28 : 10) + Math.min(uniqueHits, 9) * 7.5)
  );

  // 3. Spesifisitas Bukti & Rencana Pasca-Beasiswa
  const hasNumbers = (clean.match(/\b\d+/g) || []).length >= 2;
  const hasFuturePlan = /(berencana|menargetkan|ingin|plan|aim|upon returning|ke depan|pasca|setelah)/i.test(clean);
  const specificityScore = Math.min(
    95,
    Math.round(35 + (hasNumbers ? 30 : 8) + (hasFuturePlan ? 28 : 8))
  );

  const overall = Math.round(structureScore * 0.35 + valuesScore * 0.35 + specificityScore * 0.3);
  const passed = overall >= 80;

  const strengths: string[] = [];
  if (paragraphs.length >= 3) {
    strengths.push('Alur esai terstruktur jelas: pembuka pengalaman nyata, bukti rekam jejak, hingga rencana kontribusi.');
  }
  if (mentionsScholarship && uniqueHits >= 4) {
    strengths.push(`Menautkan motivasi secara spesifik pada misi dan nilai ${scholarship.name}.`);
  }
  if (hasNumbers && hasFuturePlan) {
    strengths.push('Argumen diperkuat bukti konkret terukur serta rencana kontribusi pasca-beasiswa yang jelas.');
  }
  if (strengths.length === 0) {
    strengths.push('Niat mendaftar sudah dinyatakan secara langsung dan jujur.');
  }

  const improvements: Array<{ issue: string; suggestion: string }> = [];
  if (words < 130 || paragraphs.length < 3) {
    improvements.push({
      issue: 'Esai masih terlalu singkat dan belum membangun narasi 3 bagian yang utuh.',
      suggestion: 'Bagi esai minimal 3 paragraf: (1) momen pemicu/masalah nyata, (2) bukti aksi dari profilmu, (3) rencana kontribusi bersama beasiswa ini.',
    });
  }
  if (!hasNumbers) {
    improvements.push({
      issue: 'Klaim pengalaman masih terasa umum tanpa bukti konkret.',
      suggestion: `Sertakan skala nyata dari aktivitas ${profile.major || 'kuliah'} atau organisasimu (misal jumlah peserta, desa binaan, atau persentase capaian).`,
    });
  }
  if (valuesScore < 78) {
    improvements.push({
      issue: `Keterkaitan dengan nilai khas ${scholarship.name} masih lemah.`,
      suggestion: `Jelaskan bagaimana program ini melengkapi visimu pada aspek "${scholarship.coreValues[0]}" dan "${scholarship.coreValues[1] || scholarship.coreValues[0]}", bukan sekadar kebutuhan dana.`,
    });
  }
  if (!hasFuturePlan) {
    improvements.push({
      issue: 'Belum ada rencana aksi konkret setelah menerima beasiswa.',
      suggestion: 'Tutup paragraf terakhir dengan 1 proyek atau kontribusi terukur yang akan kamu jalankan dalam 12 bulan ke depan.',
    });
  }

  return {
    score: overall,
    passed,
    summary: passed
      ? `Motivation letter sudah tajam dan selaras nilai ${scholarship.name} (${overall}%). Memenuhi ambang siap mendaftar.`
      : `Motivation letter masih generik (${overall}%). Perkuat cerita konkret dan keselarasan nilai penyelenggara hingga ≥ 80%.`,
    metrics: [
      { label: 'Struktur Alur & Keterbacaan', score: structureScore },
      { label: 'Keselarasan Nilai Beasiswa', score: valuesScore },
      { label: 'Bukti Konkret & Rencana Kontribusi', score: specificityScore },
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
      topic: 'Motivasi & Keselarasan Nilai',
      question: `Mengapa kamu memilih ${scholarship.name}, dan bagaimana latar belakangmu di ${major} sejalan dengan nilai "${coreVal1}" dari ${scholarship.provider}?`,
      sampleAnswer: `Saya memilih ${scholarship.name} karena program ini tidak hanya mendukung studi S1 saya di ${major}, tetapi juga menekankan ${coreVal1.toLowerCase()}. Selama ini saya mempraktikkannya lewat ${orgRole}, di mana saya belajar mengubah pengetahuan akademik menjadi dampak langsung bagi sekitar. Bersama pembinaan ${scholarship.provider}, saya ingin memperluas dampak tersebut secara lebih terstruktur.`,
      expectedKeywords: ['nilai', 'dampak', 'kontribusi', major.toLowerCase().split(' ')[0], scholarship.name.toLowerCase().split(' ')[0]],
    },
    {
      id: 'q2-experience',
      index: 2,
      topic: 'Pendalaman Profil & Pengalaman',
      question: `Di profilmu tertulis keterlibatan pada ${orgRole}${profile.hasResearchOrPublication ? ' serta pengalaman riset' : ''}. Ceritakan satu pencapaian yang paling membanggakan beserta ukuran dampaknya.`,
      sampleAnswer: `Pencapaian yang paling berkesan adalah ketika saya memimpin inisiatif bersama tim lintas anggota untuk menyelesaikan masalah nyata di lingkungan kampus dan masyarakat sekitar. Kami memulai dari pemetaan kebutuhan, membagi target mingguan yang jelas, dan berhasil meningkatkan partisipasi serta hasil program secara terukur lebih dari 25% dalam satu semester.`,
      expectedKeywords: ['tim', 'hasil', 'dampak', 'berhasil', 'target'],
    },
    {
      id: 'q3-star-challenge',
      index: 3,
      topic: 'Situasional (STAR Method)',
      question: `Ceritakan momen ketika proyek atau tim yang kamu jalani mengalami kegagalan atau konflik. Bagaimana kamu menanganinya dan pelajaran apa yang kamu bawa untuk nilai "${coreVal2}"?`,
      sampleAnswer: `Saat menjalankan program kerja dengan sumber daya terbatas, sempat terjadi perbedaan prioritas antar-divisi yang menghambat jadwal. Saya mengambil inisiatif mengadakan diskusi terbuka untuk menyamakan tujuan utama, membagi ulang peran berdasarkan kekuatan tiap anggota, dan menetapkan evaluasi singkat mingguan. Hasilnya program selesai tepat waktu, dan saya belajar bahwa ${coreVal2.toLowerCase()} dimulai dari kemauan mendengar.`,
      expectedKeywords: ['diskusi', 'solusi', 'belajar', 'tanggung', 'hasil'],
    },
    {
      id: 'q4-contribution',
      index: 4,
      topic: 'Rencana Kontribusi Pasca-Beasiswa',
      question: `Jika dinyatakan lolos ${scholarship.name}, kontribusi konkret apa yang akan kamu jalankan dalam 12 bulan ke depan di kampus maupun masyarakat?`,
      sampleAnswer: `Dalam 12 bulan ke depan saya memiliki dua rencana terukur: pertama, menerapkan pembinaan dan jejaring ${scholarship.name} untuk menginisiasi kelas pendampingan mahasiswa baru di ${major}; kedua, menjalankan proyek pengabdian masyarakat berbasis keilmuan saya dengan target minimal 3 komunitas binaan serta evaluasi dampak setiap kuartal.`,
      expectedKeywords: ['rencana', 'bulan', 'komunitas', 'kampus', 'dampak'],
    },
    {
      id: 'q5-gap-readiness',
      index: 5,
      topic: 'Klarifikasi Kesiapan & Penutup',
      question: topGap
        ? `Kami melihat pada evaluasi profilmu masih ada catatan pada aspek "${topGap.label}". Bagaimana strategimu menutup celah tersebut agar siap bersaing dengan kandidat lain?`
        : `Banyak kandidat memiliki IPK tinggi dan pengalaman serupa. Apa pembeda paling jujur yang membuat panelis layak memilihmu sebagai penerima ${scholarship.name}?`,
      sampleAnswer: topGap
        ? `Saya menyadari celah pada ${topGap.label.toLowerCase()} dan sudah memasukkannya ke jadwal persiapan prioritas jauh sebelum deadline. Saya menyiapkan langkah konkret setiap pekan untuk melengkapi syarat tersebut sekaligus membuktikan konsistensi akademik dan komitmen aksi nyata saya.`
        : `Pembeda utama saya adalah konsistensi antara apa yang saya pelajari di ${major} dan tindakan nyata yang sudah saya jalankan bahkan sebelum mendaftar beasiswa. Saya datang bukan hanya untuk menerima manfaat, melainkan membawa rekam jejak kerja nyata dan semangat kolaborasi jangka panjang bersama ekosistem ${scholarship.provider}.`,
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
