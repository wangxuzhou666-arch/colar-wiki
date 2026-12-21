"use client";

// Tela 对话回放（样例数据）：问题逐字打出 → 工具步骤逐条完成 → 回答逐词输出 → 出处标签。
// 悬停出处时，下方样例表里对应的行会高亮。第一次进入视口自动播放第一个问题。

import { useEffect, useMemo, useRef, useState } from "react";
import { TELA_SCENARIOS, TELA_UI } from "@/lib/corner-demos";

const STEP_MS = 560;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 回答拆成可逐个出现的片段：英文按词，中文按字。
// 出处标记 [n] 和它前面那个词、后面紧跟的标点粘成一段，换行时不会单独掉到下一行。
function tokenize(text, lang) {
  const out = [];
  for (const part of text.split(/(\[\d\])/)) {
    const cite = part.match(/^\[(\d)\]$/);
    if (cite) {
      while (out.length && out[out.length - 1].text?.trim() === "") out.pop();
      const before = out.length && out[out.length - 1].text ? out.pop().text : "";
      out.push({ cite: Number(cite[1]), before, after: "" });
      continue;
    }
    let rest = part;
    const last = out[out.length - 1];
    const punct = last?.cite ? rest.match(/^[.,;:!?。，；：、）)]+/) : null;
    if (punct) {
      last.after = punct[0];
      rest = rest.slice(punct[0].length);
    }
    if (!rest) continue;
    const pieces = lang === "zh" ? Array.from(rest) : rest.split(/(\s+)/).filter(Boolean);
    for (const piece of pieces) out.push({ text: piece });
  }
  return out;
}

export default function TelaReplay({ lang }) {
  const ui = TELA_UI[lang];
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState({ typed: 0, steps: 0, words: 0, done: false });
  const [focusSource, setFocusSource] = useState(null);
  const rootRef = useRef(null);
  const started = useRef(false);

  const sc = TELA_SCENARIOS[index][lang];
  const question = useMemo(() => Array.from(sc.q), [sc.q]);
  const tokens = useMemo(() => tokenize(sc.answer, lang), [sc.answer, lang]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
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
    if (reducedMotion()) {
      setShown({ typed: question.length, steps: sc.steps.length, words: tokens.length, done: true });
      return;
    }
    setShown({ typed: 0, steps: 0, words: 0, done: false });
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let t = 200;
    const charMs = lang === "zh" ? 55 : 20;
    for (let i = 1; i <= question.length; i++) {
      at(t, () => setShown((s) => ({ ...s, typed: i })));
      t += charMs;
    }
    t += 300;
    for (let k = 1; k <= sc.steps.length; k++) {
      at(t, () => setShown((s) => ({ ...s, steps: k })));
      t += STEP_MS;
    }
    const wordMs = lang === "zh" ? 30 : 55;
    for (let w = 1; w <= tokens.length; w++) {
      at(t, () => setShown((s) => ({ ...s, words: w })));
      t += wordMs;
    }
    at(t + 120, () => setShown((s) => ({ ...s, done: true })));
    return () => timers.forEach(clearTimeout);
  }, [run, question, sc.steps.length, tokens, lang]);

  const choose = (i) => {
    setIndex(i);
    setFocusSource(null);
    setRun((n) => n + 1);
    started.current = true;
  };

  const active = sc.sources.find((s) => s.n === focusSource);
  const answering = shown.words > 0;

  return (
    <div className="cc-tela" ref={rootRef}>
      <div className="cc-tela-bar">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/tela-logo.png" alt="" width="28" height="28" />
        <span className="cc-tela-name">Tela</span>
        <span className="cc-demo-label">{ui.label}</span>
      </div>

      <div className="cc-tela-chat">
        {shown.typed > 0 && (
          <p className="cc-msg cc-msg--user">
            <span className="sr-only">{ui.you}: </span>
            {question.slice(0, shown.typed).join("")}
            {shown.typed < question.length && <span className="cc-caret" aria-hidden="true" />}
          </p>
        )}
        {shown.steps > 0 && (
          <ol className="cc-tela-steps">
            {sc.steps.slice(0, shown.steps).map((step, i) => {
              const running = i === shown.steps - 1 && !answering;
              return (
                <li key={step} className={running ? "is-running" : "is-done"}>
                  <span className="cc-step-mark" aria-hidden="true">
                    {running ? null : (
                      <svg viewBox="0 0 16 16">
                        <path d="M3 8.5l3.2 3L13 4.5" />
                      </svg>
                    )}
                  </span>
                  {step}
                </li>
              );
            })}
          </ol>
        )}
        {answering && (
          <div className="cc-msg cc-msg--bot">
            <p>
              {tokens.slice(0, shown.words).map((tok, i) =>
                tok.cite ? (
                  <span key={i} className="cc-cite-glue">
                    {tok.before}
                    <sup
                      className={`cc-cite${focusSource === tok.cite ? " is-on" : ""}`}
                      onPointerEnter={() => setFocusSource(tok.cite)}
                      onPointerLeave={() => setFocusSource(null)}
                    >
                      {tok.cite}
                    </sup>
                    {tok.after}
                  </span>
                ) : (
                  <span key={i}>{tok.text}</span>
                )
              )}
            </p>
            {shown.done && (
              <div className="cc-tela-sources">
                {sc.sources.map((s) => (
                  <button
                    key={s.n}
                    type="button"
                    className={`cc-src${focusSource === s.n ? " is-on" : ""}`}
                    onPointerEnter={() => setFocusSource(s.n)}
                    onPointerLeave={() => setFocusSource(null)}
                    onFocus={() => setFocusSource(s.n)}
                    onBlur={() => setFocusSource(null)}
                  >
                    <span className="cc-src-n">{s.n}</span>
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="cc-tela-asks">
        <span className="cc-tela-asks-label">{ui.ask}</span>
        {TELA_SCENARIOS.map((s, i) => (
          <button
            key={s.key}
            type="button"
            className={`cc-chip${i === index ? " is-on" : ""}`}
            aria-pressed={i === index}
            onClick={() => choose(i)}
          >
            {s[lang].chip}
          </button>
        ))}
      </div>

      <div className="cc-tela-records">
        <p className="cc-tela-records-label">{ui.records}</p>
        <table className="cc-tela-table">
          <thead>
            <tr>
              {sc.columns.map((col, ci) => (
                <th key={col} className={active?.column === ci ? "is-on" : undefined}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sc.rows.map((row, ri) => (
              <tr key={row[0]} className={active?.rows.includes(ri) ? "is-on" : undefined}>
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={[cell === null ? "is-masked" : null, active?.column === ci ? "is-on" : null]
                      .filter(Boolean)
                      .join(" ") || undefined}
                  >
                    {cell === null ? sc.masked : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
