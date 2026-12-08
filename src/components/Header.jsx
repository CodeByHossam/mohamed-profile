import { useEffect, useRef } from 'react';
import { FileText, Mail, Phone, Printer, Award, Car, Truck, Cog, Wrench } from 'lucide-react';
import { gsap } from 'gsap';
import { profile } from '../data/data.js';
import DownloadButton from './DownloadButton.jsx';
import AutoArtwork from './AutoArtwork.jsx';

const link = 'underline-offset-2 hover:text-teal-200 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300 rounded-sm transition';

export default function Header() {
  const tel = profile.phone.replace(/\s/g, '');
  const root = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !root.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero-badge', { y: -10, opacity: 0, duration: 0.6, ease: 'power2.out' });
      gsap.from('.hero-title', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.1 });
      gsap.from('.hero-copy', { y: 18, opacity: 0, duration: 0.8, ease: 'power2.out', delay: 0.25, stagger: 0.08 });
      gsap.from('.hero-photo', { scale: 0.96, opacity: 0, duration: 1, ease: 'power2.out', delay: 0.2 });
      gsap.from('.aw-car', { x: 40, opacity: 0, duration: 1.1, ease: 'power2.out', delay: 0.35 });
      gsap.from('.aw-speed path', { scaleX: 0, transformOrigin: 'left center', opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out', delay: 0.45 });
      gsap.to('.aw-gear', { rotation: 360, svgOrigin: '470 150', duration: 18, repeat: -1, ease: 'none' });
      gsap.to('.aw-gear-sm', { rotation: -360, svgOrigin: '548 232', duration: 12, repeat: -1, ease: 'none' });
      gsap.to('.aw-disc', { rotation: 360, svgOrigin: '96 150', duration: 22, repeat: -1, ease: 'none' });
      gsap.to('.aw-car', { y: -4, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <header ref={root} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white shadow-2xl shadow-slate-900/20 print:rounded-none print:bg-white print:text-slate-900 print:shadow-none print:border-b-2 print:border-slate-900">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 print:hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="absolute top-1/2 right-0 h-80 w-80 -translate-y-1/2 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        <div className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
          <AutoArtwork className="absolute -right-8 bottom-0 h-full w-full opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
        </div>
        <div className="absolute bottom-3 right-4 w-72 opacity-30 sm:w-96 lg:hidden">
          <AutoArtwork className="h-auto w-full" />
        </div>
      </div>

      <div className="relative flex flex-col-reverse items-center gap-8 p-6 sm:p-10 lg:flex-row lg:items-start lg:justify-between print:flex-row print:items-start print:justify-between print:gap-6 print:p-0 print:pb-4">
        <div className="max-w-2xl text-center lg:text-left print:text-left">
          <p className="hero-badge inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-teal-200 print:border-slate-300 print:bg-transparent print:px-0 print:text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300 print:bg-slate-600" aria-hidden="true" />
            Automotive Sales &bull; Cars &amp; Heavy Vehicles
          </p>

          <h1 className="hero-title mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl print:mt-2 print:text-3xl print:text-slate-900">
            <span className="block text-balance">{profile.name.split(' ').slice(0, 2).join(' ')}</span>
            <span className="mt-1 block bg-gradient-to-r from-teal-200 via-cyan-200 to-indigo-200 bg-clip-text text-transparent print:bg-none print:text-slate-900">
              {profile.name.split(' ').slice(2).join(' ')}
            </span>
          </h1>

          <p className="hero-copy mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-200 sm:text-lg print:mt-2 print:text-sm print:text-slate-700">
            {profile.headline}
          </p>

          <div className="hero-copy mt-5 flex flex-wrap justify-center gap-2 lg:justify-start print:hidden">
            {[
              { icon: Car, label: 'Passenger Cars' },
              { icon: Truck, label: 'Heavy Vehicles' },
              { icon: Cog, label: 'Spare Parts Sales' },
              { icon: Award, label: '17+ Years Experience' },
            ].map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm">
                <Icon className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>

          <address className="hero-copy mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm not-italic text-slate-300 lg:justify-start print:mt-3 print:justify-start print:gap-x-4 print:text-slate-800">
            <a className={`inline-flex items-center gap-2 ${link}`} href={`tel:${tel}`}>
              <Phone className="h-4 w-4 text-teal-300 print:text-slate-700" aria-hidden="true" />
              {profile.phone}
            </a>
            <a className={`inline-flex items-center gap-2 ${link}`} href={`mailto:${profile.email}`}>
              <Mail className="h-4 w-4 text-teal-300 print:text-slate-700" aria-hidden="true" />
              {profile.email}
            </a>
          </address>

          <div className="hero-copy mt-7 flex flex-wrap justify-center gap-3 lg:justify-start print:hidden">
            <DownloadButton
              href="/docs/Mansoura_University_Commerce_Bachelor.pdf"
              label="Download University Certificate"
              variant="primary"
              icon={FileText}
            />
            <DownloadButton
              href="/docs/UAE_Accreditation.pdf"
              label="Download UAE Accreditation"
              variant="secondary"
              icon={FileText}
            />
          </div>

          <div className="hero-copy mt-4 flex flex-wrap justify-center gap-3 lg:justify-start print:hidden">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-teal-50 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email me
            </a>
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300">
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print / Save as PDF
            </button>
          </div>

          <div className="hero-copy mt-6 flex items-center justify-center gap-4 text-slate-400 lg:justify-start print:hidden" aria-label="Automotive focus">
            <span className="flex items-center gap-2 text-xs tracking-wide uppercase"><Wrench className="h-4 w-4 text-teal-300/80" aria-hidden="true" />Genuine parts</span>
            <span className="h-1 w-1 rounded-full bg-slate-500" aria-hidden="true" />
            <span className="flex items-center gap-2 text-xs tracking-wide uppercase"><Cog className="h-4 w-4 text-teal-300/80" aria-hidden="true" />Sales &amp; support</span>
          </div>
        </div>

        <div className="hero-photo relative shrink-0">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-teal-400/40 via-indigo-400/20 to-transparent blur-sm print:hidden" />
            <div aria-hidden="true" className="absolute -inset-1 rounded-[1.35rem] bg-gradient-to-br from-teal-300/60 to-indigo-400/40 print:hidden" />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="relative h-56 w-44 rounded-[1.25rem] border-4 border-white/10 object-cover object-top shadow-2xl shadow-black/30 sm:h-72 sm:w-52 print:h-36 print:w-28 print:rounded-lg print:border-slate-200 print:shadow-none"
            />
          </div>
          <div className="mx-auto mt-3 w-max rounded-xl border border-white/10 bg-slate-900/85 px-4 py-2 text-center backdrop-blur-sm print:hidden">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-200">Sales Executive</p>
            <p className="text-xs text-slate-300">Cars &amp; Heavy Vehicles</p>
          </div>
        </div>
      </div>
    </header>
  );
}
