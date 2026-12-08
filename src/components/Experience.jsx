import { CalendarDays, MapPin } from 'lucide-react';
import { experience } from '../data/data.js';

export default function Experience() {
  return (
    <ol className="relative space-y-6 pl-2 sm:pl-4 print:space-y-3 print:pl-0">
      <div aria-hidden="true" className="absolute left-[1.1rem] top-2 bottom-2 w-px bg-gradient-to-b from-teal-400 via-indigo-300 to-slate-200 sm:left-[1.6rem] print:hidden" />
      {experience.map((job, index) => (
        <li key={`${job.company}-${job.dates}`} className="relative break-inside-avoid pl-10 sm:pl-12 print:pl-0">
          <div aria-hidden="true" className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-teal-500 to-indigo-500 text-[10px] font-bold text-white shadow-md shadow-teal-900/10 sm:left-0 print:hidden">
            {index + 1}
          </div>

          <article className="print-flat rounded-xl border border-slate-200/80 bg-slate-50/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-md print:rounded-none print:border-0 print:border-l-2 print:border-slate-300 print:bg-transparent print:p-0 print:pl-4 print:shadow-none">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">{job.role}</h3>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  <span className="font-semibold text-slate-900">{job.company}</span>
                  <span className="mx-2 text-slate-300 print:text-slate-400" aria-hidden="true">|</span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <MapPin className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
                    {job.place}
                  </span>
                </p>
              </div>
              <p className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-teal-600 to-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-sm print:rounded-none print:bg-none print:px-0 print:py-0 print:text-slate-700 print:shadow-none">
                <CalendarDays className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
                {job.dates}
              </p>
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 print:mt-2 print:space-y-1">
              {job.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500 print:bg-slate-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}
