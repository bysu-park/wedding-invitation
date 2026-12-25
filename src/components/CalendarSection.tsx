import { WEDDING_DATA } from '../data/wedding';
import {
  buildCalendarCells,
  calculateDDay,
  formatFullDateKorean,
  WEEKDAYS,
} from '../utils/date';
import { FadeSection } from './FadeSection';

export function CalendarSection() {
  const { date, groom, bride } = WEDDING_DATA;
  const fullDate = formatFullDateKorean(
    date.year,
    date.month,
    date.day,
    date.hour,
    date.minute,
  );
  const cells = buildCalendarCells(date.year, date.month);
  const diff = calculateDDay(date.year, date.month, date.day);

  return (
    <FadeSection id="calendar" className="section-alt">
      <p className="section-label">WEDDING DAY</p>
      <p className="when-datetime">{fullDate}</p>

      <div className="calendar-card" aria-label={`${date.year}년 ${date.month}월 달력`}>
        <div className="calendar-month">
          {date.year}. {date.month}
        </div>
        <div className="calendar-grid">
          {WEEKDAYS.map((dayName, idx) => (
            <div
              key={dayName}
              className={`calendar-cell calendar-weekday ${idx === 0 ? 'calendar-sun' : ''}`}
            >
              {dayName}
            </div>
          ))}
          {cells.map((dayNum, idx) => {
            const isSunday = idx % 7 === 0;
            const isWeddingDay = dayNum === date.day;
            return (
              <div
                key={idx}
                className={`calendar-cell ${
                  isWeddingDay
                    ? 'calendar-day-active'
                    : isSunday
                      ? 'calendar-sun'
                      : ''
                }`}
              >
                {dayNum ?? ''}
              </div>
            );
          })}
        </div>
      </div>

      <p className="dday-text">
        {diff > 0 ? (
          <>
            {groom.fullName} ♥ {bride.fullName}의 결혼식이{' '}
            <strong>{diff}일</strong> 남았습니다
          </>
        ) : diff === 0 ? (
          <>
            <strong>오늘</strong> {groom.fullName} ♥ {bride.fullName} 결혼합니다
          </>
        ) : (
          <>
            {groom.fullName} ♥ {bride.fullName}의 결혼식이{' '}
            <strong>{Math.abs(diff)}일</strong> 지났습니다
          </>
        )}
      </p>
    </FadeSection>
  );
}
