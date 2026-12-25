import { WEDDING_DATA } from '../data/wedding';
import { copyToClipboard } from '../utils/clipboard';
import { FadeSection } from './FadeSection';

interface LocationSectionProps {
  onToast: (message: string) => void;
}

export function LocationSection({ onToast }: LocationSectionProps) {
  const { venue } = WEDDING_DATA;
  const encodedKeyword = encodeURIComponent(venue.searchKeyword);
  const naverMapUrl = `https://map.naver.com/p/search/${encodedKeyword}`;
  const kakaoMapUrl = `https://map.kakao.com/link/search/${encodedKeyword}`;

  const handleCopyAddress = async () => {
    const ok = await copyToClipboard(venue.address);
    onToast(ok ? '주소가 복사되었습니다' : '주소 복사에 실패했습니다');
  };

  const handleOpenTmap = () => {
    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isAndroid = /Android/i.test(ua);

    if (!isIOS && !isAndroid) {
      onToast('티맵은 모바일 기기에서 열 수 있어요');
      return;
    }

    const storeUrl = isIOS
      ? 'https://apps.apple.com/kr/app/id431589174'
      : 'market://details?id=com.skt.tmap.ku';

    let appOpened = false;
    const onVisibilityChange = () => {
      if (document.hidden) appOpened = true;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.location.href = `tmap://search?name=${encodedKeyword}`;

    window.setTimeout(() => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (!appOpened && !document.hidden) {
        window.location.href = storeUrl;
      }
    }, 1500);
  };

  return (
    <FadeSection id="location">
      <p className="section-label">LOCATION</p>
      <h2 className="section-title">오시는 길</h2>

      <p className="venue-title">
        {venue.name} {venue.hall}
      </p>
      <p className="venue-address">{venue.address}</p>

      <div className="map-btn-grid">
        <a
          className="map-btn"
          href={naverMapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          네이버 지도
        </a>
        <a
          className="map-btn"
          href={kakaoMapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          카카오맵
        </a>
        <button type="button" className="map-btn" onClick={handleOpenTmap}>
          TMAP
        </button>
      </div>

      <div>
        <button
          type="button"
          className="addr-copy-btn"
          onClick={handleCopyAddress}
        >
          주소 복사하기
        </button>
      </div>

      <dl className="transport-list">
        {venue.transport.map((item) => (
          <div key={item.title} className="transport-item">
            <dt className="transport-dt">{item.title}</dt>
            <dd className="transport-dd">{item.text}</dd>
          </div>
        ))}
      </dl>
    </FadeSection>
  );
}
