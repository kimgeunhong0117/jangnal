import {
  addDays,
  startOfDay,
  endOfDay,
  getDate,
  getDay,
  isBefore,
  isAfter,
  isEqual,
  eachDayOfInterval,
  getDaysInMonth,
} from 'date-fns';
import { OpeningRule, MarketOpeningDate } from './types';

export function calculateOpeningDates(
  rule: OpeningRule,
  startDate: Date,
  days: number = 90
): MarketOpeningDate[] {
  const start = startOfDay(startDate);
  const end = endOfDay(addDays(start, days));

  switch (rule.type) {
    case 'ALWAYS_OPEN':
      return calculateAlwaysOpen(start, end);
    case 'MONTHLY_BY_DAYS':
      return calculateMonthlyByDays(rule.days, start, end);
    case 'WEEKLY_BY_WEEKDAYS':
      return calculateWeeklyByWeekdays(rule.weekdays, start, end);
    case 'HYBRID':
      return calculateHybrid(rule, start, end);
    case 'UNKNOWN':
    default:
      return [];
  }
}

function calculateAlwaysOpen(
  start: Date,
  end: Date
): MarketOpeningDate[] {
  const dates: MarketOpeningDate[] = [];
  const allDays = eachDayOfInterval({ start, end });

  for (const date of allDays) {
    dates.push({
      date,
      needsVerification: false,
      source: 'rule',
    });
  }

  return dates;
}

function calculateMonthlyByDays(
  days: number[],
  start: Date,
  end: Date
): MarketOpeningDate[] {
  const dates: MarketOpeningDate[] = [];
  const allDays = eachDayOfInterval({ start, end });

  for (const date of allDays) {
    const dayOfMonth = getDate(date);
    const daysInMonth = getDaysInMonth(date);

    for (const targetDay of days) {
      if (dayOfMonth === targetDay) {
        dates.push({
          date,
          needsVerification: false,
          source: 'rule',
        });
        break;
      }

      if (targetDay > daysInMonth && dayOfMonth === daysInMonth) {
        dates.push({
          date,
          needsVerification: true,
          source: 'rule',
        });
        break;
      }
    }
  }

  return dates;
}

function calculateWeeklyByWeekdays(
  weekdays: number[],
  start: Date,
  end: Date
): MarketOpeningDate[] {
  const dates: MarketOpeningDate[] = [];
  const allDays = eachDayOfInterval({ start, end });

  for (const date of allDays) {
    const dayOfWeek = getDay(date);
    if (weekdays.includes(dayOfWeek)) {
      dates.push({
        date,
        needsVerification: false,
        source: 'rule',
      });
    }
  }

  return dates;
}

function calculateHybrid(
  rule: { baseRule: OpeningRule; alwaysOpenDays?: number[] },
  start: Date,
  end: Date
): MarketOpeningDate[] {
  const baseDates = calculateOpeningDates(rule.baseRule, start, 90);
  const allDates = calculateAlwaysOpen(start, end);

  const hybridDates: MarketOpeningDate[] = [...baseDates];

  if (rule.alwaysOpenDays && rule.alwaysOpenDays.length > 0) {
    for (const date of allDates) {
      const dayOfWeek = getDay(date.date);
      if (rule.alwaysOpenDays.includes(dayOfWeek)) {
        const exists = hybridDates.some((d) =>
          isEqual(startOfDay(d.date), startOfDay(date.date))
        );
        if (!exists) {
          hybridDates.push({
            ...date,
            source: 'hybrid',
          });
        }
      }
    }
  }

  return hybridDates.sort((a, b) => a.date.getTime() - b.date.getTime());
}

export function isOpenOnDate(
  rule: OpeningRule,
  targetDate: Date
): { isOpen: boolean; needsVerification: boolean } {
  const dates = calculateOpeningDates(rule, targetDate, 1);
  const targetDay = startOfDay(targetDate);

  for (const date of dates) {
    if (isEqual(startOfDay(date.date), targetDay)) {
      return {
        isOpen: true,
        needsVerification: date.needsVerification,
      };
    }
  }

  return {
    isOpen: false,
    needsVerification: false,
  };
}

export function getNextOpeningDate(
  rule: OpeningRule,
  fromDate: Date = new Date()
): MarketOpeningDate | null {
  const dates = calculateOpeningDates(rule, fromDate, 90);
  const now = startOfDay(fromDate);

  for (const date of dates) {
    if (isAfter(startOfDay(date.date), now) || isEqual(startOfDay(date.date), now)) {
      return date;
    }
  }

  return null;
}

export function formatOpeningRule(rule: OpeningRule): string {
  switch (rule.type) {
    case 'ALWAYS_OPEN':
      return '상설시장 (매일 개장)';
    case 'MONTHLY_BY_DAYS':
      return `${rule.days.join('·')}일장`;
    case 'WEEKLY_BY_WEEKDAYS':
      const weekdayNames = ['일', '월', '화', '수', '목', '금', '토'];
      const days = rule.weekdays.map((d) => weekdayNames[d] + '요일').join(', ');
      return `매주 ${days}`;
    case 'HYBRID':
      return `${formatOpeningRule(rule.baseRule)} + 상설`;
    case 'UNKNOWN':
      return rule.originalText || '정보 없음';
    default:
      return '정보 없음';
  }
}
