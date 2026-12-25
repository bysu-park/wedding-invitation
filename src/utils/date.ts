export const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'] as const;

export function formatTimeKorean(hour: number, minute: number): string {
  const period = hour < 12 ? '오전' : hour === 12 ? '낮' : '오후';
  const hour12 = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${period} ${hour12}시${minute > 0 ? ` ${minute}분` : ''}`;
}

export function formatFullDateKorean(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
): string {
  const dateObj = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[dateObj.getDay()];
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}년 ${mm}월 ${dd}일 ${weekday}요일 ${formatTimeKorean(hour, minute)}`;
}

export function formatShortDate(month: number, day: number): string {
  return `${String(month).padStart(2, '0')}.${String(day).padStart(2, '0')}`;
}

export function calculateDDay(year: number, month: number, day: number): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(year, month - 1, day);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

export function buildCalendarCells(year: number, month: number): Array<number | null> {
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay();
  const lastDate = new Date(year, month, 0).getDate();
  const cells: Array<number | null> = [];
  for (let i = 0; i < firstDayOfWeek; i += 1) {
    cells.push(null);
  }
  for (let d = 1; d <= lastDate; d += 1) {
    cells.push(d);
  }
  return cells;
}
