import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DATA } from '../data/wedding';

export function BgmPlayer() {
  const { bgm } = WEDDING_DATA;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;

    const handleVisibilityChange = () => {
      if (document.hidden && !audio.paused) {
        audio.pause();
        setIsPlaying(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  if (!bgm.enabled) return null;

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={bgm.src} loop preload="none" />
      <button
        type="button"
        className={`bgm-btn ${isPlaying ? 'playing' : ''}`}
        onClick={togglePlay}
        aria-label={isPlaying ? '배경음악 끄기' : '배경음악 켜기'}
        title={isPlaying ? '배경음악 끄기' : '배경음악 켜기'}
      >
        {isPlaying ? <Volume2 size={17} /> : <VolumeX size={17} />}
      </button>
    </>
  );
}
