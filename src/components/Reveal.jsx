import { useEffect, useRef, useState } from 'react';

// Fades content in when it scrolls into view. Content is always visible in print
// and for people who prefer reduced motion.
export default function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealForPrint = () => setShown(true);
    window.addEventListener('beforeprint', revealForPrint);
    return () => window.removeEventListener('beforeprint', revealForPrint);
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      style={{ animationDelay: shown ? `${delay}ms` : undefined }}
      className={`${shown ? 'animate-fadeInUp' : 'opacity-0 translate-y-4'} motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:translate-y-0 print:!animate-none print:!opacity-100 print:!translate-y-0`}
    >
      {children}
    </div>
  );
}
