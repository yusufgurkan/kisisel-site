export function DeskArt() {
  return (
    <svg viewBox="0 0 320 270" aria-hidden="true" className="hidden w-full sm:block" fill="none" stroke="#222638" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="156" cy="136" r="115" fill="#ffda6a" stroke="none" />
      <ellipse cx="158" cy="226" rx="133" ry="9" fill="#222638" opacity=".12" stroke="none" />
      <path d="M26 86h24M38 74v24m220-34h20m-10-10v20M74 45l6 6 12-16"/>
      <g transform="rotate(-6 145 153)">
        <rect x="55" y="77" width="191" height="129" rx="12" fill="#242639"/>
        <rect x="49" y="71" width="191" height="129" rx="12" fill="#fffaf0"/>
        <path d="M49 99h191"/>
        {[66,79,92].map(x => <circle key={x} cx={x} cy="85" r="2" fill="#222638"/>)}
        <path d="M28 199h235l-13 15H41z" fill="#cec4f8"/>
        <path d="m114 129-22 19 22 19m55-38 22 19-22 19m-20-49-15 59" strokeWidth="7"/>
      </g>
      <path d="M238 178h55v23q0 24-27 24t-28-24z" fill="#99d7ba"/>
      <path d="M294 186q28-1 4 21h-5m-38-43q-10-9 0-18t0-17m18 35q-10-9 0-19"/>
      <path d="m204 36 9 21 22 8-22 8-9 22-8-22-22-8 22-8z" fill="#fffaf0"/>
    </svg>
  );
}
