import { experience } from '../data/data.js';

export default function Experience() {
  return (
    <ol className="space-y-6 print:space-y-3">
      {experience.map((job) => (
        <li key={`${job.company}-${job.dates}`} className="break-inside-avoid border-l-2 border-slate-300 pl-4">
          <div className="flex flex-col justify-between gap-1 sm:flex-row print:flex-row">
            <h3 className="font-semibold text-slate-900">{job.role}</h3>
            <p className="shrink-0 text-sm font-medium text-teal-800">{job.dates}</p>
          </div>
          <p className="text-sm text-slate-600">{job.company} · {job.place}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm print:mt-1 print:space-y-0">
            {job.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </li>
      ))}
    </ol>
  );
}
