import { useEffect, useRef } from 'react';
import { Car } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { revealSectionTitle, revealSectionTitleWithCar } from '../animations/motion.js';

export default function Section({ id, title, icon: Icon, children, className = '', delay = 0, titleEffect = 'car' }) {
  const headRef = useRef(null);
  const carRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    if (titleEffect === 'car') {
      // Car is in front of the title: it drives in first, title follows behind it, then car drives away.
      return revealSectionTitleWithCar(headRef.current, carRef.current, titleRef.current);
    }
    return revealSectionTitle(headRef.current);
  }, [titleEffect]);

  return (
    <Reveal delay={delay}>
      <section
        aria-labelledby={`${id}-title`}
        className={`print-flat group overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60 print:translate-y-0 print:overflow-visible print:rounded-none print:border-0 print:border-t print:border-slate-300 print:p-0 print:pt-3 print:shadow-none ${className}`}
      >
        <div ref={headRef} className="mb-5 flex items-center gap-3 print:mb-2 print:!opacity-100 print:!translate-x-0">
          {/* Title block (icon + text) moves together as one unit. Car is in FRONT (right side) and pulls it in. */}
          <div ref={titleRef} className="flex min-w-0 items-center gap-3 print:!opacity-100 print:!translate-x-0">
            {Icon && (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-50 to-indigo-50 text-teal-700 ring-1 ring-teal-100 transition-colors duration-300 group-hover:from-teal-100 group-hover:to-indigo-100 print:h-auto print:w-auto print:rounded-none print:bg-transparent print:ring-0">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            )}

            <div className="min-w-0">
              <h2 id={`${id}-title`} className="text-lg font-bold tracking-tight text-slate-900 print:text-base print:uppercase print:tracking-wide">
                {title}
              </h2>
              <div className="mt-1 h-0.5 w-10 rounded-full bg-gradient-to-r from-teal-500 to-indigo-400 transition-all duration-300 group-hover:w-16 print:hidden" aria-hidden="true" />
            </div>
          </div>

          {titleEffect === 'car' && (
            <span ref={carRef} className="relative ml-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-200 print:hidden" aria-hidden="true">
              {/* Smoke puffs behind the car (animated by motion.js on exit). */}
              <span className="pointer-events-none absolute right-full top-1/2 z-0 mr-1.5 flex -translate-y-1/2 items-end gap-1">
                <span data-smoke-puff className="h-3 w-3 rounded-full bg-teal-400/55 blur-[1px]" />
                <span data-smoke-puff className="h-3.5 w-3.5 rounded-full bg-cyan-300/50 blur-[1.5px]" />
                <span data-smoke-puff className="h-2.5 w-2.5 rounded-full bg-sky-200/55 blur-[1px]" />
              </span>
              {/* Car faces right = forward travel direction. */}
              <Car className="relative z-10 h-5 w-5" />
            </span>
          )}
        </div>
        {children}
      </section>
    </Reveal>
  );
}
