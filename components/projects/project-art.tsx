import type { Project } from "@/lib/projects";

export function ProjectArt({ project }: { project: Project }) {
  const study = project.slug === "ders-cinari";
  const furniture = project.slug === "gurkan-mobilya";
  const background = study ? "#bce1d7" : furniture ? "#ffd5b5" : "#cec4f8";
  return (
    <div className="grid h-full place-items-center overflow-hidden" style={{ background }}>
      <svg aria-hidden="true" viewBox="0 0 420 248" className="w-full max-w-lg" stroke="#252639" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx="210" cy="120" r="103" fill="#fff" opacity=".26" stroke="none" />
        <ellipse cx="210" cy="211" rx="137" ry="9" fill="#252639" opacity=".14" stroke="none"/>
        <path d="M62 85h20M72 75v20m264 47h20m-10-10v20M93 41l8 8 13-18" />
        {study ? (
          <>
            <g transform="rotate(-7 201 125)">
              <rect x="119" y="50" width="181" height="151" rx="13" fill="#252639"/>
              <rect x="112" y="43" width="181" height="151" rx="13" fill="#fffaf0"/>
              <path d="M112 81h181M143 32v25m40-25v25m40-25v25m40-25v25"/>
              {[0,1,2].map(i => <g key={i} transform={`translate(134 ${98+30*i})`}>
                <rect width="18" height="18" rx="4" fill={i===2?"#fffaf0":"#89ceb2"}/>
                {i!==2 && <path d="m4 8 5 5L20 0" strokeWidth="3"/>}
                <path d={`M34 9h${94-i*17}`}/>
              </g>)}
            </g>
            <g transform="rotate(25 290 134)">
              <rect x="277" y="55" width="25" height="122" rx="6" fill="#ffd353"/>
              <path d="M277 77h25m-25 99 13 29 12-29z" fill="#fffaf0"/>
              <path d="M290 193v10"/>
            </g>
          </>
        ) : furniture ? (
          <>
            <path d="M126 182v24h12l6-24m95 0 6 24h12v-24" fill="#ae6d49"/>
            <rect x="115" y="43" width="154" height="145" rx="6" fill="#e69c6d"/>
            <path d="M128 56h128v119H128z" fill="#ffdfab"/>
            <path d="M192 56v119m-12-72v25m24-25v25M142 70v70m10-70v39" />
            <path d="M307 163q-46-14-37-49 33 1 37 49m0-11q-4-54 30-59 9 37-30 59" fill="#84c5a8"/>
            <path d="M307 136v36"/>
            <path d="M281 164h52l-8 42h-36z" fill="#fffaf0"/>
            <path d="M283 175h48"/>
            <path d="m92 163-7-17-6 17-16 6 16 6 6 17 7-17 15-6z" fill="#ffdb52"/>
          </>
        ) : (
          <>
            <rect x="193" y="37" width="105" height="137" rx="9" fill="#fffaf0" transform="rotate(9 245 105)"/>
            <path d="m222 61 8 10 16-18m8 17 25 4m-63 13 55 9"/>
            <path d="M80 174v-27q0-9 12-11l30-6 30-32q7-8 19-8h49q12 0 21 10l27 30 41 7q14 3 14 15v22q0 9-10 9H90q-10 0-10-9z" fill="#ffd459"/>
            <path d="m143 130 25-27h54l25 27z" fill="#fffaf0"/>
            <path d="M195 103v27m11 13h14m-24-13v48m-113-30h14m210 3h14"/>
            {[135,269].map(x => <g key={x}><circle cx={x} cy="180" r="26" fill="#343449"/><circle cx={x} cy="180" r="12" fill="#fffaf0"/></g>)}
          </>
        )}
      </svg>
    </div>
  );
}
