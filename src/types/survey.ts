export interface DemographicData {
  gender: string;
  age: string;
  education: string;
  occupation: string;
  occupationOther?: string;
  income: string;
}

export interface SurveyQuestion {
  id: number;
  code: string;
  dimensionId: string;
  subDimensionId: string;
  text: string;
}

export interface SubDimension {
  id: string;
  title: string;
  dimensionId: string;
  questionIds: number[];
}

export interface Dimension {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  color: string;
  subDimensions: SubDimension[];
}

export type LikertRating = 1 | 2 | 3 | 4 | 5;

export interface SurveyResponsePayload {
  id: string;
  submittedAt: string;
  demographic: DemographicData;
  answers: Record<number, LikertRating>;
  suggestions: string;
  metrics: {
    puMean: number;
    peouMean: number;
    acceptanceMean: number;
    overallMean: number;
    answeredCount: number;
  };
}

export interface AppsScriptConfig {
  webAppUrl: string;
  sheetName: string;
  autoSync: boolean;
  lastSyncAt?: string;
}
