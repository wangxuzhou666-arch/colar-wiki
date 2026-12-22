"use client";

// Tela 回放（客户是仿真的优衣库，数字全部虚构，顶栏一直标着）：提问逐字打出，七个步骤依次跑完，
// 每一步的产出在舞台上用图说话：客户模型的三层数据接进 Tela → 订单构成和面料小样 → 9 款按方向排开、
// 选中的留亮 → 用仓里的现货布卷延展出换料款和改款 → 3 张推荐卡片 → 业务员逐款打勾、盖章通过，
// 才给到客户 → 一句回答附上 PDF。
// 第一次进入视口自动播放。跑过的步骤可以点开回看，卡片可以翻面看改动和证据。
// 提问和回答从一开始就占好位置，回放过程中窗口高度不跳；回答出来之前，它的位置上是三个跳动的点。

import { useEffect, useMemo, useRef, useState } from "react";
import { EXTENDED, FABRICS, TELA_FLOW, TELA_FLOW_UI, TELA_FLOW_VIEWS, styleArt } from "@/lib/corner-demos";
import { POP, THUD, TICK, useSound } from "../Sound";
import Garment, { Roll, Swatch } from "./Garment";

const noop = () => {};

// 前六步各在舞台上停多久（毫秒）；最后一步的长度由回答输出的时长决定。
const STEP_MS = [1100, 1500, 2000, 2100, 3700, 2600];
const LOOK_COUNT = 3; // 出图这一步一列一列显影：原款、换料、改款
const LOOK_FIRST = 1000; // 进入出图这一步后，第一列显影的时间
const LOOK_GAP = 700; // 两列之间的间隔
const CHECK_FIRST = 650; // 审核这一步：业务员每隔一会儿勾一款，全勾完再盖章，然后才出回答
const CHECK_GAP = 450;
const STAMP_AT = 2150;
const ANSWER_AT = 2700;
const START = { typed: 0, step: -1, done: 0, looks: 0, checks: 0, approved: false, words: 0, end: false };
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 回答拆成逐个出现的片段：英文按词（连同后面的空格），中文按字。
const tokenize = (text, lang) => (lang === "zh" ? Array.from(text) : text.match(/\S+\s*/g) || []);

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

// 三层数据的图标：公司（楼）、订单（单据）、预测（走势）
const LAYER_ICONS = [
  "M5 21V4h9v17M14 10h5v11M3 21h18M8 8h3M8 12h3M8 16h3",
  "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  "M4 4v16h16M8 15l4-5 3 3 5-7M16 6h4v4",
];

// 扇形连线：客户 → 三层数据是散开，三层数据 → Tela 是收拢。桌面横着走，手机竖着走，两套路径用 CSS 切换。
const LANES = [16.7, 50, 83.3];
function Fan({ gather }) {
  const across = (y) => (gather ? `M0 ${y}C55 ${y} 45 50 100 50` : `M0 50C55 50 45 ${y} 100 ${y}`);
  const down = (x) => (gather ? `M${x} 0C${x} 55 50 45 50 100` : `M50 0C50 55 ${x} 45 ${x} 100`);
  return (
    <span className={`cc-tf-fan${gather ? " is-gather" : ""}`} aria-hidden="true">
      {[across, down].map((draw, k) => (
        <svg key={k} className={k ? "is-down" : "is-across"} viewBox="0 0 100 100" preserveAspectRatio="none">
          {LANES.map((n) => (
            <path key={n} d={draw(n)} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      ))}
    </span>
  );
}

function ModelView({ model, linking, linked }) {
  return (
    <div className={`cc-tf-model${linking ? " is-linking" : ""}${linked ? " is-linked" : ""}`}>
      <p className="cc-tf-brand">
        <b>{model.name}</b>
        <span>{model.sub}</span>
      </p>
      <Fan />
      <ul className="cc-tf-layers">
        {model.layers.map((name, i) => (
          <li key={name} style={{ "--i": i }}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={LAYER_ICONS[i]} />
            </svg>
            {name}
          </li>
        ))}
      </ul>
      <Fan gather />
      <p className="cc-tf-node">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/tela-logo.png" alt="" width="64" height="64" />
        <b>Tela</b>
      </p>
    </div>
  );
}

// 分析：左边衣服站在柱子上（订单构成），右边三块面料小样（可能续单的把握）。
function InsightsView({ mix, forecast }) {
  return (
    <div className="cc-tf-insights">
      <section className="cc-tf-panel is-sky">
        <h4>{mix.title}</h4>
        <ul className="cc-tf-podium">
          {mix.rows.map(([id, pct], i) => (
            <li key={id} style={{ "--h": pct / mix.rows[0][1], "--i": i }}>
              <Garment {...styleArt(id)} standing />
              <span className="cc-tf-column">
                <b>{pct}%</b>
              </span>
              <span className="cc-tf-cap">{mix.names[i]}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="cc-tf-panel is-blush">
        <h4>{forecast.title}</h4>
        <ul className="cc-tf-swatches">
          {forecast.rows.map(([key, pct], i) => (
            <li key={key} style={{ "--i": i }}>
              <Swatch {...FABRICS[key]} />
              <span className="cc-tf-cap">{forecast.names[i]}</span>
              <b>{pct}%</b>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const TINTS = ["is-sky", "is-sun", "is-blush"];

// 找款式：三个方向各三款，选中的那款放大留亮，另外两款退后。
function StylesView({ directions, picks, ui }) {
  const picked = new Set(picks.map((p) => p.id));
  return (
    <div className="cc-tf-dirs">
      {directions.map((d, di) => (
        <section key={d.name} className={`cc-tf-panel ${TINTS[di]}`}>
          <h4>{d.name}</h4>
          <ul className="cc-tf-rack">
            {d.styles.map(([id, name], si) => (
              <li key={id} className={picked.has(id) ? "is-picked" : undefined} style={{ "--n": di * 3 + si }} title={name}>
                <Garment {...styleArt(id)} />
                <span className="sr-only">
                  {name}
                  {picked.has(id) && `, ${ui.picked}`}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const count = (template, n) => template.replace("{n}", n.toLocaleString("en-US"));

// 出图：一款一行。左边是仓里能用的两卷布，长度就是现货米数；右边依次显影原款、换料、改款。
function ExtendView({ picks, columns, ui, looks }) {
  return (
    <div className="cc-tf-extend">
      <p className="cc-tf-cols" aria-hidden="true">
        {columns.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </p>
      {picks.map((p, i) => (
        <section key={p.id} className={`cc-tf-panel ${TINTS[i]}`} aria-label={p.name}>
          <ul className="cc-tf-rolls" aria-label={columns[0]}>
            {EXTENDED[p.id].stock.map((key, k) => (
              <li key={key} style={{ "--n": i * 2 + k }}>
                <Roll {...FABRICS[key]} />
                <b>{count(ui.meters, FABRICS[key].meters)}</b>
              </li>
            ))}
          </ul>
          {EXTENDED[p.id].looks.map((id, k) => (
            <div key={id} className={`cc-tf-look${looks > k ? " is-ready" : ""}`} style={{ "--i": i }}>
              <Garment {...styleArt(id)} label={`${p.name}, ${columns[k + 1]}`} />
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

// 推荐卡片：正面是原款，两张延展款露在后面，加一块面料小样、名字和现货米数；背面是改动和三路证据。整张正面都能点开背面。
function PickCard({ pick, ui, index, onFlip }) {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef(null);
  const [fabric, fabricName] = pick.fabric;
  // 翻面后按钮换了一个，键盘焦点跟过去，不然会掉回页面开头
  const flip = (value) => {
    setFlipped(value);
    onFlip();
    requestAnimationFrame(() => {
      cardRef.current?.querySelector(value ? ".cc-pick-back button" : ".cc-pick-front button")?.focus({ preventScroll: true });
    });
  };
  return (
    <li
      ref={cardRef}
      className={`cc-pick${flipped ? " is-flipped" : ""}`}
      style={{ "--i": index }}
    >
      <div className="cc-pick-inner">
        <div className="cc-pick-face cc-pick-front" inert={flipped || undefined}>
          <div className={`cc-pick-img ${TINTS[index]}`}>
            {EXTENDED[pick.id].looks.slice(1).map((id) => (
              <Garment key={id} {...styleArt(id)} />
            ))}
            <Garment {...styleArt(pick.id)} label={pick.name} />
          </div>
          <div className="cc-pick-body">
            <Swatch {...FABRICS[fabric]} />
            <h4 className="cc-pick-name">{pick.name}</h4>
            <p className="cc-pick-fabric">
              {fabricName}
              <span>{count(ui.inStock, FABRICS[fabric].meters)}</span>
            </p>
            <button type="button" className="cc-pick-flip" onClick={() => flip(true)}>
              {ui.details}
            </button>
          </div>
        </div>
        <div className={`cc-pick-face cc-pick-back ${TINTS[index]}`} inert={!flipped || undefined}>
          <h4 className="cc-pick-name">{pick.name}</h4>
          <div className="cc-pick-mods">
            <h5>{ui.changes}</h5>
            <dl>
              {pick.mods.map(([part, from, to]) => (
                <div key={part}>
                  <dt>{part}</dt>
                  <dd>
                    <s>{from}</s>
                    <span className="sr-only"> {ui.to} </span>
                    <b>{to}</b>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="cc-pick-ev">
            <h5>{ui.evidence}</h5>
            <ul>
              {pick.evidence.map(([route, level]) => (
                <li key={route}>
                  {ui.routes[route]}
                  <i className={`cc-light is-${level.toLowerCase()}`} aria-hidden="true" />
                  <span className="sr-only">: {ui.strength[level]}</span>
                </li>
              ))}
            </ul>
          </div>
          <button type="button" className="cc-pick-flip" onClick={() => flip(false)}>
            {ui.back}
          </button>
        </div>
      </div>
    </li>
  );
}

// 审核：业务员在推荐单上逐款打勾，盖章通过，PDF 才送到客户那里。客户卡和第一步是同一张，首尾接上。
function ReviewView({ picks, review, model, checks, approved }) {
  return (
    <div className={`cc-tf-review${approved ? " is-approved" : ""}`}>
      <div className="cc-tf-sheet">
        <p className="cc-tf-by">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="4.2" />
            <path d="M4 21c.6-5 3.6-7.4 8-7.4s7.4 2.4 8 7.4" />
          </svg>
          {review.by}
        </p>
        <ul>
          {picks.map((p, i) => (
            <li key={p.id} className={`${TINTS[i]}${checks > i ? " is-ok" : ""}`}>
              <span className="cc-tf-trio">
                {EXTENDED[p.id].looks.map((id) => (
                  <Garment key={id} {...styleArt(id)} />
                ))}
              </span>
              <b>{p.name}</b>
              <span className="cc-tf-ok">
                <Check />
              </span>
            </li>
          ))}
        </ul>
        <span className="cc-tf-stamp">{review.stamp}</span>
      </div>
      <span className="cc-tf-send" aria-hidden="true" />
      <p className="cc-tf-brand">
        <b>{model.name}</b>
        <span>{model.sub}</span>
        <span className="cc-tf-pdf" aria-hidden="true">
          PDF
        </span>
      </p>
    </div>
  );
}

export default function TelaFlow({ lang }) {
  const ui = TELA_FLOW_UI[lang];
  const flow = TELA_FLOW[lang];
  const { pop } = useSound();
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(START);
  const [chosen, setChosen] = useState(null);
  const rootRef = useRef(null);
  const started = useRef(false);
  const seen = useRef(false); // 正在视口里：滚走以后回放照常走完，但不出声

  const question = useMemo(() => Array.from(flow.q), [flow.q]);
  const tokens = useMemo(() => tokenize(flow.answer, lang), [flow.answer, lang]);
  const total = flow.steps.length;
  const picks = flow.picks.length;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        seen.current = entry.isIntersecting;
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          setRun(1);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (run === 0) return;
    setChosen(null);
    if (reducedMotion()) {
      setShown({ typed: question.length, step: total - 1, done: total, looks: LOOK_COUNT, checks: picks, approved: true, words: tokens.length, end: true });
      return;
    }
    setShown(START);
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const patch = (next) => setShown((s) => ({ ...s, ...next }));
    const cue = (tone) => seen.current && pop(tone);
    let t = 250;
    const charMs = lang === "zh" ? 45 : 16;
    for (let i = 1; i <= question.length; i++) {
      at(t, () => patch({ typed: i }));
      t += charMs;
    }
    t += 350;
    for (let k = 0; k < total; k++) {
      const begin = t;
      at(begin, () => patch({ step: k }));
      if (TELA_FLOW_VIEWS[k] === "extend") {
        for (let c = 1; c <= LOOK_COUNT; c++) {
          at(begin + LOOK_FIRST + (c - 1) * LOOK_GAP, () => {
            patch({ looks: c });
            cue(POP);
          });
        }
      }
      if (k === total - 1) {
        for (let c = 1; c <= picks; c++) {
          at(begin + CHECK_FIRST + (c - 1) * CHECK_GAP, () => {
            patch({ checks: c });
            cue(TICK);
          });
        }
        at(begin + STAMP_AT, () => {
          patch({ approved: true });
          cue(THUD);
        });
        const wordMs = lang === "zh" ? 24 : 48;
        let w = begin + ANSWER_AT;
        for (let i = 1; i <= tokens.length; i++) {
          at(w, () => patch({ words: i }));
          w += wordMs;
        }
        t = w + 150;
      } else {
        t += STEP_MS[k];
      }
      at(t, () => {
        patch({ done: k + 1 });
        cue(TICK);
      });
    }
    at(t + 250, () => patch({ end: true }));
    return () => timers.forEach(clearTimeout);
  }, [run, question, tokens, lang, total, picks, pop]);

  const replay = () => {
    started.current = true;
    setRun((n) => n + 1);
    pop(TICK);
  };

  const choose = (k) => {
    setChosen(k);
    pop(TICK);
  };

  // 舞台显示哪一步：访客点过的那步；没点过就跟着正在跑的那步。
  const viewStep = chosen ?? (shown.step >= 0 ? shown.step : null);
  const view = viewStep === null ? null : TELA_FLOW_VIEWS[viewStep];
  const typing = shown.typed > 0 && shown.typed < question.length;
  const longest = flow.steps.reduce((a, x) => (x.label.length > a.label.length ? x : a));
  const head = (x) => <p className="cc-tf-head">{x.label}</p>;

  return (
    <div className="cc-tela cc-tf" ref={rootRef}>
      <div className="cc-tela-bar">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/tela-logo.png" alt="" width="28" height="28" />
        <span className="cc-tela-name">Tela</span>
        <span className="cc-demo-label">{ui.label}</span>
        <button type="button" className="cc-tf-replay" onClick={replay}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5M3 2.2v2.9h2.9" />
          </svg>
          {ui.replay}
        </button>
      </div>

      <div className="cc-tf-body">
        <p className={`cc-msg cc-msg--user cc-tf-q${shown.typed ? "" : " is-waiting"}`}>
          <span className="sr-only">{ui.you}: </span>
          {question.slice(0, shown.typed).join("")}
          {typing && <span className="cc-caret" aria-hidden="true" />}
          <span className="cc-tf-ghost" aria-hidden="true">
            {question.slice(shown.typed).join("")}
          </span>
        </p>

        <ol className="cc-tf-steps" aria-label={ui.steps}>
          {flow.steps.map((s, k) => {
            const state = k < shown.done ? "is-done" : k === shown.step ? "is-running" : "is-todo";
            return (
              <li key={s.label} className={`cc-tf-step ${state}${viewStep === k ? " is-viewed" : ""}`}>
                <button
                  type="button"
                  disabled={k > shown.step}
                  aria-pressed={viewStep === k}
                  title={s.label}
                  onClick={() => choose(k)}
                >
                  <span className="cc-tf-mark" aria-hidden="true">
                    {k < shown.done ? <Check /> : k === shown.step ? null : k + 1}
                  </span>
                  <span className="cc-tf-short" aria-hidden="true">
                    {s.short}
                  </span>
                  <span className="sr-only">{s.label}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="cc-tf-stage">
          {/* 看不见的撑高层：六个画面叠在一起，舞台高度取其中最高的，换画面、换语言、换屏宽都不跳 */}
          <div className="cc-tf-sizer" aria-hidden="true" inert>
            <div className="cc-tf-view">
              {head(longest)}
              <ModelView model={flow.model} />
            </div>
            <div className="cc-tf-view">
              {head(longest)}
              <InsightsView mix={flow.mix} forecast={flow.forecast} />
            </div>
            <div className="cc-tf-view">
              {head(longest)}
              <StylesView directions={flow.directions} picks={flow.picks} ui={ui} />
            </div>
            <div className="cc-tf-view">
              {head(longest)}
              <ExtendView picks={flow.picks} columns={flow.columns} ui={ui} looks={LOOK_COUNT} />
            </div>
            <div className="cc-tf-view">
              {head(longest)}
              <ul className="cc-picks">
                {flow.picks.map((p, i) => (
                  <PickCard key={p.id} pick={p} ui={ui} index={i} onFlip={noop} />
                ))}
              </ul>
            </div>
            <div className="cc-tf-view">
              {head(longest)}
              <ReviewView picks={flow.picks} review={flow.review} model={flow.model} checks={picks} approved />
            </div>
          </div>
          {view && (
            <div className="cc-tf-view" key={view}>
              {head(flow.steps[viewStep])}
              {view === "model" && (
                <ModelView model={flow.model} linking={shown.step >= 1} linked={shown.done >= 2} />
              )}
              {view === "insights" && <InsightsView mix={flow.mix} forecast={flow.forecast} />}
              {view === "styles" && <StylesView directions={flow.directions} picks={flow.picks} ui={ui} />}
              {view === "extend" && (
                <ExtendView picks={flow.picks} columns={flow.columns} ui={ui} looks={shown.looks} />
              )}
              {view === "cards" && (
                <ul className="cc-picks">
                  {flow.picks.map((p, i) => (
                    <PickCard key={p.id} pick={p} ui={ui} index={i} onFlip={() => pop(POP)} />
                  ))}
                </ul>
              )}
              {view === "review" && (
                <ReviewView
                  picks={flow.picks}
                  review={flow.review}
                  model={flow.model}
                  checks={shown.checks}
                  approved={shown.approved}
                />
              )}
            </div>
          )}
        </div>

        <div className={`cc-msg cc-msg--bot cc-tf-answer${shown.words ? " is-on" : shown.step >= 0 ? " is-thinking" : ""}`}>
          <span className="cc-tf-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <p>
            {tokens.slice(0, shown.words).join("")}
            <span className="cc-tf-ghost" aria-hidden="true">
              {tokens.slice(shown.words).join("")}
            </span>
          </p>
          <p className={`cc-tf-file${shown.end ? " is-on" : ""}`}>
            <span className="cc-tf-pdf" aria-hidden="true">
              PDF
            </span>
            {flow.file}
          </p>
        </div>
      </div>
    </div>
  );
}
