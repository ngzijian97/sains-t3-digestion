export type TabId =
  | 'pre-test'
  | 'squeeze-sim'
  | 'digestion-journey'
  | 'behavior-challenge';

export interface NavItem {
  id: TabId;
  stepNumber: number;
  label: string;
  subtitle: string;
  textbookPage: string;
  workbookPage: string;
}

export interface LengthComparison {
  lengthMeters: number;
  ropeTitle: string;
  ropeDescription: string;
  question: string;
  answer: string;
  comparisons: {
    label: string;
    detail: string;
    countLabel: string;
  }[];
}

export interface OrganItem {
  id:
    | 'mouth'
    | 'esophagus'
    | 'stomach'
    | 'small_intestine'
    | 'large_intestine'
    | 'anus';
  order: number;
  name: string;
  englishName: string;
  color: string;
  lightBg: string;
  borderColor: string;
  textbookPage: string;
  workbookPage: string;
  shortAction: string;
  description: string;
  keywords: string[];
  tpLevel: string;
  tpHint: string;
  lengthComparison?: LengthComparison;
}

export interface Activity9Data {
  id: string;
  title: string;
  subtitle: string;
  textbookPage: string;
  workbookPage: string;
  tpLevel: string;
  tpPrompt: string;
  steps: string[];
  compareCards: {
    code: 'P' | 'Q';
    title: string;
    description: string;
    teacherNote: string;
  }[];
}

export interface Activity10Data {
  id: string;
  title: string;
  subtitle: string;
  textbookPage: string;
  workbookPage: string;
  tpLevel: string;
  tpPrompt: string;
  materials: string[];
  stations: {
    id: string;
    title: string;
    materialsUsed: string[];
    action: string;
    result: string;
    analogOrgan: string;
    analogReason: string;
  }[];
}

export interface BehaviorPair {
  id: string;
  behavior: string;
  consequence: string;
  explanation: string;
  iconKey: string;
}

export interface Activity11Data {
  id: string;
  title: string;
  subtitle: string;
  textbookPage: string;
  workbookPage: string;
  tpLevel: string;
  tpPrompt: string;
  safetyReminder: string;
  pairs: BehaviorPair[];
}

export interface DigestionDataset {
  meta: {
    subject: string;
    grade: string;
    unit: string;
    theme: string;
    textbookPages: string;
    workbookPages: string;
    curriculumStandards: string[];
    summaryDefinition: string;
    tpGuides: {
      level: string;
      description: string;
    }[];
  };
  navigation: NavItem[];
  organs: OrganItem[];
  activities: {
    activity9: Activity9Data;
    activity10: Activity10Data;
    activity11: Activity11Data;
  };
}
