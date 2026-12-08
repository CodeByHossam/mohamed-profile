export default function SkillGroups({ groups }) {
  return (
    <div className="space-y-4 print:space-y-2">
      {groups.map((group) => (
        <div key={group.title} className="break-inside-avoid">
          <h3 className="mb-2 text-sm font-semibold text-slate-900 print:mb-0">{group.title}</h3>
          <ul className="flex flex-wrap gap-2 print:block">
            {group.items.map((item) => (
              <li key={item} className="rounded-full bg-teal-50 px-3 py-1 text-sm text-teal-900 ring-1 ring-teal-200 print:inline print:bg-transparent print:p-0 print:text-slate-800 print:ring-0 print:after:content-[',_'] print:last:after:content-none">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
