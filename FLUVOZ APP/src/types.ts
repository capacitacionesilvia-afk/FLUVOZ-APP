
export type LevelId = '6-anos' | '7-anos' | '8-anos' | '9-anos' | '10-anos' | '11-anos' | '12-anos' | '13-anos' | '14-anos' | '15-anos' | '16-anos' | 'adultos';

export interface ReadingText {
  id: string;
  title: string;
  content: string;
  wordCount: number;
}

export interface Level {
  id: LevelId;
  label: string;
  texts: ReadingText[];
}

export enum ErrorType {
  Omission = 'Omisión',
  Substitution = 'Sustitución',
  Repetition = 'Repetición',
  SelfCorrection = 'Autocorrección',
}

export interface ReadingError {
  word: string;
  index: number;
  type: ErrorType;
}

export interface AnalysisResult {
  studentName: string;
  wpm: number;
  accuracy: number;
  errors: ReadingError[];
  qualitativeAnalysis?: string;
}

export interface EvaluationRecord {
  id: string;
  timestamp: number;
  levelId: LevelId;
  text: ReadingText;
  result: AnalysisResult;
  duration: number;
}

export interface Benchmark {
  media: number;
  rango: [number, number] | null;
}

export interface BenchmarkData {
  enVozAlta: Record<LevelId, Benchmark>;
  silenciosa: Record<LevelId, Benchmark>;
}
