export type FacultyCluster =
  | 'STEM'
  | 'Sosial-Humaniora'
  | 'Ekonomi-Bisnis'
  | 'Kesehatan'
  | 'Pendidikan-Seni';

export type EnglishTestType =
  | 'NONE'
  | 'TOEFL_ITP'
  | 'TOEFL_IBT'
  | 'IELTS'
  | 'DUOLINGO';

export type FinancialNeedLevel = 'RENDAH' | 'MENENGAH' | 'TINGGI';

export type ScopePreference = 'SEMUA' | 'DALAM_NEGERI' | 'LUAR_NEGERI';

export type ScholarshipScope = 'DALAM_NEGERI' | 'LUAR_NEGERI';

export type BenefitCategory = 'UKT' | 'UANG_SAKU' | 'PERTUKARAN' | 'PELATIHAN';

export type CriteriaStatus = 'MET' | 'PARTIAL' | 'UNMET' | 'UNKNOWN';

export interface SessionState {
  isLoggedIn: boolean;
  userName: string;
  email: string;
  onboardingCompleted: boolean;
}

export interface OrganizationItem {
  role: string;
  orgName: string;
  isLeadership: boolean;
  summary: string;
}

export interface AchievementItem {
  title: string;
  level: 'Kampus' | 'Nasional' | 'Internasional';
  year: number;
}

export interface StudentProfile {
  personaId?: string;
  fullName: string;
  university: string;
  facultyCluster: FacultyCluster;
  major: string;
  semester: number;
  gpa: number | null;
  englishTestType: EnglishTestType;
  englishScore: number | null;
  financialNeedLevel: FinancialNeedLevel | null;
  hasKipKOrSktm: boolean;
  organizations: OrganizationItem[];
  achievements: AchievementItem[];
  hasResearchOrPublication: boolean;
  researchSummary: string;
  volunteeringSummary: string;
  preferredScope: ScopePreference;
}

export interface ScholarshipRequirement {
  minGpa: number;
  allowedSemesters: number[];
  allowedClusters: FacultyCluster[] | 'SEMUA';
  englishRequirement: {
    required: boolean;
    minToeflItp?: number;
    minToeflIbt?: number;
    minIelts?: number;
    minDuolingo?: number;
    label: string;
  };
  financialNeedRequired: 'WAJIB_FINANSIAL' | 'TERBUKA_UMUM';
  portfolioFocus: 'KEPEMIMPINAN' | 'RISET_PRESTASI' | 'SOSIAL_LINGKUNGAN' | 'SEIMBANG';
}

export interface ChecklistItemDef {
  id: string;
  label: string;
  category: 'ADMINISTRASI' | 'GAP';
  detail: string;
}

export interface Scholarship {
  id: string;
  slug: string;
  name: string;
  provider: string;
  scope: ScholarshipScope;
  programType: string;
  image: string;
  deadline: string; // YYYY-MM-DD
  sourceUrl: string;
  about: string;
  benefitShort: string;
  benefits: string[];
  benefitCategories: BenefitCategory[];
  coreValues: string[];
  requirements: ScholarshipRequirement;
  mandatoryChecklist: ChecklistItemDef[];
  sampleCvWeak: string;
  sampleCvStrong: string;
  sampleMotletWeak: string;
  sampleMotletStrong: string;
}

export interface CriteriaEvaluation {
  id: string;
  label: string;
  status: CriteriaStatus;
  explanation: string;
  gapAction?: string;
}

export interface MatchEvaluation {
  scholarshipId: string;
  score: number; // 0 - 100
  reasoning: string;
  criteria: CriteriaEvaluation[];
  gapActions: ChecklistItemDef[];
  hasHardUnmet: boolean;
}

export interface DocumentMetric {
  label: string;
  score: number;
}

export interface DocumentReviewResult {
  score: number;
  passed: boolean;
  summary: string;
  metrics: DocumentMetric[];
  strengths: string[];
  improvements: Array<{ issue: string; suggestion: string }>;
  evaluatedAt: string;
}

export interface InterviewQuestion {
  id: string;
  index: number;
  topic: string;
  question: string;
  sampleAnswer: string;
  expectedKeywords: string[];
}

export interface InterviewAnswerRecord {
  questionId: string;
  question: string;
  answerText: string;
  score: number;
  strength: string;
  tip: string;
}

export interface MentorMessage {
  id: string;
  sender: 'mentor' | 'user';
  text: string;
  timestamp: string;
}

export interface TargetWorkspace {
  scholarshipId: string;
  addedAt: string;
  checkedItemIds: string[];
  cvDraftText: string;
  cvUploadedFileName: string | null;
  cvReview: DocumentReviewResult | null;
  motletDraftText: string;
  motletUploadedFileName: string | null;
  motletReview: DocumentReviewResult | null;
  interviewMode: 'CHAT' | 'VOICE';
  interviewAnswers: InterviewAnswerRecord[];
  interviewCompleted: boolean;
  interviewOverallScore: number | null;
  submittedAt?: string | null;
  mentorMessages: MentorMessage[];
}

export interface TargetProgressSummary {
  totalPercent: number; // 0, 25, 50, 75, 100 (plus partial checklist visibility)
  checklistDone: boolean;
  checklistCount: number;
  checklistTotal: number;
  cvDone: boolean;
  motletDone: boolean;
  interviewDone: boolean;
  isReadyToApply: boolean;
  isSubmitted: boolean;
  submittedAt: string | null;
}
