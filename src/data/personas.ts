import { StudentProfile } from '@/types/beasiswaku';

export interface SamplePersona {
  id: string;
  shortLabel: string;
  tagline: string;
  profile: StudentProfile;
}

export const SAMPLE_PERSONA: SamplePersona = {
  id: 'raka-mid',
  shortLabel: 'Contoh Profil Mahasiswa S1',
  tagline: 'Raka Pratama · Teknik Informatika · Sem 4 · IPK 3.38 · TOEFL ITP 515 · Dalam Negeri',
  profile: {
    personaId: 'raka-mid',
    fullName: 'Raka Pratama',
    university: 'Universitas Gadjah Mada',
    facultyCluster: 'STEM',
    major: 'Teknik Informatika',
    semester: 4,
    gpa: 3.38,
    englishTestType: 'TOEFL_ITP',
    englishScore: 515,
    financialNeedLevel: 'MENENGAH',
    hasKipKOrSktm: false,
    organizations: [
      {
        role: 'Staf Divisi Acara',
        orgName: 'Himpunan Mahasiswa Teknik Informatika',
        isLeadership: false,
        summary: 'Membantu pelaksanaan seminar jurusan dan kegiatan kaderisasi mahasiswa baru.',
      },
    ],
    achievements: [
      { title: 'Finalis Lomba Karya Tulis Ilmiah Fakultas', level: 'Kampus', year: 2025 },
    ],
    hasResearchOrPublication: false,
    researchSummary: '',
    volunteeringSummary: 'Panitia bakti sosial jurusan bersama mahasiswa baru di sekitar kampus.',
    preferredScope: 'DALAM_NEGERI',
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
