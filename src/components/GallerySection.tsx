import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';
import { FadeSection } from './FadeSection';

export function GallerySection() {
  const photos = WEDDING_DATA.gallery;
  const total = photos.length;
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const updateCurrentFromScroll = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const cards = Array.from(strip.querySelectorAll<HTMLButtonElement>('.gallery-card'));
    if (cards.length === 0) return;

    const center = strip.scrollLeft + strip.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    setCurrentIndex(bestIdx);
  }, []);

  const scrollToIndex = (index: number) => {
    const strip = stripRef.current;
    if (!strip) return;
    const clamped = Math.max(0, Math.min(total - 1, index));
    const cards = strip.querySelectorAll<HTMLButtonElement>('.gallery-card');
    const target = cards[clamped];
    if (!target) return;

    strip.scrollTo({
      left: target.offsetLeft - (strip.clientWidth - target.offsetWidth) / 2,
      behavior: 'smooth',
    });
    setCurrentIndex(clamped);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, total]);

  return (
    <>
      <FadeSection id="gallery" className="section-alt">
        <p className="section-label">GALLERY</p>
        <h2 className="section-title">우리의 순간</h2>

        {total === 0 ? (
          <div className="gallery-empty">
            <p>웨딩 사진을 준비 중입니다.</p>
            <small>public/images/gallery/ 에 사진을 추가해 주세요.</small>
          </div>
        ) : (
          <>
            <div
              ref={stripRef}
              className="gallery-strip"
              onScroll={updateCurrentFromScroll}
            >
              {photos.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  className="gallery-card"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`웨딩 사진 ${idx + 1} 확대 보기`}
                >
                  <img
                    src={src}
                    alt={`웨딩 갤러리 사진 ${idx + 1}`}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </button>
              ))}
            </div>

            <div className="gallery-nav">
              <button
                type="button"
                className="gallery-nav-btn"
                onClick={() => scrollToIndex(currentIndex - 1)}
                aria-label="이전 사진"
              >
                <ChevronLeft size={18} />
              </button>
              <span>
                {currentIndex + 1} / {total}
              </span>
              <button
                type="button"
                className="gallery-nav-btn"
                onClick={() => scrollToIndex(currentIndex + 1)}
                aria-label="다음 사진"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <p className="gallery-hint">사진을 누르면 크게 보실 수 있어요</p>
          </>
        )}
      </FadeSection>

      {lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="사진 원본 보기"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 45) {
              setLightboxIndex((prev) =>
                prev === null ? null : (prev + (dx < 0 ? 1 : -1) + total) % total,
              );
            }
            touchStartX.current = null;
          }}
        >
          <button
            type="button"
            className="lightbox-btn lightbox-close"
            onClick={() => setLightboxIndex(null)}
            aria-label="닫기"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            className="lightbox-btn lightbox-prev"
            onClick={() => setLightboxIndex((lightboxIndex - 1 + total) % total)}
            aria-label="이전 사진"
          >
            <ChevronLeft size={24} />
          </button>

          <img
            src={photos[lightboxIndex]}
            alt={`웨딩 갤러리 사진 ${lightboxIndex + 1}`}
            className="lightbox-img"
          />

          <button
            type="button"
            className="lightbox-btn lightbox-next"
            onClick={() => setLightboxIndex((lightboxIndex + 1) % total)}
            aria-label="다음 사진"
          >
            <ChevronRight size={24} />
          </button>

          <div className="lightbox-count">
            {lightboxIndex + 1} / {total}
          </div>
        </div>
      )}
    </>
  );
}
