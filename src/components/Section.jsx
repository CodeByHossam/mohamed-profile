import Reveal from './Reveal.jsx';

export default function Section({ id, title, children }) {
  return (
    <Reveal>
      <section aria-labelledby={`${id}-title`} className="rounded-xl bg-white p-6 shadow-sm print:rounded-none print:p-0 print:shadow-none">
        <h2 id={`${id}-title`} className="mb-4 break-after-avoid border-b-2 border-teal-700 pb-1 text-lg font-bold uppercase tracking-wide text-slate-900 print:mb-2">
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}
