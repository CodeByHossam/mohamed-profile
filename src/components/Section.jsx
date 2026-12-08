import Reveal from './Reveal.jsx';

export default function Section({ id, title, icon: Icon, children, className = '', delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <section
        aria-labelledby={`${id}-title`}
        className={`print-flat group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60 print:translate-y-0 print:rounded-none print:border-0 print:border-t print:border-slate-300 print:p-0 print:pt-3 print:shadow-none ${className}`}
      >
        <div className="mb-5 flex items-center gap-3 print:mb-2">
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
        {children}
      </section>
    </Reveal>
  );
}
