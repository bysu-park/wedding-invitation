import { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { WEDDING_DATA } from './data/wedding';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { CalendarSection } from './components/CalendarSection';
import { LocationSection } from './components/LocationSection';
import { GallerySection } from './components/GallerySection';
import { AccountSection } from './components/AccountSection';
import { ShareSection } from './components/ShareSection';
import { BgmPlayer } from './components/BgmPlayer';
import { ContactModal } from './components/ContactModal';
import { ConfettiOverlay } from './components/ConfettiOverlay';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2000);
  }, []);

  // 첫 진입 시 은은한 컨페티 연출 (흩날리는 꽃잎 효과 없이 깔끔한 컨페티만 사용)
  useEffect(() => {
    if (!WEDDING_DATA.confetti.enabled) return;

    const timer = window.setTimeout(() => {
      confetti({
        particleCount: 45,
        spread: 68,
        startVelocity: 28,
        origin: { y: 0.25 },
        colors: ['#a8836a', '#e6c9b3', '#8a3324', '#f3e5d8', '#d4a373'],
        ticks: 160,
        disableForReducedMotion: true,
      });
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="app-frame">
      <ConfettiOverlay />
      <BgmPlayer />

      <main>
        <HeroSection />
        <InvitationSection onOpenContact={() => setContactOpen(true)} />
        <CalendarSection />
        <LocationSection onToast={showToast} />
        <GallerySection />
        <AccountSection onToast={showToast} />
      </main>

      <ShareSection onToast={showToast} />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      <div
        className={`toast ${toastVisible ? 'show' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMsg}
      </div>
    </div>
  );
}
