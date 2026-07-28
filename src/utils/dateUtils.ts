import { TimeLeft } from '../types';

/**
 * Returns the target Friday date at 23:59:59 based on the current date.
 */
export function getUpcomingFriday(now: Date = new Date()): Date {
  const target = new Date(now);
  const currentDay = target.getDay(); // 0 = Sun, 1 = Mon, ..., 5 = Fri, 6 = Sat

  let daysUntilFriday = 5 - currentDay;
  
  // If today is Friday and it's already past 23:59:59, or if today is Saturday (6), move to next Friday
  if (daysUntilFriday < 0) {
    daysUntilFriday += 7;
  }

  target.setDate(target.getDate() + daysUntilFriday);
  target.setHours(23, 59, 59, 999);
  return target;
}

/**
 * Calculates remaining time until target date.
 */
export function calculateTimeLeft(targetDate: Date, startDate: Date = new Date()): TimeLeft {
  const now = new Date().getTime();
  const target = targetDate.getTime();
  const diff = target - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
      isCompleted: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isCompleted: false,
  };
}

/**
 * Format target date into human readable Spanish date
 */
export function formatSpanishDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

/**
 * Calculate progress percentage from standard starting point to target
 */
export function calculateProgress(targetDate: Date, totalSpanMs: number): number {
  const now = new Date().getTime();
  const target = targetDate.getTime();
  const elapsed = totalSpanMs - (target - now);
  
  if (totalSpanMs <= 0) return 100;
  const pct = (elapsed / totalSpanMs) * 100;
  return Math.min(Math.max(pct, 0), 100);
}
