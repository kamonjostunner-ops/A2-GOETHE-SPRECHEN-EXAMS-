export type ExamModuleType = 'OSD_A2_SPRECHEN';

export interface ExamModuleInfo {
  type: ExamModuleType;
  displayName: string;
  germanName: string;
  defaultDurationMinutes: number;
  maxPoints: number;
}

export const EXAM_MODULES: Record<ExamModuleType, ExamModuleInfo> = {
  OSD_A2_SPRECHEN: {
    type: 'OSD_A2_SPRECHEN',
    displayName: 'GOETHE-ZERTIFIKAT A2 SPRECHEN',
    germanName: 'GOETHE-ZERTIFIKAT A2 SPRECHEN',
    defaultDurationMinutes: 15,
    maxPoints: 25,
  },
};

export interface ExamPictureCard {
  id: string;
  number?: number;
  label: string;
  imageUrl: string;
  caption?: string;
}

export interface GoetheTeil3Slot {
  zeit: string;
  termin: string;
}

export interface GoetheKandidatenBlaetterData {
  instituteName?: string;
  documentTitle: string;
  durationSubtitle: string;
  hinweise: string[];
  prohibitedNotice: string;
  teil1: {
    title: string;
    instruction: string;
    kandidatALabel: string;
    kandidatACards: string[];
    kandidatBLabel: string;
    kandidatBCards: string[];
  };
  teil2: {
    title: string;
    instruction: string;
    teilnehmerALabel: string;
    teilnehmerAQuestion: string;
    teilnehmerABranches: [string, string, string, string];
    teilnehmerBLabel: string;
    teilnehmerBQuestion: string;
    teilnehmerBBranches: [string, string, string, string];
  };
  teil3: {
    title: string;
    situation: string;
    teilnehmerALabel: string;
    teilnehmerAFirstDayLabel?: string;
    teilnehmerASlots?: GoetheTeil3Slot[];
    teilnehmerASecondDayLabel?: string;
    teilnehmerASecondSlots?: GoetheTeil3Slot[];
    teilnehmerATaskTitle?: string;
    teilnehmerABullets?: string[];
    teilnehmerBLabel: string;
    teilnehmerBFirstDayLabel?: string;
    teilnehmerBSlots?: GoetheTeil3Slot[];
    teilnehmerBSecondDayLabel?: string;
    teilnehmerBSecondSlots?: GoetheTeil3Slot[];
    teilnehmerBTaskTitle?: string;
    teilnehmerBBullets?: string[];
  };
}

export interface SprechenTeil {
  teilNumber: number;
  title: string;
  instruction: string;
  instructionEn?: string;
  promptContent: string;
  bulletPoints: string[];
  usefulPhrases: string[];
  usefulPhrasesEn?: string[];
  sampleDialogueOrSpeech: string;
  sampleDialogueOrSpeechEn?: string;
  images?: ExamPictureCard[];
  durationMinutes: number;
}

export interface CandidateDetails {
  lastName: string;
  firstName: string;
  candidateId: string;
  birthDate: string;
  examCenter: string;
  examDate: string;
}

export interface ExamSet {
  serialNumber: string;
  title: string;
  subtitle: string;
  examBoard: string;
  theme: string;
  level?: 'A2';
  goetheKandidatenBlaetter?: GoetheKandidatenBlaetterData;
  sprechenTeile: SprechenTeil[];
}

export function isA2ExamSet(exam?: Partial<ExamSet> | null): boolean {
  if (!exam) return true;
  return true;
}

export interface ExamAttempt {
  id: string;
  serialNumber: string;
  examTitle: string;
  moduleName: ExamModuleType;
  score: number;
  maxScore: number;
  percentage: number;
  dateMillis: number;
}

export interface CriterionFeedback {
  name: string;
  score: string;
  commentary: string;
}

export interface ErrorCorrection {
  originalText: string;
  correctedText: string;
  explanation: string;
}

export interface ExamEvaluationResult {
  score: number;
  maxScore: number;
  percentage: number;
  cefrGrade: string;
  overallComment: string;
  criterionFeedback: CriterionFeedback[];
  errorCorrections: ErrorCorrection[];
  suggestionsForImprovement: string[];
}

export type EvaluationResult = ExamEvaluationResult;

export interface SpeakingTopic {
  id: number;
  germanTitle: string;
  englishTitle: string;
  category: string;
  introductionDe: string;
  introductionEn: string;
  structureDe: string;
  structureEn: string;
  experienceDe: string;
  experienceEn: string;
  homeCountryDe: string;
  homeCountryEn: string;
  advantagesDe: string;
  advantagesEn: string;
  disadvantagesDe: string;
  disadvantagesEn: string;
  opinionDe: string;
  opinionEn: string;
  conclusionDe: string;
  conclusionEn: string;
}

export interface VocabularyWord {
  id: number;
  topicNumber: number;
  topicName: string;
  subtopicName: string;
  germanWord: string;
  wordType: string;
  englishMeaning: string;
  exampleGerman: string;
  exampleEnglish: string;
}

export type AppLanguage = 'en' | 'de';
export type ThemeMode = 'day' | 'dark' | 'system';
export type AppColorTheme =
  | 'goethe_classic'
  | 'emerald_forest'
  | 'burgundy_velvet'
  | 'nordic_teal'
  | 'royal_amethyst';

export interface AppExamSettings {
  appLanguage: AppLanguage;
  themeMode: ThemeMode;
  colorTheme: AppColorTheme;
  fontSizeScale: number;
  fontStyleName: string;
  a4MarginMm: number;
  includeAnswerKeyInExport: boolean;
  strictExamTimer: boolean;
  ttsSpeed: number;
}

export type ExportScope = 'FULL_BOOKLET' | ExamModuleType | 'ANSWER_KEY';

export interface DownloadResult {
  success: boolean;
  fileName: string;
  blobUrl?: string;
  savedPathDescription: string;
  mimeType: string;
  fileSizeFormatted: string;
  isPrintAction?: boolean;
}
