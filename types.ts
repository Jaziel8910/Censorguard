
export enum CensorshipLevel {
  Contextual = 'contextual',
  All = 'all',
  NonContextual = 'non_contextual',
  Strongest = 'strongest',
}

export enum CensorshipStyle {
  Asterisk = 'asterisk',
  Grawlix = 'grawlix',
  Emoji = 'emoji',
  Positive = 'positive',
  CensorGuard = 'censor_guard',
  CensorGuardHint = 'censor_guard_hint',
}

export interface CensorSettings {
  level: CensorshipLevel;
  style: CensorshipStyle;
  blacklist: string[];
  customWords: string[];
}

export interface Profanity {
  word: string;
  level: 1 | 2 | 3;
  contextual: boolean;
  hint: string;
  positiveReplacement: string;
  emojis: string;
  regex?: RegExp;
  exceptions?: RegExp;
}

export interface Change {
  id: number;
  original: string;
  censored: string;
  wordData: Profanity;
  lineNumber: number;
}

export interface Stats {
    totalWords: number;
    censoredWords: number;
    profanityScore: number;
    readabilityScore: number;
    categoryCounts: Record<string, number>;
}

export interface CensorResult {
  originalText: string;
  censoredText: string;
  fileName: string;
  settings: CensorSettings;
  changes: Change[];
  stats: Stats;
}
