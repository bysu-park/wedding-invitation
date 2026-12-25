import { Copy } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { copyToClipboard } from '../utils/clipboard';
import { formatFullDateKorean, formatShortDate } from '../utils/date';

interface HeroSectionProps {
  onToast: (message: string) => void;
}

export function HeroSection({ onToast }: HeroSectionProps) {
  const { hero, date, groom, bride, venue } = WEDDING_DATA;
  const shortDate = formatShortDate(date.month, date.day);
  const fullDate = formatFullDateKorean(
    date.year,
    date.month,
    date.day,
    date.hour,
    date.minute,
  );
  const venueLabel = [venue.name, venue.hall].filter(Boolean).join(' ');

  const handleCopyAddress = async () => {
    const ok = await copyToClipboard(venue.address);
    onToast(ok ? '주소가 복사되었습니다' : '주소 복사에 실패했습니다');
  };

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
        <p className="hero-venue">{venueLabel}</p>
        <button
          type="button"
          className="hero-address-btn"
          onClick={handleCopyAddress}
          aria-label="예식장 주소 복사하기"
        >
          <span>{venue.address}</span>
          <Copy size={12} className="hero-address-icon" />
        </button>
      </div>
    </section>
  );
}
