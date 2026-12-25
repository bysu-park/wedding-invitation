import { ReactNode, useEffect, useRef, useState } from 'react';

interface FadeSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function FadeSection({ children, className = '', id }: FadeSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`section fade-section ${visible ? 'visible' : ''} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
