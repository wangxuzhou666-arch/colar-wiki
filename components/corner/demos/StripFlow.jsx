"use client";

// 塔台（flightstrip）的流动演示：一个 session 跑出来的几千行输出在几个窗口里往上滚，最下面一排顺着线流进纸条。
// 关键的一行流到纸条上，对应的格子跟着变：目标打勾、上下文变多。它停下来问你的时候，输出也停了，
// 纸条变成「等你回复」，等待的分钟数往上走。flightstrip 不能替你回复，所以这里也不演回复：
// 点纸条上的任一格，在上方展开它背后的内容，和在 flightstrip 里点开看详情一样。
// 连线按实际布局量出来画（ResizeObserver），换屏宽也对得上；滚出视口时暂停滚动和计时，也不再出声。

import { useEffect, useId, useRef, useState } from "react";
import { STRIP_FLOW, STRIP_LINES } from "@/lib/corner-demos";
import { POP, TICK, useSound } from "../Sound";

const CELLS = ["goals", "progress", "context", "status"];
const TOTAL = 5; // 目标总数
const CTX_LINE = 400; // K：flightstrip 默认的上下文提醒线
// 最下面一排有几个窗口，从左到右各连到纸条的哪一格
const WIRE_TO = { 1: ["status"], 2: ["goals", "status"], 3: ["goals", "progress", "status"] };
const START = { done: 1, ctx: 64, progress: "mapping", needs: false, waited: 0 };
const END = { done: 2, ctx: 88, progress: "ask", needs: true, waited: 7 };
// 剧情：什么时候从最下面一排的最左 / 最右窗口流出哪一行，流到后纸条哪几格变了、变成什么。
// 问你的那一行（hold）流出后一直留在窗口里，直到重播
const STORY = [
  { at: 2200, from: "first", fire: "mapped", cells: ["goals", "progress", "context"], patch: { done: 2, ctx: 71, progress: "mapped" }, tone: TICK },
  { at: 5400, from: "last", fire: "ask", hold: true, cells: ["progress", "context", "status"], patch: { ctx: 88, progress: "ask", needs: true }, tone: POP },
];
const FLOW_MS = 700; // 光点从窗口流到纸条的时长，和 CSS 里的 cc-sf-packet 一致
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fill = (text, vars) => Object.entries(vars).reduce((out, [k, v]) => out.replace(`{${k}}`, v), text);

// 每个窗口从不同的位置开始滚、速度也不同；列表接两遍，滚到一半无缝接上
const LOGS = Array.from({ length: 6 }, (_, i) => {
  const k = (i * 5) % STRIP_LINES.length;
  const lines = [...STRIP_LINES.slice(k), ...STRIP_LINES.slice(0, k)];
  return [...lines, ...lines];
});
const lineKind = (line) => {
  if (line.startsWith("?")) return "is-ask";
  if (/Error|exit code 1|threshold/.test(line)) return "is-err";
  if (/passed|Done|checked/.test(line)) return "is-ok";
  if (line.startsWith("⏺")) return "is-tool";
  return undefined;
};

// 「已读多少行」单独一个组件：它每 0.16 秒变一次，不拖着整张图重画
function LineCount({ running, label, lang }) {
  const [n, setN] = useState(2418);
  useEffect(() => {
    if (!running || reducedMotion()) return;
    const id = setInterval(() => setN((x) => x + 3 + Math.floor(Math.random() * 9)), 160);
    return () => clearInterval(id);
  }, [running]);
  return (
    <span className="cc-sf-count">
      <b>{n.toLocaleString(lang === "zh" ? "zh-CN" : "en-US")}</b> {label}
    </span>
  );
}

export default function StripFlow({ lang }) {
  const t = STRIP_FLOW[lang];
  const { pop } = useSound();
  const popId = useId();
  const boxRef = useRef(null);
  const stripRef = useRef(null);
  const termRefs = useRef([]);
  const cellRefs = useRef({});
  const wiresRef = useRef([]);
  const started = useRef(false);
  const seen = useRef(false); // 正在视口里：滚走以后剧情照常走完，但不出声
  const [geo, setGeo] = useState(null);
  const [visible, setVisible] = useState(false);
  const [run, setRun] = useState(0);
  const [s, setS] = useState(START);
  const [fire, setFire] = useState(null);
  const [hits, setHits] = useState({});
  const [open, setOpen] = useState(null);

  // 量出最下面一排窗口和纸条各格的位置画连线：从窗口底边中点弯到纸条上沿那一格的正中
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      if (!stripRef.current) return; // 切走时监听会晚一步触发，这时画面已经拆掉了
      const b = box.getBoundingClientRect();
      const top = stripRef.current.getBoundingClientRect().top - b.top;
      const shown = termRefs.current
        .map((el, i) => el && el.offsetParent && { i, r: el.getBoundingClientRect() }) // 手机上藏起来的窗口不算
        .filter(Boolean);
      const lowest = Math.max(...shown.map((x) => x.r.bottom));
      const row = shown.filter((x) => x.r.bottom > lowest - 2).sort((a, z) => a.r.left - z.r.left);
      const to = WIRE_TO[row.length] || CELLS;
      const f = (v) => v.toFixed(1);
      const wires = row.map(({ i, r }, k) => {
        const c = cellRefs.current[to[k % to.length]].getBoundingClientRect();
        const sx = r.left + r.width / 2 - b.left;
        const sy = r.bottom - b.top;
        const ex = c.left + c.width / 2 - b.left;
        const my = (sy + top) / 2;
        return { term: i, d: `M${f(sx)} ${f(sy)}C${f(sx)} ${f(my)} ${f(ex)} ${f(my)} ${f(ex)} ${f(top)}` };
      });
      wiresRef.current = wires;
      setGeo({ w: b.width, h: b.height, wires });
    };
    measure();
    const ro = new ResizeObserver(measure);
    [box, box.querySelector(".cc-sf-terms"), stripRef.current].forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);

  // 进入视口才开演；滚出去就暂停
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        seen.current = entry.isIntersecting;
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          setRun(1);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (run === 0) return;
    // 这一行从哪个窗口流出：按当时的布局取最下面一排的最左或最右
    const fireOf = (ev, id) => {
      const wires = wiresRef.current;
      const w = ev.from === "first" ? wires[0] : wires[wires.length - 1];
      return w ? { id, term: w.term, key: ev.fire, hold: Boolean(ev.hold) } : null;
    };
    setOpen(null);
    setHits({});
    if (reducedMotion()) {
      setS(END);
      setFire(fireOf(STORY[STORY.length - 1], `${run}-end`));
      return;
    }
    setS(START);
    setFire(null);
    const timers = STORY.flatMap((ev, k) => [
      setTimeout(() => setFire(fireOf(ev, `${run}-${k}`)), ev.at),
      setTimeout(() => {
        setS((x) => ({ ...x, ...ev.patch }));
        setHits((h) => ({ ...h, ...Object.fromEntries(ev.cells.map((c) => [c, (h[c] || 0) + 1])) }));
        if (seen.current) pop(ev.tone);
      }, ev.at + FLOW_MS),
    ]);
    return () => timers.forEach(clearTimeout);
  }, [run, pop]);

  // 等你回复之后，等待的分钟数往上走到 7（样例数据里等了 7 分钟），快进着走
  useEffect(() => {
    if (!s.needs || s.waited >= END.waited || !visible) return;
    const id = setTimeout(() => setS((x) => ({ ...x, waited: x.waited + 1 })), 650);
    return () => clearTimeout(id);
  }, [s.needs, s.waited, visible]);

  // 展开的说明：按 Esc 收起并把焦点还给那一格；点别处也收起。
  // 外壳也在听 Esc（回封面），所以在捕获阶段先拦下，这一下只收起说明。
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      setOpen(null);
      cellRefs.current[open]?.focus();
    };
    const onDown = (e) => {
      if (!(e.target instanceof Element) || !e.target.closest(".cc-sf-pop, .cc-sf-cell")) setOpen(null);
    };
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const toggle = (cell) => {
    setOpen((o) => (o === cell ? null : cell));
    pop(TICK);
  };
  const close = () => {
    cellRefs.current[open]?.focus();
    setOpen(null);
  };
  const replay = () => {
    started.current = true;
    setRun((n) => n + 1);
    pop(TICK);
  };

  const body = {
    goals: (
      <>
        <span className="cc-sf-boxes" aria-hidden="true">
          {Array.from({ length: TOTAL }, (_, k) => (
            <i key={k} className={k < s.done ? "is-done" : undefined} />
          ))}
        </span>
        <span className="cc-sf-sub">{fill(t.done, { done: s.done, total: TOTAL })}</span>
      </>
    ),
    // 三句进度叠在同一格里、只显示当前那句，换句时纸条高度不跳
    progress: (
      <span className="cc-sf-texts">
        {Object.entries(t.progress).map(([k, v]) => (
          <span key={k} className={k === s.progress ? "is-on" : undefined}>
            {v}
          </span>
        ))}
      </span>
    ),
    context: (
      <>
        <b className="cc-sf-big">{s.ctx}K</b>
        <span className="cc-sf-bar" aria-hidden="true">
          <i style={{ width: `${(s.ctx / CTX_LINE) * 100}%` }} />
        </span>
      </>
    ),
    status: (
      <>
        <span className="cc-sf-state">
          <i aria-hidden="true" />
          {s.needs ? t.needs : t.working}
        </span>
        <span className="cc-sf-sub">{s.needs ? fill(t.waiting, { n: s.waited }) : t.workingFor}</span>
      </>
    ),
  };

  const details = {
    goals: (
      <>
        <p>{t.goal}</p>
        <ul className="cc-sf-todos">
          {t.todos.map((x, k) => (
            <li key={x} className={k < s.done ? "is-done" : k === s.done ? "is-next" : undefined}>
              {x}
              {k === s.done && <em>{t.next}</em>}
            </li>
          ))}
        </ul>
      </>
    ),
    progress: (
      <>
        <p>{t.pop.progress}</p>
        <p className="cc-sf-quote">{t.progress[s.progress]}</p>
      </>
    ),
    context: <p>{fill(t.pop.context, { n: s.ctx })}</p>,
    status: <p>{s.needs ? fill(t.pop.needs, { n: s.waited }) : t.pop.working}</p>,
  };

  const packet = fire && geo?.wires.find((w) => w.term === fire.term);

  return (
    <div
      ref={boxRef}
      className={`cc-sf${visible ? "" : " is-paused"}${s.needs ? " is-blocked" : ""}`}
      role="group"
      aria-label={t.aria}
    >
      <svg className="cc-sf-wires" viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : undefined} aria-hidden="true">
        {geo?.wires.map((w, k) => (
          <g key={w.term}>
            <path className="cc-sf-wire" d={w.d} />
            <path className="cc-sf-flow" d={w.d} pathLength="100" style={{ "--i": k }} />
          </g>
        ))}
        {packet && (
          <path key={fire.id} className={`cc-sf-packet${fire.hold ? " is-held" : ""}`} d={packet.d} pathLength="100" />
        )}
      </svg>

      <div className="cc-sf-top">
        <p className="cc-sf-headline">
          {t.headline[0]}
          <br />
          {t.headline[1]}
        </p>
        <div className="cc-sf-meta">
          <LineCount running={visible && !s.needs} label={t.lines} lang={lang} />
          <button type="button" className="cc-sf-replay" onClick={replay}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3 2.2v2.9h2.9" />
            </svg>
            {t.replay}
          </button>
        </div>
      </div>

      <div className="cc-sf-terms" aria-hidden="true">
        {LOGS.map((lines, i) => (
          <div
            key={i}
            ref={(el) => {
              termRefs.current[i] = el;
            }}
            className={`cc-sf-term${fire?.term === i ? (fire.hold ? " is-held" : " is-firing") : ""}`}
            style={{ "--d": `${11 + i * 1.7}s` }}
          >
            <span className="cc-sf-dots" />
            <ul className="cc-sf-log">
              {lines.map((line, k) => (
                <li key={k} className={lineKind(line)}>
                  {line}
                </li>
              ))}
            </ul>
            {fire?.term === i && (
              <p key={fire.id} className={`cc-sf-fire${fire.hold ? " is-held" : ""}`}>
                {t.fires[fire.key]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="cc-sf-stripwrap">
        {open && (
          <div id={popId} className="cc-sf-pop" role="region" aria-label={t.cells[open]}>
            <p className="cc-sf-pop-head">
              <b>{t.cells[open]}</b>
              <button type="button" className="cc-sf-close" aria-label={t.close} onClick={close}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </p>
            {details[open]}
          </div>
        )}
        <div ref={stripRef} className={`cc-sf-strip${s.needs ? " is-needs" : ""}`}>
          <p className="cc-sf-name">{t.name}</p>
          <div className="cc-sf-cells">
            {CELLS.map((c) => (
              <button
                key={c}
                ref={(el) => {
                  cellRefs.current[c] = el;
                }}
                type="button"
                className={`cc-sf-cell is-${c}${open === c ? " is-open" : ""}`}
                aria-expanded={open === c}
                aria-controls={open === c ? popId : undefined}
                onClick={() => toggle(c)}
              >
                <span className="cc-sf-label">{t.cells[c]}</span>
                {body[c]}
                {hits[c] ? <span key={hits[c]} className="cc-sf-hit" aria-hidden="true" /> : null}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
