import { WEDDING_DATA } from '../data/wedding';
import { formatFullDateKorean, formatShortDate } from '../utils/date';

export function HeroSection() {
  const { hero, date, groom, bride, venue } = WEDDING_DATA;
  const shortDate = formatShortDate(date.month, date.day);
  const fullDate = formatFullDateKorean(
    date.year,
    date.month,
    date.day,
    date.hour,
    date.minute,
  );

  return (
    <section className="hero" id="cover">
      <header className="hero-header">
        <p className="hero-script">{hero.scriptTitle}</p>
        <h1 className="hero-date-big">{shortDate}</h1>
      </header>

      <div className="hero-arch-wrap">
        {hero.coverImage ? (
          <img
            src={hero.coverImage}
            alt={`${groom.fullName} 그리고 ${bride.fullName} 대표 웨딩 사진`}
            className="hero-arch-img"
            loading="eager"
            decoding="async"
          />
        ) : (
          <div className="hero-arch-placeholder">
            <span>대표 웨딩 사진</span>
            <small>public/images/cover.jpg</small>
          </div>
        )}
      </div>

      <div className="hero-footer">
        <p className="hero-names">
          {groom.fullName}
          <span className="and">그리고</span>
          {bride.fullName}
        </p>
        <p className="hero-datetime">{fullDate}</p>
        <p className="hero-venue">
          {venue.name} {venue.hall}
        </p>
      </div>
    </section>
  );
}
