export type OpeningRuleType =
  | 'ALWAYS_OPEN'
  | 'MONTHLY_BY_DAYS'
  | 'WEEKLY_BY_WEEKDAYS'
  | 'HYBRID'
  | 'UNKNOWN';

export interface MonthlyByDaysRule {
  type: 'MONTHLY_BY_DAYS';
  days: number[];
}

export interface WeeklyByWeekdaysRule {
  type: 'WEEKLY_BY_WEEKDAYS';
  weekdays: number[];
}

export interface HybridRule {
  type: 'HYBRID';
  baseRule: MonthlyByDaysRule | WeeklyByWeekdaysRule;
  alwaysOpenDays?: number[];
}

export interface AlwaysOpenRule {
  type: 'ALWAYS_OPEN';
}

export interface UnknownRule {
  type: 'UNKNOWN';
  originalText: string;
}

export type OpeningRule =
  | MonthlyByDaysRule
  | WeeklyByWeekdaysRule
  | HybridRule
  | AlwaysOpenRule
  | UnknownRule;

export interface MarketOpeningDate {
  date: Date;
  needsVerification: boolean;
  source: 'rule' | 'exception' | 'hybrid';
}
