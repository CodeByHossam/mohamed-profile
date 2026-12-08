import Header from './components/Header.jsx';
import Section from './components/Section.jsx';
import Experience from './components/Experience.jsx';
import SkillGroups from './components/SkillGroups.jsx';
import { profile, competencies, technicalSkills, education, certifications, languages, personalSkills } from './data/data.js';

export default function App() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8 print:max-w-none print:space-y-4 print:p-0">
      <Header />
      <main className="space-y-6 print:space-y-4">
        <Section id="summary" title="Professional Summary">
          <p className="leading-relaxed">{profile.summary}</p>
        </Section>
        <Section id="competencies" title="Core Competencies">
          <SkillGroups groups={competencies} />
        </Section>
        <Section id="experience" title="Professional Experience">
          <Experience />
        </Section>
        <div className="print:break-inside-avoid">
          <Section id="technical" title="Technical Skills">
            <SkillGroups groups={technicalSkills} />
          </Section>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 print:grid-cols-2 print:gap-4">
          <Section id="education" title="Education">
            <h3 className="font-semibold text-slate-900">{education.degree}</h3>
            <p className="text-sm">{education.school}</p>
            <p className="text-sm text-slate-600">{education.details}</p>
          </Section>
          <Section id="certifications" title="Certifications">
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </Section>
          <Section id="languages" title="Languages">
            <ul className="space-y-1 text-sm">
              {languages.map((l) => <li key={l.name}><strong>{l.name}:</strong> {l.level}</li>)}
            </ul>
          </Section>
          <Section id="personal" title="Personal Skills">
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {personalSkills.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </Section>
        </div>
      </main>
    </div>
  );
}
