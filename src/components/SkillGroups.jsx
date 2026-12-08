export default function SkillGroups({ groups }) {
  return (
    <div className="space-y-5 print:space-y-2">
      {groups.map((group, idx) => (
        <div key={group.title} className="break-inside-avoid rounded-xl border border-slate-100 bg-slate-50/50 p-4 print:rounded-none print:border-0 print:bg-transparent print:p-0">
          <div className="mb-3 flex items-center gap-2 print:mb-1">
            <span className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 text-[10px] font-bold tracking-wide ${idx % 2 === 0 ? 'bg-teal-100 text-teal-800' : 'bg-indigo-100 text-indigo-800'} print:hidden`}>
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h3 className="text-sm font-semibold text-slate-900">{group.title}</h3>
          </div>
          <ul className="flex flex-wrap gap-2 print:block">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 transition-colors duration-200 hover:bg-blue-100 hover:text-blue-800 print:inline print:rounded-none print:border-0 print:bg-transparent print:p-0 print:text-slate-800 print:after:content-[',_'] print:last:after:content-none"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
