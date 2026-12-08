import {
  ChecklistItemDef,
  CriteriaEvaluation,
  MatchEvaluation,
  Scholarship,
  StudentProfile,
} from '@/types/beasiswaku';

function evaluateEnglish(profile: StudentProfile, scholarship: Scholarship): {
  criterion: CriteriaEvaluation;
  points: number; // out of 15
  hardUnmet: boolean;
} {
  const req = scholarship.requirements.englishRequirement;
  if (!req.required) {
    if (profile.englishTestType !== 'NONE' && profile.englishScore) {
      return {
        criterion: {
          id: 'english',
          label: 'Kemampuan Bahasa Inggris',
          status: 'MET',
          explanation: `Nilai tambah kuat (${profile.englishTestType.replace('_', ' ')} ${profile.englishScore}).`,
        },
        points: 15,
        hardUnmet: false,
      };
    }
    return {
      criterion: {
        id: 'english',
        label: 'Kemampuan Bahasa Inggris',
        status: 'MET',
        explanation: 'Tidak diwajibkan sebagai syarat mutlak pada program ini.',
      },
      points: 13,
      hardUnmet: false,
    };
  }

  // English is required
  if (profile.englishTestType === 'NONE' || profile.englishScore === null) {
    return {
      criterion: {
        id: 'english',
        label: 'Sertifikat Bahasa Inggris',
        status: 'UNKNOWN',
        explanation: `Belum bisa dinilai — belum ada skor tes di profil (${req.label}).`,
        gapAction: `Ambil tes bahasa Inggris resmi (${req.label}) sebelum batas pendaftaran.`,
      },
      points: 3,
      hardUnmet: false,
    };
  }

  const score = profile.englishScore;
  const type = profile.englishTestType;

  // IISMA strictly rejects TOEFL ITP
  if (scholarship.id === 'iisma' && type === 'TOEFL_ITP') {
    return {
      criterion: {
        id: 'english',
        label: 'Sertifikat Bahasa Inggris',
        status: 'PARTIAL',
        explanation: `Skor TOEFL ITP ${score} menunjukkan dasar kuat, namun IISMA mewajibkan IELTS ≥ 6.0 / TOEFL iBT ≥ 78 / Duolingo ≥ 100.`,
        gapAction: 'Ikuti tes IELTS, TOEFL iBT, atau Duolingo English Test (minimal 100) untuk menggantikan TOEFL ITP.',
      },
      points: 9,
      hardUnmet: false,
    };
  }

  let met = false;
  let near = false;
  if (type === 'IELTS') {
    const min = req.minIelts ?? 6.0;
    met = score >= min;
    near = score >= min - 0.5;
  } else if (type === 'TOEFL_IBT') {
    const min = req.minToeflIbt ?? 75;
    met = score >= min;
    near = score >= min - 10;
  } else if (type === 'DUOLINGO') {
    const min = req.minDuolingo ?? 100;
    met = score >= min;
    near = score >= min - 15;
  } else if (type === 'TOEFL_ITP') {
    const min = req.minToeflItp ?? 500;
    met = score >= min;
    near = score >= min - 30;
  }

  if (met) {
    return {
      criterion: {
        id: 'english',
        label: 'Sertifikat Bahasa Inggris',
        status: 'MET',
        explanation: `Memenuhi syarat (${type.replace('_', ' ')} ${score}).`,
      },
      points: 15,
      hardUnmet: false,
    };
  }

  if (near) {
    return {
      criterion: {
        id: 'english',
        label: 'Sertifikat Bahasa Inggris',
        status: 'PARTIAL',
        explanation: `Skor ${type.replace('_', ' ')} ${score} mendekati batas (${req.label}).`,
        gapAction: `Tingkatkan skor bahasa Inggris agar memenuhi ambang (${req.label}).`,
      },
      points: 9,
      hardUnmet: false,
    };
  }

  return {
    criterion: {
      id: 'english',
      label: 'Sertifikat Bahasa Inggris',
      status: 'UNMET',
      explanation: `Skor ${type.replace('_', ' ')} ${score} masih di bawah ambang (${req.label}).`,
      gapAction: `Siapkan tes ulang bahasa Inggris hingga mencapai ${req.label}.`,
    },
    points: 4,
    hardUnmet: false,
  };
}

export function evaluateScholarshipMatch(
  profile: StudentProfile,
  scholarship: Scholarship
): MatchEvaluation {
  const req = scholarship.requirements;
  const criteria: CriteriaEvaluation[] = [];
  let totalPoints = 0;
  let hasHardUnmet = false;

  // 1. IPK (24 poin)
  if (profile.gpa === null || Number.isNaN(profile.gpa)) {
    criteria.push({
      id: 'gpa',
      label: `IPK Minimal ${req.minGpa.toFixed(2)}`,
      status: 'UNKNOWN',
      explanation: 'Belum bisa dinilai — IPK belum diisi di profil.',
      gapAction: 'Lengkapi data IPK terbaru dan siapkan transkrip nilai resmi fakultas.',
    });
    totalPoints += 9;
  } else if (profile.gpa >= req.minGpa) {
    const margin = profile.gpa - req.minGpa;
    criteria.push({
      id: 'gpa',
      label: `IPK Minimal ${req.minGpa.toFixed(2)}`,
      status: 'MET',
      explanation:
        margin >= 0.3
          ? `IPK ${profile.gpa.toFixed(2)} melampaui batas minimum secara kompetitif.`
          : `IPK ${profile.gpa.toFixed(2)} memenuhi batas minimum.`,
    });
    totalPoints += margin >= 0.45 ? 24 : margin >= 0.2 ? 22 : 19;
  } else if (req.minGpa - profile.gpa <= 0.15) {
    criteria.push({
      id: 'gpa',
      label: `IPK Minimal ${req.minGpa.toFixed(2)}`,
      status: 'PARTIAL',
      explanation: `IPK ${profile.gpa.toFixed(2)} sedikit di bawah batas (${req.minGpa.toFixed(2)}); masih bisa dikejar di semester berjalan.`,
      gapAction: `Targetkan kenaikan IP semester ini agar IPK kumulatif mencapai ≥ ${req.minGpa.toFixed(2)}.`,
    });
    totalPoints += 11;
  } else {
    criteria.push({
      id: 'gpa',
      label: `IPK Minimal ${req.minGpa.toFixed(2)}`,
      status: 'UNMET',
      explanation: `IPK ${profile.gpa.toFixed(2)} belum mencapai syarat minimum ${req.minGpa.toFixed(2)}.`,
      gapAction: `Perbaiki capaian IPK menuju minimal ${req.minGpa.toFixed(2)} sebelum siklus pendaftaran berikutnya.`,
    });
    totalPoints += 4;
    hasHardUnmet = true;
  }

  // 2. Semester S1 Aktif (18 poin)
  const minSem = Math.min(...req.allowedSemesters);
  const maxSem = Math.max(...req.allowedSemesters);
  const semRangeText = minSem === maxSem ? `Semester ${minSem}` : `Semester ${minSem}–${maxSem}`;

  if (req.allowedSemesters.includes(profile.semester)) {
    const exactSingleBonus = req.allowedSemesters.length === 1 ? 18 : 17;
    criteria.push({
      id: 'semester',
      label: `Jenjang ${semRangeText}`,
      status: 'MET',
      explanation: `Posisi Semester ${profile.semester} berada tepat pada rentang pendaftaran.`,
    });
    totalPoints += exactSingleBonus;
  } else if (profile.semester === minSem - 1) {
    criteria.push({
      id: 'semester',
      label: `Jenjang ${semRangeText}`,
      status: 'PARTIAL',
      explanation: `Saat ini Semester ${profile.semester}; ideal untuk mulai mencicil persiapan menuju Semester ${minSem}.`,
      gapAction: `Susun rencana persiapan dini untuk pembukaan siklus saat masuk Semester ${minSem}.`,
    });
    totalPoints += 11;
  } else {
    criteria.push({
      id: 'semester',
      label: `Jenjang ${semRangeText}`,
      status: 'UNMET',
      explanation: `Saat ini Semester ${profile.semester}, di luar rentang syarat (${semRangeText}).`,
      gapAction: `Cek ketentuan pengecualian semester pada buku panduan resmi ${scholarship.name}.`,
    });
    totalPoints += 3;
    hasHardUnmet = true;
  }

  // 3. Bidang Studi & Preferensi Cakupan (14 poin)
  const clusterOk =
    req.allowedClusters === 'SEMUA' || req.allowedClusters.includes(profile.facultyCluster);
  const scopeOk =
    profile.preferredScope === 'SEMUA' || profile.preferredScope === scholarship.scope;

  if (clusterOk) {
    criteria.push({
      id: 'cluster',
      label: 'Bidang Studi S1',
      status: 'MET',
      explanation: `Jurusan ${profile.major || profile.facultyCluster} memenuhi syarat rumpun ilmu.`,
    });
    totalPoints += scopeOk ? 14 : 6;
  } else {
    criteria.push({
      id: 'cluster',
      label: 'Bidang Studi S1',
      status: 'UNMET',
      explanation: `Rumpun ${profile.facultyCluster} di luar prioritas bidang program ini.`,
    });
    totalPoints += 4;
    hasHardUnmet = true;
  }

  if (!scopeOk) {
    criteria.push({
      id: 'scope',
      label: 'Cakupan Wilayah',
      status: 'UNMET',
      explanation:
        profile.preferredScope === 'DALAM_NEGERI'
          ? 'Program luar negeri — di luar preferensi Dalam Negeri Saja di profilmu.'
          : 'Program dalam negeri — di luar preferensi Luar Negeri Saja di profilmu.',
      gapAction: 'Ubah Preferensi Cakupan di halaman Profil jika ingin membuka peluang wilayah ini.',
    });
    hasHardUnmet = true;
  }

  // 4. Bahasa Inggris (15 poin — skor penuh untuk beasiswa LN yang menuntut sertifikat)
  const eng = evaluateEnglish(profile, scholarship);
  criteria.push(eng.criterion);
  if (!req.englishRequirement.required && profile.englishTestType !== 'NONE') {
    totalPoints += 12;
  } else if (!req.englishRequirement.required) {
    totalPoints += 11;
  } else {
    totalPoints += eng.points;
  }
  if (eng.hardUnmet) hasHardUnmet = true;

  // 5. Kesesuaian Finansial (10 poin)
  if (req.financialNeedRequired === 'WAJIB_FINANSIAL') {
    if (profile.financialNeedLevel === null) {
      criteria.push({
        id: 'financial',
        label: 'Kriteria Dukungan Finansial',
        status: 'UNKNOWN',
        explanation: 'Belum bisa dinilai — kondisi finansial belum diisi di profil.',
        gapAction: 'Lengkapi data kondisi ekonomi & siapkan SKTM/slip gaji orang tua.',
      });
      totalPoints += 4;
    } else if (profile.financialNeedLevel === 'TINGGI' || profile.hasKipKOrSktm) {
      criteria.push({
        id: 'financial',
        label: 'Kriteria Dukungan Finansial',
        status: 'MET',
        explanation: 'Sesuai prioritas bantuan ekonomi / kepemilikan dokumen dukungan finansial.',
      });
      totalPoints += 10;
    } else {
      criteria.push({
        id: 'financial',
        label: 'Kriteria Dukungan Finansial',
        status: 'UNMET',
        explanation: 'Program ini memprioritaskan mahasiswa dengan kebutuhan dukungan finansial tinggi.',
        gapAction: 'Siapkan surat penjelasan kondisi ekonomi keluarga bila tetap ingin melamar.',
      });
      totalPoints += 2;
      hasHardUnmet = true;
    }
  } else {
    totalPoints += profile.financialNeedLevel === 'TINGGI' && scholarship.benefitCategories.includes('UKT') ? 10 : 8;
  }

  // 6. Portofolio & Core Values (19 poin — pembeda utama kecocokan nilai penyelenggara)
  const hasLeadership = profile.organizations.some((o) => o.isLeadership);
  const hasOrg = profile.organizations.length > 0;
  const hasNationalAch = profile.achievements.some(
    (a) => a.level === 'Nasional' || a.level === 'Internasional'
  );
  const hasAnyAch = profile.achievements.length > 0;
  const hasResearch = profile.hasResearchOrPublication;
  const volLower = profile.volunteeringSummary.toLowerCase();
  const hasDeepCommunity =
    volLower.includes('desa') ||
    volLower.includes('lingkungan') ||
    volLower.includes('penghijauan') ||
    volLower.includes('literasi');
  const hasVolunteer = profile.volunteeringSummary.trim().length > 12;

  if (req.portfolioFocus === 'KEPEMIMPINAN') {
    if (hasLeadership) {
      criteria.push({
        id: 'portfolio',
        label: 'Rekam Jejak Kepemimpinan',
        status: 'MET',
        explanation: `Peran ${profile.organizations[0]?.role} sejalan dengan nilai kepemimpinan utama beasiswa.`,
      });
      totalPoints += 19;
    } else if (hasOrg) {
      criteria.push({
        id: 'portfolio',
        label: 'Rekam Jejak Kepemimpinan',
        status: 'PARTIAL',
        explanation: 'Sudah aktif berorganisasi, namun belum menonjolkan peran kepemimpinan inti.',
        gapAction: 'Tonjolkan inisiatif memimpin sub-proyek atau kepanitiaan pada CV dan motivation letter.',
      });
      totalPoints += 11;
    } else {
      criteria.push({
        id: 'portfolio',
        label: 'Rekam Jejak Kepemimpinan',
        status: 'PARTIAL',
        explanation: 'Belum ada pengalaman organisasi yang tercatat di profil.',
        gapAction: 'Tambahkan pengalaman kepanitiaan atau proyek tim kampus ke profil & CV.',
      });
      totalPoints += 6;
    }
  } else if (req.portfolioFocus === 'RISET_PRESTASI') {
    if (hasResearch && hasNationalAch) {
      criteria.push({
        id: 'portfolio',
        label: 'Prestasi & Riset',
        status: 'MET',
        explanation: 'Kombinasi riset aktif dan prestasi nasional sangat kompetitif untuk seleksi berkas.',
      });
      totalPoints += scholarship.scope === 'LUAR_NEGERI' ? 19 : 17;
    } else if (hasResearch || hasNationalAch || hasAnyAch) {
      criteria.push({
        id: 'portfolio',
        label: 'Prestasi & Riset',
        status: 'PARTIAL',
        explanation: 'Memiliki modal prestasi/riset dasar; perkuat kuantifikasi dampak di CV dan esai.',
        gapAction: 'Uraikan capaian proyek akademik atau karya tulis secara terukur pada CV & esai.',
      });
      totalPoints += 11;
    } else {
      criteria.push({
        id: 'portfolio',
        label: 'Prestasi & Riset',
        status: 'PARTIAL',
        explanation: 'Belum tercatat prestasi lomba atau proyek riset pada profil.',
        gapAction: 'Masukkan karya ilmiah mata kuliah atau proyek unggulan sebagai bukti kompetensi akademik.',
      });
      totalPoints += 6;
    }
  } else if (req.portfolioFocus === 'SOSIAL_LINGKUNGAN') {
    if (hasDeepCommunity && (hasLeadership || profile.financialNeedLevel === 'TINGGI')) {
      criteria.push({
        id: 'portfolio',
        label: 'Kontribusi Sosial & Komunitas',
        status: 'MET',
        explanation: 'Aktivitas pengabdian desa/komunitas selaras kuat dengan misi sosial penyelenggara.',
      });
      totalPoints += 18;
    } else if (hasVolunteer || hasOrg) {
      criteria.push({
        id: 'portfolio',
        label: 'Kontribusi Sosial & Komunitas',
        status: 'PARTIAL',
        explanation: 'Ada aktivitas relawan dasar; perkuat bukti dampak sosial langsung bagi masyarakat.',
        gapAction: 'Dokumentasikan skala penerima manfaat dari kegiatan sosial/lingkungan pada CV dan esai.',
      });
      totalPoints += 11;
    } else {
      criteria.push({
        id: 'portfolio',
        label: 'Kontribusi Sosial & Komunitas',
        status: 'PARTIAL',
        explanation: 'Belum ada catatan pengabdian masyarakat atau aksi lingkungan di profil.',
        gapAction: 'Ikuti minimal 1 kegiatan relawan komunitas kampus untuk memperkuat narasi esai.',
      });
      totalPoints += 6;
    }
  } else {
    // SEIMBANG
    const balanceCount = [hasLeadership, hasAnyAch, hasDeepCommunity, hasResearch].filter(Boolean).length;
    if (balanceCount >= 3) {
      criteria.push({
        id: 'portfolio',
        label: 'Portofolio Pengembangan Diri',
        status: 'MET',
        explanation: 'Profil seimbang antara kepemimpinan, prestasi, dan keterlibatan sosial.',
      });
      totalPoints += 17;
    } else {
      criteria.push({
        id: 'portfolio',
        label: 'Portofolio Pengembangan Diri',
        status: 'PARTIAL',
        explanation: 'Portofolio cukup baik; seimbangkan narasi kolaborasi sosial dan pengembangan karier di esai.',
        gapAction: 'Tambahkan pengalaman proyek kolaboratif atau pemberdayaan masyarakat di CV & esai.',
      });
      totalPoints += 12;
    }
  }

  // Penyesuaian kecil deterministik berbasis ketatnya standar IPK & bahasa agar peringkat alami
  const selectivityDelta =
    scholarship.id === 'iisma'
      ? 2
      : scholarship.id === 'temasek-learn'
      ? 1
      : scholarship.id === 'paragon-scholarship'
      ? 0
      : scholarship.id === 'gks-exchange'
      ? -1
      : scholarship.id === 'bsi-scholarship'
      ? -2
      : scholarship.id === 'bank-indonesia'
      ? -1
      : scholarship.id === 'pertamina-sobat-bumi'
      ? -3
      : 0;

  let finalScore = Math.round(Math.min(96, Math.max(24, totalPoints + selectivityDelta)));
  if (hasHardUnmet && finalScore > 54) {
    finalScore = 54;
  }

  // Synthesize concise, transparent Match Reasoning
  const metLabels = criteria.filter((c) => c.status === 'MET').map((c) => c.label.toLowerCase());
  const nonMet = criteria.filter((c) => c.status !== 'MET');
  const firstGap = nonMet[0];

  let reasoning = '';
  if (hasHardUnmet) {
    const unmetItem = criteria.find((c) => c.status === 'UNMET');
    reasoning = `Saat ini terkendala pada ${unmetItem?.label.toLowerCase() || 'syarat utama'}. ${unmetItem?.explanation || ''} Kamu tetap bisa memantau atau menyiapkan celah lainnya lebih awal.`;
  } else if (firstGap) {
    reasoning = `Profilmu kuat di ${metLabels.slice(0, 2).join(' dan ')} serta sejalan dengan nilai ${scholarship.coreValues[0].toLowerCase()}. Fokus peningkatan utama: ${firstGap.label.toLowerCase()}.`;
  } else {
    reasoning = `Sangat sesuai untuk profil ${profile.major || 'S1'} (Semester ${profile.semester}, IPK ${profile.gpa?.toFixed(2) ?? '-'}) dan selaras kuat dengan nilai ${scholarship.coreValues[0].toLowerCase()} ${scholarship.provider}.`;
  }

  const gapActions: ChecklistItemDef[] = criteria
    .filter((c) => c.status !== 'MET' && c.gapAction)
    .map((c) => ({
      id: `gap-${scholarship.id}-${c.id}`,
      label: `[Tutup Gap] ${c.gapAction}`,
      category: 'GAP' as const,
      detail: c.explanation,
    }));

  return {
    scholarshipId: scholarship.id,
    score: finalScore,
    reasoning,
    criteria,
    gapActions,
    hasHardUnmet,
  };
}
