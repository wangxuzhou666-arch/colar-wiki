// 冰箱里的九样食材，扁平漫画风 SVG（墨线描边），不用 emoji。

const INK = "#1a2238";

const SHAPES = {
  egg: (
    <>
      <path d="M32 9c-10 0-17 14-17 25.5S22.5 54 32 54s17-8 17-19.5S42 9 32 9z" fill="#fff8ea" />
      <path d="M24.5 22c1.6-4 4.2-6.6 7-7.2" fill="none" strokeWidth="2.2" />
    </>
  ),
  tomato: (
    <>
      <circle cx="32" cy="37" r="18" fill="#e5412f" />
      <path d="M21 22c4 2 8 1.5 11-3 3 4.5 7 5 11 3-2.5 4-6.5 5.5-11 5.5S23.5 26 21 22z" fill="#3fa34d" />
      <path d="M32 19v-7" fill="none" />
      <path d="M41 32c1.5 2 2 4 1.5 6" fill="none" stroke="#fff" strokeWidth="2.4" />
    </>
  ),
  rice: (
    <>
      <path d="M14 30c1.5-9 9-14 18-14s16.5 5 18 14z" fill="#fff" />
      <path d="M10 31h44c0 12-9.5 21-22 21S10 43 10 31z" fill="#7fb3d5" />
      <path d="M24 24.5l2.5 1M30 21l2.5 1M37 24l2.5 1M27.5 28l2.5 1" fill="none" strokeWidth="2.2" />
      <path d="M15 39h34" fill="none" stroke="#fff" strokeWidth="2.4" />
    </>
  ),
  scallion: (
    <g transform="rotate(-32 32 32)">
      <rect x="20" y="6" width="8" height="52" rx="4" fill="#5dbb63" />
      <rect x="20" y="41" width="8" height="17" rx="4" fill="#f6f1df" />
      <rect x="33" y="10" width="8" height="48" rx="4" fill="#5dbb63" />
      <rect x="33" y="41" width="8" height="17" rx="4" fill="#f6f1df" />
    </g>
  ),
  tofu: (
    <>
      <path d="M32 13l19 9.5v21L32 53 13 43.5v-21z" fill="#fff3d6" />
      <path d="M13 22.5l19 9.5 19-9.5M32 32v21" fill="none" />
      <path d="M17 26.5l3 1.5" fill="none" strokeWidth="2.2" />
    </>
  ),
  noodles: (
    <>
      {[18, 25, 32, 39, 46].map((x) => (
        <path
          key={x}
          d={`M${x} 9c-3 5 3 8 0 13s3 8 0 13 3 8 0 13 3 5 0 7`}
          fill="none"
          stroke={INK}
          strokeWidth="6"
        />
      ))}
      {[18, 25, 32, 39, 46].map((x) => (
        <path
          key={`n${x}`}
          d={`M${x} 9c-3 5 3 8 0 13s3 8 0 13 3 8 0 13 3 5 0 7`}
          fill="none"
          stroke="#f2b33d"
          strokeWidth="3"
        />
      ))}
      <rect x="13" y="29" width="38" height="8" rx="2" fill="#d93226" />
    </>
  ),
  butter: (
    <>
      <path d="M10 31l22-10 22 9v14L32 54 10 45z" fill="#ffe07a" />
      <path d="M10 31l22 9.5L54 30M32 40.5V54" fill="none" />
      <path d="M10 37l22 9.5L54 36" fill="none" strokeWidth="2.2" strokeDasharray="0" />
      <path d="M10 37v8l22 9 22-10v-8l-22 10.5z" fill="#3a7bd5" />
    </>
  ),
  steak: (
    <>
      <path
        d="M13 34c0-12 10-21 23-21 9.5 0 15.5 6 15.5 14.5 0 10-8.5 14-13.5 17.5-6 4-10.5 9-17.5 7.5C15.5 51.5 13 45 13 34z"
        fill="#b5473a"
      />
      <path d="M19 33c0-8.5 7.5-14.5 16-14.5 6.5 0 10.5 4 10.5 9.5" fill="none" stroke="#f4e3d3" strokeWidth="3.2" />
      <circle cx="31" cy="35" r="4.5" fill="#f4e3d3" />
    </>
  ),
  lobster: (
    <>
      <path d="M28 22c-3.5-6.5-8.5-9.5-13-10.5M36 22c3.5-6.5 8.5-9.5 13-10.5" fill="none" strokeWidth="2.2" />
      <path d="M22.5 29c-7-1.5-11.5-7.5-10-14 4 .5 6 3.5 6 3.5s1-4.5 4.5-5c2.5 6.5.5 12.5-.5 15.5z" fill="#e5412f" />
      <path d="M41.5 29c7-1.5 11.5-7.5 10-14-4 .5-6 3.5-6 3.5s-1-4.5-4.5-5c-2.5 6.5-.5 12.5.5 15.5z" fill="#e5412f" />
      <ellipse cx="32" cy="35" rx="8.5" ry="12.5" fill="#e5412f" />
      <path d="M26 46h12l-6 11z" fill="#e5412f" />
      <path d="M25 37h14M26 42h12" fill="none" strokeWidth="2.2" />
      <circle cx="29" cy="27" r="1.6" fill={INK} stroke="none" />
      <circle cx="35" cy="27" r="1.6" fill={INK} stroke="none" />
    </>
  ),
};

export default function Ingredient({ name, className = "" }) {
  return (
    <svg
      className={`cc-ing-icon ${className}`}
      viewBox="0 0 64 64"
      aria-hidden="true"
      stroke={INK}
      strokeWidth="2.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {SHAPES[name]}
    </svg>
  );
}
