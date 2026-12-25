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

  // 상단에서 3초 간격으로 은은한 컨페티 연출 (탭 비활성화 시 자동 일시정지)
  useEffect(() => {
    if (!WEDDING_DATA.confetti.enabled) return;

    const fireBurst = () => {
      if (document.hidden) return;
      confetti({
        particleCount: 38,
        spread: 68,
        startVelocity: 28,
        origin: { x: 0.5, y: 0.18 },
        colors: ['#a8836a', '#e6c9b3', '#8a3324', '#f3e5d8', '#d4a373'],
        ticks: 160,
        disableForReducedMotion: true,
      });
    };

    const initialTimer = window.setTimeout(fireBurst, 350);
    const intervalId = window.setInterval(fireBurst, 3000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="app-frame">
      <BgmPlayer />

      <main>
        <HeroSection onToast={showToast} />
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
