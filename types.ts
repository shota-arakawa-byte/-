
export enum AppState {
  INITIAL = 'INITIAL',
  PROCESSING = 'PROCESSING',
  FILE_UPLOADED = 'FILE_UPLOADED',
  SUMMARY_GENERATED = 'SUMMARY_GENERATED',
}

export interface SummaryData {
  idealCandidate: string;
  companyCulture: string;
  interviewQuestions: string;
  passReasons: string;
  failReasons: string;
}
