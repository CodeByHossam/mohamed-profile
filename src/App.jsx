import { Briefcase, GraduationCap, Award, Languages, User, Wrench, Sparkles, Mail, Phone } from 'lucide-react';
import Header from './components/Header.jsx';
import Section from './components/Section.jsx';
import Experience from './components/Experience.jsx';
import SkillGroups from './components/SkillGroups.jsx';
import { profile, competencies, technicalSkills, education, certifications, languages, personalSkills } from './data/data.js';

const levelWidth = { Native: '100%', Fluent: '92%' };

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-slate-50 to-slate-100 text-slate-800 print:bg-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-dot-pattern opacity-60 print:hidden" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-indigo-100/50 to-transparent print:hidden" />

      <div className="relative mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-10 print:max-w-none print:space-y-4 print:p-0">
        <Header />

        <main className="space-y-6 print:space-y-4">
          <Section id="summary" title="Professional Summary" icon={User} delay={60}>
            <p className="max-w-4xl text-[15px] leading-7 text-slate-700">{profile.summary}</p>
          </Section>

          <Section id="competencies" title="Core Competencies" icon={Sparkles} delay={120}>
            <SkillGroups groups={competencies} />
          </Section>

          <Section id="experience" title="Professional Experience" icon={Briefcase} delay={180}>
            <Experience />
          </Section>

          <div className="grid gap-6 lg:grid-cols-2 print:grid-cols-2 print:gap-4">
            <Section id="technical" title="Technical Skills" icon={Wrench} delay={220} className="h-full" titleEffect="slide">
              <SkillGroups groups={technicalSkills} />
            </Section>

            <Section id="personal" title="Personal Skills" icon={User} delay={260} className="h-full" titleEffect="slide">
              <ul className="grid gap-3 sm:grid-cols-2 print:block print:space-y-1">
                {personalSkills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2 text-sm text-slate-700">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 print:bg-slate-500" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          <div className="grid gap-6 md:grid-cols-3 print:grid-cols-3 print:gap-4">
            <Section id="education" title="Education" icon={GraduationCap} delay={300} className="h-full" titleEffect="slide">
              <h3 className="font-semibold text-slate-900">{education.degree}</h3>
              <p className="mt-1 text-sm text-slate-700">{education.school}</p>
              <p className="mt-2 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 print:rounded-none print:bg-transparent print:p-0">
                {education.details}
              </p>
            </Section>

            <Section id="certifications" title="Certifications" icon={Award} delay={340} className="h-full" titleEffect="slide">
              <ul className="space-y-3 text-sm text-slate-700">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-100 print:hidden">
                      <Award className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="languages" title="Languages" icon={Languages} delay={380} className="h-full" titleEffect="slide">
              <ul className="space-y-4">
                {languages.map((lang, i) => (
                  <li key={lang.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-900">{lang.name}</span>
                      <span className="text-slate-500">{lang.level}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200 print:hidden" aria-hidden="true">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-1000 ease-out"
                        style={{ width: levelWidth[lang.level] || '80%', transitionDelay: `${400 + i * 120}ms` }}
                      />
                    </div>
                    <p className="sr-only print:not-sr-only print:mt-0 print:text-sm print:text-slate-700">{lang.level}</p>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </main>

        <footer className="rounded-2xl bg-slate-950 px-6 py-7 text-slate-100 shadow-lg print:rounded-none print:bg-transparent print:px-0 print:py-2 print:text-slate-800 print:shadow-none">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-lg font-semibold tracking-tight text-white print:text-slate-900">{profile.name}</p>
              <p className="mt-1 text-sm font-medium text-slate-200 print:text-slate-700">Automotive Sales Executive &bull; Customer Relations &amp; Sales Operations</p>
              <p className="mt-3 text-sm leading-6 text-slate-300 print:text-slate-700">
                <a className="underline decoration-slate-500 underline-offset-2 hover:text-white hover:decoration-teal-300" href={`mailto:${profile.email}`}>{profile.email}</a>
                <span className="mx-2 text-slate-500" aria-hidden="true">|</span>
                <a className="underline decoration-slate-500 underline-offset-2 hover:text-white hover:decoration-teal-300" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15 hover:border-teal-300/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300 print:border-slate-300 print:bg-transparent print:text-slate-800" aria-label="Email">
                <Mail className="h-4 w-4 text-teal-200 print:text-slate-700" aria-hidden="true" />
                <span>Email</span>
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15 hover:border-teal-300/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300 print:border-slate-300 print:bg-transparent print:text-slate-800" aria-label="Phone">
                <Phone className="h-4 w-4 text-teal-200 print:text-slate-700" aria-hidden="true" />
                <span>Call</span>
              </a>
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15 hover:border-teal-300/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300 print:hidden" aria-label="LinkedIn profile">
                  <svg className="h-4 w-4 text-teal-200" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>
          <div className="mt-5 border-t border-white/15 pt-4 text-sm leading-6 text-slate-200 print:border-slate-200 print:text-slate-700">
            <p>&copy; {new Date().getFullYear()} {profile.name}. Professional profile based on official CV information.</p>
            <p className="mt-1 text-slate-300 print:text-slate-600">Open to automotive sales opportunities.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
