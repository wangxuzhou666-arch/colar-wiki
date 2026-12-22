// Tela 回放里「生成的款式图」：按漫画站的画法手画的平铺图（墨线、硬阴影、面料纹理），不是照片。
// 真实产品里这一步出的是对标款照片或 Studio 生成的图；这里的客户是仿真的，不放任何品牌的真实服装图。
// kind：jacket 西装外套（斜纹）、vest 西装马甲、pullover 圆领卫衣（磨毛）、highneck 高领、trousers 九分裤、wide 阔腿裤、
// dress 层叠连衣裙、skirt 百褶裙（缎面）、pleatdress 百褶连衣裙。Swatch 是配套的锯齿边面料小样，Roll 是仓里的布卷。

import { useId } from "react";

const INK = "#1a2238";

// 百褶：上沿从 x0 到 x1、下摆从 x2 到 x3，分 12 片，隔一片压暗，褶线描边。
function pleats([x0, x1, top], [x2, x3, hem]) {
  const n = 12;
  let dark = "";
  let lines = "";
  for (let i = 0; i < n; i++) {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    const xa = x0 + (x1 - x0) * t0;
    const xb = x0 + (x1 - x0) * t1;
    const xc = x2 + (x3 - x2) * t1;
    const xd = x2 + (x3 - x2) * t0;
    const yb = hem + Math.sin((Math.PI * (t0 + t1)) / 2) * 4;
    if (i % 2) dark += `M${xa} ${top}L${xb} ${top}L${xc} ${yb}L${xd} ${yb}Z`;
    if (i) lines += `M${xa} ${top}L${xd} ${yb}`;
  }
  return { dark, lines };
}
const SKIRT_PLEATS = pleats([65, 135, 36], [28, 172, 228]);
const DRESS_PLEATS = pleats([70, 130, 98], [36, 164, 222]);

function Jacket({ fill, detail, trim, tex, sleeveless }) {
  const sleeveL = "M60 40C47 44 39 52 36 62L27 188C27 192 30 195 34 195L52 195C55 195 57 193 57 190L63 96Z";
  const sleeveR = "M140 40C153 44 161 52 164 62L173 188C173 192 170 195 166 195L148 195C145 195 143 193 143 190L137 96Z";
  const body = sleeveless
    ? "M66 35L84 28L100 36L116 28L134 35C130 60 134 82 145 98C148 140 149 180 150 222L50 222C51 180 52 140 55 98C66 82 70 60 66 35Z"
    : "M60 38L84 28L100 36L116 28L140 38C146 64 148 130 150 222L50 222C52 130 54 64 60 38Z";
  return (
    <>
      <defs>
        <pattern id={tex} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#fff" strokeOpacity=".13" strokeWidth="1.4" />
        </pattern>
      </defs>
      {!sleeveless && (
        <>
          <path className="g-ink" d={sleeveL} fill={fill} />
          <path className="g-ink" d={sleeveR} fill={fill} />
          <path d={`${sleeveL}${sleeveR}`} fill={`url(#${tex})`} />
          <path className="g-line" d="M29 170L56 172M171 170L144 172" stroke={detail} />
        </>
      )}
      <path className="g-ink" d={body} fill={fill} />
      <path d={body} fill={`url(#${tex})`} />
      <path
        d={sleeveless ? "M134 90C138 130 139 180 140 221L150 222C149 180 148 140 145 98Z" : "M128 60C136 100 139 160 140 220L150 222C148 130 146 64 140 38Z"}
        fill="#000"
        opacity=".22"
      />
      <path className="g-ink" d="M86 30L100 38L114 30L106 104L100 128L94 104Z" fill="#F4F1EA" />
      <path className="g-ink" d="M84 28L71 70L80 72L99 134L94 104L86 31Z" fill={trim} />
      <path className="g-ink" d="M116 28L129 70L120 72L101 134L106 104L114 31Z" fill={trim} />
      <path className="g-line" d="M100 134L102 222" />
      <circle cx="104" cy="152" r="4.2" fill={detail} stroke={INK} strokeWidth="2" />
      <circle cx="104" cy="180" r="4.2" fill={detail} stroke={INK} strokeWidth="2" />
      <rect className="g-ink" x="62" y="164" width="28" height="32" rx="4" fill={fill} />
      <rect className="g-ink" x="112" y="164" width="28" height="32" rx="4" fill={fill} />
      <path d="M65 168H87M115 168H137" stroke={detail} strokeWidth="1.6" strokeDasharray="3 2.5" fill="none" />
      <path className="g-line" d="M68 102L88 99" strokeWidth="3" />
      <path className="g-shine" d={sleeveless ? "M64 104C61 140 60 175 58 210" : "M66 52C62 90 60 150 58 210M44 66C40 100 37 140 35 176"} />
    </>
  );
}

function Pullover({ fill, detail, trim, tex, high }) {
  const sleeves =
    "M62 42L44 52C36 58 32 66 31 76L24 186L50 188L58 100ZM138 42L156 52C164 58 168 66 169 76L176 186L150 188L142 100Z";
  const body = "M62 42C76 36 88 34 100 34C112 34 124 36 138 42L144 60L146 214L54 214L56 60Z";
  return (
    <>
      <defs>
        <pattern id={tex} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r=".9" fill="#fff" fillOpacity=".22" />
          <circle cx="4" cy="3.8" r=".7" fill={INK} fillOpacity=".12" />
        </pattern>
      </defs>
      <path className="g-ink" d={sleeves} fill={fill} />
      <path className="g-ink" d="M24 186L50 188L49 200L23 198ZM176 186L150 188L151 200L177 198Z" fill={trim} />
      <path
        d="M29 188V198M34 188V198M39 188V199M44 188V199M171 188V198M166 188V198M161 188V199M156 188V199"
        stroke={INK}
        strokeOpacity=".35"
        strokeWidth="1.3"
      />
      <path className="g-ink" d={body} fill={fill} />
      <path d={`${body}${sleeves}`} fill={`url(#${tex})`} />
      <path d="M132 64C138 110 140 160 140 212L146 214L144 60Z" fill="#000" opacity=".16" />
      <path d="M150 188L142 100L146 92L156 186Z" fill="#000" opacity=".14" />
      <path className="g-ink" d="M78 37C84 54 116 54 122 37C114 35 108 34 100 34C92 34 86 35 78 37Z" fill={trim} />
      {high ? (
        <>
          <path className="g-ink" d="M79 41C81 30 81 20 82 14L118 14C119 20 119 30 121 41C112 49 88 49 79 41Z" fill={trim} />
          <path className="g-line" d="M83 24C92 28 108 28 117 24" />
        </>
      ) : (
        <path className="g-line" d="M84 38C90 48 110 48 116 38" strokeWidth="2" />
      )}
      <path className="g-line" d="M62 42L58 100M138 42L142 100" strokeWidth="2" strokeOpacity=".6" />
      <path className="g-line" d="M56 196L62 214M144 196L138 214" />
      <path d="M57 205H143" stroke={detail} strokeOpacity=".6" strokeWidth="1.5" strokeDasharray="3 2.5" />
      <path className="g-shine" d="M66 58C63 100 62 150 61 200" />
    </>
  );
}

// 缎面的斜向光泽
function Sheen({ id }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0.35">
      <stop offset="0" stopColor="#fff" stopOpacity="0" />
      <stop offset=".38" stopColor="#fff" stopOpacity=".22" />
      <stop offset=".5" stopColor="#fff" stopOpacity="0" />
      <stop offset=".72" stopColor="#fff" stopOpacity=".14" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </linearGradient>
  );
}

function Skirt({ fill, trim, tex }) {
  const body = "M65 36L135 36C150 110 166 180 172 226C140 233 60 233 28 226C34 180 50 110 65 36Z";
  return (
    <>
      <defs>
        <Sheen id={tex} />
      </defs>
      <path className="g-ink" d={body} fill={fill} />
      <path d={SKIRT_PLEATS.dark} fill="#000" opacity=".2" />
      <path d={SKIRT_PLEATS.lines} fill="none" stroke={INK} strokeOpacity=".55" strokeWidth="1.4" />
      <path d={body} fill={`url(#${tex})`} />
      <path className="g-ink" d="M64 22L136 22L136 37L64 37Z" fill={trim} />
      <path className="g-ink" d={body} fill="none" />
    </>
  );
}

function PleatDress({ fill, trim, tex }) {
  const skirt = "M70 98L130 98C146 140 158 182 164 220C134 228 66 228 36 220C42 182 54 140 70 98Z";
  const top = "M70 26L84 20C88 40 112 40 116 20L130 26C130 44 130 52 136 62L130 92L70 92L64 62C70 52 70 44 70 26Z";
  return (
    <>
      <defs>
        <Sheen id={tex} />
      </defs>
      <path className="g-ink" d={skirt} fill={fill} />
      <path d={DRESS_PLEATS.dark} fill="#000" opacity=".2" />
      <path d={DRESS_PLEATS.lines} fill="none" stroke={INK} strokeOpacity=".55" strokeWidth="1.4" />
      <path className="g-ink" d={top} fill={fill} />
      <path d={`${top}${skirt}`} fill={`url(#${tex})`} />
      <path className="g-ink" d={skirt} fill="none" />
      <path className="g-ink" d="M69 88L131 88L131 101L69 101Z" fill={trim} />
    </>
  );
}

const LEGS = {
  slim: "M66 26L134 26L143 112L138 222L108 222L100 92L92 222L62 222L57 112Z",
  wide: "M66 26L134 26L152 120L164 226L107 226L100 92L93 226L36 226L48 120Z",
};

function Trousers({ fill, wide }) {
  const crease = wide ? "M80 60L66 224M120 60L134 224" : "M80 60L77 220M120 60L123 220";
  return (
    <>
      <path className="g-ink" d={wide ? LEGS.wide : LEGS.slim} fill={fill} />
      <path d={wide ? "M134 38L152 120L164 226L146 226L138 120Z" : "M134 38L143 112L138 222L128 222L132 112Z"} fill="#000" opacity=".18" />
      <path className="g-line" d={crease} strokeOpacity=".5" />
      <path className="g-line" d="M100 40V92M70 44L62 74M130 44L138 74" />
      <path className="g-ink" d="M65 20L135 20L135 38L65 38Z" fill={fill} />
      <path className="g-line" d="M80 20V38M120 20V38" />
      <circle cx="100" cy="29" r="3" fill="#F4F1EA" stroke={INK} strokeWidth="2" />
    </>
  );
}

function Dress({ fill }) {
  return (
    <>
      <path
        className="g-ink"
        d="M70 26L84 20C88 40 112 40 116 20L130 26C130 44 130 52 136 62L127 98C146 138 160 184 166 220C132 232 68 232 34 220C40 184 54 138 73 98L64 62C70 52 70 44 70 26Z"
        fill={fill}
      />
      <path d="M127 98C146 138 160 184 166 220L142 226C138 180 130 138 116 100Z" fill="#000" opacity=".18" />
      <path className="g-line" d="M73 98C90 103 110 103 127 98M55 140C84 149 116 149 145 140M42 184C80 195 120 195 158 184" />
      <path className="g-line" d="M88 104L82 142M112 104L118 142M74 150L66 186M100 150V190M126 150L134 186M60 194L56 222M88 196L86 226M112 196L114 226M140 194L144 222" strokeOpacity=".45" />
    </>
  );
}

const KINDS = {
  jacket: Jacket,
  vest: (p) => <Jacket {...p} sleeveless />,
  pullover: Pullover,
  highneck: (p) => <Pullover {...p} high />,
  trousers: Trousers,
  wide: (p) => <Trousers {...p} wide />,
  dress: Dress,
  skirt: Skirt,
  pleatdress: PleatDress,
};

const useTexId = () => `tex${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

// 下摆的位置（含描边）。standing 时把画框裁到这里，衣服才真的站在柱子上，不会悬着。
const HEM = { jacket: 224, pullover: 216, trousers: 224 };

// label 为空时当装饰图处理，读屏跳过。
export default function Garment({ kind, label, standing = false, ...colors }) {
  const tex = useTexId();
  const Shape = KINDS[kind];
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg className="cc-garment" viewBox={`0 0 200 ${standing ? HEM[kind] : 240}`} {...a11y}>
      <Shape {...colors} tex={tex} />
    </svg>
  );
}

// 锯齿边（花边剪剪出来的）：边长 56，每边 8 个齿。
const PINKED = (() => {
  const pts = [];
  const side = (f) => {
    for (let i = 0; i < 8; i++) pts.push(f(4 + i * 7, 4), f(7.5 + i * 7, 1));
  };
  side((a, b) => [a, b]);
  side((a, b) => [64 - b, a]);
  side((a, b) => [64 - a, 64 - b]);
  side((a, b) => [b, 64 - a]);
  return `M${pts.map((p) => p.join(" ")).join("L")}Z`;
})();

// 三种织法的纹理：斜纹、毛圈、缎面
function Weave({ id, weave }) {
  if (weave === "twill")
    return (
      <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M1 0V5" stroke="#fff" strokeOpacity=".28" strokeWidth="1.4" />
      </pattern>
    );
  if (weave === "terry")
    return (
      <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M.5 3a1.2 1.2 0 0 1 2.4 0M3.5 6a1.2 1.2 0 0 1 2.4 0" fill="none" stroke="#fff" strokeOpacity=".55" />
      </pattern>
    );
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      {[0, 0.45, 0, 0.3, 0].map((o, i) => (
        <stop key={i} offset={0.1 + i * 0.2} stopColor="#fff" stopOpacity={o} />
      ))}
    </linearGradient>
  );
}

export function Swatch({ weave, fill }) {
  const tex = useTexId();
  return (
    <svg className="cc-swatch" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <Weave id={tex} weave={weave} />
      </defs>
      <path d={PINKED} fill={fill} />
      <path d={PINKED} fill={`url(#${tex})`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  );
}

// 布卷：横放着看，长度按现货米数来（10 米一个单位），高度固定，所以几卷摆在一起能直接比多少。
export function Roll({ weave, fill, meters }) {
  const tex = useTexId();
  const end = 10 + meters / 10;
  const body = `M10 3H${end}V33H10A7 15 0 0 1 10 3Z`;
  return (
    <svg className="cc-roll" viewBox={`0 0 ${end + 10} 36`} aria-hidden="true">
      <defs>
        <Weave id={tex} weave={weave} />
      </defs>
      <path d={body} fill={fill} />
      <path d={body} fill={`url(#${tex})`} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d={`M9 25H${end}V33H10Z`} fill="#000" opacity=".2" />
      <ellipse cx={end} cy="18" rx="7" ry="15" fill={fill} stroke={INK} strokeWidth="2.6" />
      <ellipse cx={end} cy="18" rx="7" ry="15" fill="#fff" fillOpacity=".3" />
      <ellipse cx={end} cy="18" rx="4.4" ry="9.6" fill="none" stroke={INK} strokeOpacity=".5" strokeWidth="1.3" />
      <ellipse cx={end} cy="18" rx="2.2" ry="4.6" fill="#F4F1EA" stroke={INK} strokeWidth="1.8" />
    </svg>
  );
}
