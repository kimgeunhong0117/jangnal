import { OpeningRule } from './types';

export function parseOpeningRule(opnPer: string | null | undefined): OpeningRule {
  if (!opnPer || opnPer.trim() === '') {
    return {
      type: 'UNKNOWN',
      originalText: opnPer || '',
    };
  }

  const text = opnPer.trim().toLowerCase();

  if (text.includes('상설') || text.includes('매일') || text.includes('연중무휴')) {
    if (text.includes('일장') || text.includes('5일')) {
      const baseRule = parse5DayMarket(text);
      if (baseRule.type === 'MONTHLY_BY_DAYS' || baseRule.type === 'WEEKLY_BY_WEEKDAYS') {
        return {
          type: 'HYBRID',
          baseRule,
          alwaysOpenDays: [],
        };
      }
    }
    return {
      type: 'ALWAYS_OPEN',
    };
  }

  if (text.includes('일장') || text.match(/\d+일/)) {
    return parseMonthlyByDays(text);
  }

  if (
    text.includes('요일') ||
    text.match(/(월|화|수|목|금|토|일)/)
  ) {
    return parseWeeklyByWeekdays(text);
  }

  return {
    type: 'UNKNOWN',
    originalText: opnPer,
  };
}

function parse5DayMarket(text: string): OpeningRule {
  const dayPattern = /(\d+)·(\d+)일장/;
  const match = text.match(dayPattern);

  if (match) {
    const day1 = parseInt(match[1]);
    const day2 = parseInt(match[2]);
    return {
      type: 'MONTHLY_BY_DAYS',
      days: [day1, day2],
    };
  }

  const singleDayPattern = /(\d+)일장/;
  const singleMatch = text.match(singleDayPattern);
  if (singleMatch) {
    const day = parseInt(singleMatch[1]);
    const days = [];
    for (let i = day; i <= 31; i += 5) {
      days.push(i);
    }
    return {
      type: 'MONTHLY_BY_DAYS',
      days,
    };
  }

  return {
    type: 'UNKNOWN',
    originalText: text,
  };
}

function parseMonthlyByDays(text: string): OpeningRule {
  const days: number[] = [];

  const patterns = [
    /(\d+)·(\d+)일장/,
    /(\d+),\s*(\d+)일/,
    /(\d+)일·(\d+)일/,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      days.push(parseInt(match[1]));
      days.push(parseInt(match[2]));
      break;
    }
  }

  if (days.length === 0) {
    const singlePattern = /(\d+)일/g;
    let match;
    while ((match = singlePattern.exec(text)) !== null) {
      const day = parseInt(match[1]);
      if (day >= 1 && day <= 31 && !days.includes(day)) {
        days.push(day);
      }
    }
  }

  if (days.length > 0) {
    return {
      type: 'MONTHLY_BY_DAYS',
      days: days.sort((a, b) => a - b),
    };
  }

  return {
    type: 'UNKNOWN',
    originalText: text,
  };
}

function parseWeeklyByWeekdays(text: string): OpeningRule {
  const weekdayMap: Record<string, number> = {
    일: 0,
    월: 1,
    화: 2,
    수: 3,
    목: 4,
    금: 5,
    토: 6,
  };

  const weekdays: number[] = [];

  for (const [day, num] of Object.entries(weekdayMap)) {
    if (text.includes(day + '요일') || text.includes(day)) {
      weekdays.push(num);
    }
  }

  if (weekdays.length > 0) {
    return {
      type: 'WEEKLY_BY_WEEKDAYS',
      weekdays: weekdays.sort(),
    };
  }

  return {
    type: 'UNKNOWN',
    originalText: text,
  };
}
