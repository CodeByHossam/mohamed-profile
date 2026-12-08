import { useEffect, useRef, useState } from 'react';

// Fades content in when it scrolls into view. Content is always visible in print
// and for people who prefer reduced motion.
export default function Reveal({ children }) {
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
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${shown ? 'animate-fade-up' : 'opacity-0'} motion-reduce:animate-none motion-reduce:opacity-100 print:animate-none print:opacity-100`}
    >
      {children}
    </div>
  );
}
