import { profile } from '../data/data.js';

const link = 'underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';

export default function Header() {
  const tel = profile.phone.replace(/\s/g, '');
  return (
    <header className="animate-fade-up rounded-xl bg-slate-900 p-6 text-white motion-reduce:animate-none sm:p-8 print:animate-none print:rounded-none print:border-b-2 print:border-slate-900 print:bg-white print:p-0 print:pb-3 print:text-slate-900">
      <div className="flex flex-col-reverse items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left print:flex-row print:justify-between print:text-left">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl print:text-2xl">{profile.name}</h1>
          <p className="mt-2 font-medium text-teal-300 print:text-teal-800">{profile.headline}</p>
          <address className="mt-4 space-y-1 text-sm not-italic text-slate-200 print:mt-2 print:text-slate-800">
            <p>{profile.location}</p>
            <p><a className={link} href={`tel:${tel}`}>{profile.phone}</a></p>
            <p><a className={link} href={`mailto:${profile.email}`}>{profile.email}</a></p>
          </address>
          <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start print:hidden">
            <a href={`mailto:${profile.email}`} className="rounded-lg bg-teal-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-teal-200">
              Email me
            </a>
            <button type="button" onClick={() => window.print()} className="rounded-lg border border-white px-4 py-2 text-sm font-semibold hover:bg-white hover:text-slate-900">
              Print / Save as PDF
            </button>
          </div>
        </div>
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-44 w-36 shrink-0 rounded-lg bg-white object-cover print:h-32 print:w-24" />
      </div>
    </header>
  );
}
