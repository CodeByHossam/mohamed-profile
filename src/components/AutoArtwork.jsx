export default function AutoArtwork({ className = '' }) {
  return (
    <svg viewBox="0 0 620 420" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="aw-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="aw-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <g className="aw-speed">
        <path d="M70 330C90 210 180 130 310 118" stroke="url(#aw-stroke)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="6 10" opacity="0.55" />
        <path d="M98 338C118 232 196 164 314 150" stroke="url(#aw-stroke)" strokeWidth="1" strokeLinecap="round" strokeDasharray="4 10" opacity="0.35" />
        <path d="M40 300L110 292" stroke="#5eead4" strokeOpacity="0.25" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M28 276L92 272" stroke="#5eead4" strokeOpacity="0.18" strokeWidth="1" strokeLinecap="round" />
        <path d="M52 252L100 252" stroke="#5eead4" strokeOpacity="0.14" strokeWidth="1" strokeLinecap="round" />
      </g>

      <g className="aw-car" opacity="0.95">
        <path d="M120 292L150 248C156 240 166 228 186 224L286 214C302 212 314 218 328 232L372 276L438 286C454 288 466 298 472 314L478 334H442C438 314 422 300 402 300C382 300 366 314 362 334H236C232 314 216 300 196 300C176 300 160 314 156 334H120V292Z" fill="url(#aw-fill)" stroke="url(#aw-stroke)" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M214 228L286 222C298 220 308 224 318 236L344 266H184L204 238C208 232 210 230 214 228Z" fill="rgba(94,234,212,0.06)" stroke="url(#aw-stroke)" strokeWidth="1.2" />
        <line x1="268" y1="222" x2="260" y2="268" stroke="#5eead4" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M150 286H470" stroke="#5eead4" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M126 302H146" stroke="#818cf8" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="196" cy="334" r="30" fill="#0f172a" fillOpacity="0.35" stroke="url(#aw-stroke)" strokeWidth="1.8" />
        <circle className="aw-wheel" cx="196" cy="334" r="20" stroke="#5eead4" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="196" cy="334" r="5" fill="#5eead4" fillOpacity="0.7" />
        <path d="M196 314V354M176 334H216M182 320L210 348M210 320L182 348" stroke="#5eead4" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="402" cy="334" r="30" fill="#0f172a" fillOpacity="0.35" stroke="url(#aw-stroke)" strokeWidth="1.8" />
        <circle className="aw-wheel" cx="402" cy="334" r="20" stroke="#5eead4" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="402" cy="334" r="5" fill="#5eead4" fillOpacity="0.7" />
        <path d="M402 314V354M382 334H422M388 320L416 348M416 320L388 348" stroke="#5eead4" strokeOpacity="0.25" strokeWidth="1" />
        <path d="M448 294L472 298L476 314L452 312Z" fill="#fde68a" fillOpacity="0.25" stroke="#fde68a" strokeOpacity="0.55" strokeWidth="1" />
      </g>

      <g className="aw-gear" transform="translate(470 150)">
        <circle r="54" stroke="url(#aw-stroke)" strokeWidth="1.5" fill="rgba(99,102,241,0.05)" />
        <circle r="34" stroke="url(#aw-stroke)" strokeWidth="1.2" />
        <circle r="12" stroke="#818cf8" strokeOpacity="0.7" strokeWidth="1.2" fill="rgba(129,140,248,0.12)" />
        {[0,45,90,135,180,225,270,315].map((a) => (
          <rect key={a} x="-7" y="-62" width="14" height="16" rx="2" fill="rgba(94,234,212,0.10)" stroke="#5eead4" strokeOpacity="0.55" strokeWidth="1" transform={`rotate(${a})`} />
        ))}
        {[0,60,120,180,240,300].map((a) => (
          <circle key={a} cx="0" cy="-24" r="3" fill="#5eead4" fillOpacity="0.45" transform={`rotate(${a})`} />
        ))}
      </g>

      <g className="aw-gear-sm" transform="translate(548 232)">
        <circle r="30" stroke="url(#aw-stroke)" strokeWidth="1.2" fill="rgba(94,234,212,0.04)" />
        <circle r="16" stroke="#5eead4" strokeOpacity="0.5" strokeWidth="1" />
        <circle r="5" fill="#5eead4" fillOpacity="0.55" />
        {[0,60,120,180,240,300].map((a) => (
          <rect key={a} x="-5" y="-36" width="10" height="12" rx="2" fill="rgba(129,140,248,0.10)" stroke="#818cf8" strokeOpacity="0.55" strokeWidth="1" transform={`rotate(${a})`} />
        ))}
      </g>

      <g className="aw-disc" transform="translate(96 150)" opacity="0.8">
        <circle r="42" stroke="url(#aw-stroke)" strokeWidth="1.2" />
        <circle r="28" stroke="#5eead4" strokeOpacity="0.35" strokeWidth="1" />
        <circle r="12" stroke="#5eead4" strokeOpacity="0.5" strokeWidth="1" fill="rgba(94,234,212,0.05)" />
        {[0,72,144,216,288].map((a) => (
          <circle key={a} cx="0" cy="-20" r="4" stroke="#818cf8" strokeOpacity="0.6" strokeWidth="1" transform={`rotate(${a})`} />
        ))}
        {[30,150,270].map((a) => (
          <path key={a} d="M-6 -30 A18 18 0 0 1 6 -30" stroke="#5eead4" strokeOpacity="0.35" strokeWidth="1.2" transform={`rotate(${a})`} />
        ))}
      </g>

      {[[560,90],[40,260],[300,92],[565,340]].map(([x,y],i)=>(
        <g key={i} transform={`translate(${x} ${y})`} opacity="0.55">
          <polygon points="0,-8 7,-4 7,4 0,8 -7,4 -7,-4" stroke="#5eead4" strokeWidth="1" fill="rgba(94,234,212,0.05)" />
          <circle r="2" fill="#5eead4" fillOpacity="0.5" />
        </g>
      ))}

      <g transform="translate(388 78)" opacity="0.8">
        <rect x="0" y="0" width="164" height="34" rx="6" stroke="#5eead4" strokeOpacity="0.3" fill="rgba(15,23,42,0.35)" />
        <text x="14" y="21" fontFamily="ui-sans-serif, system-ui" fontSize="9.5" fontWeight="700" letterSpacing="1.8" fill="#99f6e4">CARS / TRUCKS / SPARE PARTS</text>
      </g>
    </svg>
  );
}
