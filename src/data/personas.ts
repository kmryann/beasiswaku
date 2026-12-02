import { StudentProfile } from '@/types/beasiswaku';

export interface SamplePersona {
  id: string;
  shortLabel: string;
  tagline: string;
  profile: StudentProfile;
}

export const SAMPLE_PERSONA: SamplePersona = {
  id: 'raka-stem',
  shortLabel: 'Contoh Profil Mahasiswa S1',
  tagline: 'Raka Pratama · Teknik Informatika · Sem 5 · IPK 3.78 · IELTS 6.5',
  profile: {
    personaId: 'raka-stem',
    fullName: 'Raka Pratama',
    university: 'Institut Teknologi Sepuluh Nopember',
    facultyCluster: 'STEM',
    major: 'Teknik Informatika',
    semester: 5,
    gpa: 3.78,
    englishTestType: 'IELTS',
    englishScore: 6.5,
    financialNeedLevel: 'MENENGAH',
    hasKipKOrSktm: false,
    organizations: [
      {
        role: 'Staf Divisi Riset & Keilmuan',
        orgName: 'Himpunan Mahasiswa Teknik Informatika',
        isLeadership: false,
        summary: 'Mengelola kelas riset mingguan untuk 45 mahasiswa baru dan mengkurasi materi data science.',
      },
    ],
    achievements: [
      { title: 'Juara 2 GEMASTIK Divisi Data Mining', level: 'Nasional', year: 2026 },
      { title: 'Best Paper Seminar Nasional Informatika', level: 'Nasional', year: 2025 },
    ],
    hasResearchOrPublication: true,
    researchSummary:
      'Asisten peneliti sistem deteksi dini kekeringan lahan pertanian berbasis machine learning untuk desa binaan Jawa Timur.',
    volunteeringSummary: 'Relawan pelatihan literasi digital bagi pelaku UMKM sekitar kampus.',
    preferredScope: 'SEMUA',
  },
};

export const SAMPLE_PERSONAS: SamplePersona[] = [SAMPLE_PERSONA];

export const EMPTY_PROFILE: StudentProfile = {
  fullName: '',
  university: '',
  facultyCluster: 'STEM',
  major: '',
  semester: 4,
  gpa: null,
  englishTestType: 'NONE',
  englishScore: null,
  financialNeedLevel: null,
  hasKipKOrSktm: false,
  organizations: [],
  achievements: [],
  hasResearchOrPublication: false,
  researchSummary: '',
  volunteeringSummary: '',
  preferredScope: 'SEMUA',
};
