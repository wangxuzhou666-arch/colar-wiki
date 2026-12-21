"use client";

// Tela 回放（仿真客户，样例数据）：提问逐字打出，六个步骤依次跑完，每一步的产出在下面的舞台上展开：
// 客户模型连上三层数据 → 三张分析卡 → 12 款按客户方向分组 → 3 张图片卡片逐张显影 → 回答逐词输出并附上 PDF。
// 第一次进入视口自动播放。跑过的步骤可以点开回看产出，卡片可以翻面看「改了什么」。
// 提问和回答的气泡从一开始就占好位置，回放过程中窗口高度不跳。

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { TELA_FLOW, TELA_FLOW_UI, TELA_FLOW_VIEWS, pickArt } from "@/lib/corner-demos";
import { POP, TICK, useSound } from "../Sound";
import Garment from "./Garment";

const noop = () => {};

// 前五步各在舞台上停多久（毫秒）；最后一步的长度由回答输出的时长决定。
const STEP_MS = [900, 1400, 1800, 1800, 2500];
const CARD_FIRST = 1050; // 进入出图这一步后，第一张卡显影完成的时间
const CARD_GAP = 550; // 卡片之间的显影间隔
const START = { typed: 0, step: -1, done: 0, cards: 0, words: 0, end: false };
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

// 客户模型：左边是 Mizuhane 的三层数据，连线把它们接到右边的 Tela。
function ModelView({ model, ui, linking, linked }) {
  return (
    <div className={`cc-tf-model${linking ? " is-linking" : ""}${linked ? " is-linked" : ""}`}>
      <div className="cc-tf-frame" aria-hidden="true" />
      <div className="cc-tf-brand">
        <span className="cc-tf-mz" aria-hidden="true">
          MZ
        </span>
        <span>
          <span className="cc-tf-brand-name">{model.name}</span>
          <span className="cc-tf-brand-sub">{model.sub}</span>
        </span>
      </div>
      {model.layers.map(([name, desc], i) => (
        <Fragment key={name}>
          <p className="cc-tf-layer" style={{ "--i": i, gridRow: i + 2 }}>
            <span className="cc-tf-dot" aria-hidden="true" />
            <b>{name}</b>
            <span>{desc}</span>
          </p>
          <span className="cc-tf-wire" style={{ "--i": i, gridRow: i + 2 }} aria-hidden="true" />
        </Fragment>
      ))}
      <div className="cc-tf-node">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/tela-logo.png" alt="" width="44" height="44" />
        <span className="cc-tf-node-name">Tela</span>
        {linking && <span className="cc-tf-node-status">{linked ? ui.connected : ui.connecting}</span>}
      </div>
    </div>
  );
}

// 分析：客群画像（公开资料和业务员各一句）、在卖什么、算法预测三张卡。
function Bars({ rows }) {
  return (
    <ul className="cc-tf-bars">
      {rows.map(([label, pct], j) => (
        <li key={label} style={{ "--w": pct / 100, "--j": j }}>
          <span className="cc-tf-bar-name">{label}</span>
          <b>{pct}%</b>
          <span className="cc-tf-bar" aria-hidden="true">
            <i />
          </span>
        </li>
      ))}
    </ul>
  );
}

function InsightsView({ insights }) {
  const { segment, sell, forecast } = insights;
  return (
    <div className="cc-tf-insights">
      <article className="cc-tf-card" style={{ "--i": 0 }}>
        <h4>{segment.title}</h4>
        {segment.quotes.map(([source, text]) => (
          <figure key={source} className="cc-tf-quote">
            <blockquote>{text}</blockquote>
            <figcaption>{source}</figcaption>
          </figure>
        ))}
      </article>
      <article className="cc-tf-card" style={{ "--i": 1 }}>
        <h4>{sell.title}</h4>
        <Bars rows={sell.rows} />
        <p className="cc-tf-foot">{sell.foot}</p>
      </article>
      <article className="cc-tf-card" style={{ "--i": 2 }}>
        <h4>{forecast.title}</h4>
        <p className="cc-tf-big">
          <b>{forecast.big}</b> {forecast.bigLabel}
        </p>
        <Bars rows={forecast.rows} />
        <p className="cc-tf-foot">{forecast.foot}</p>
      </article>
    </div>
  );
}

// 找款式：12 款按客户的方向分组，可信度强的涂实；最后推荐的 3 款圈出来。
function StylesView({ directions, picks, ui }) {
  const picked = new Set(picks.map((p) => p.id));
  const offsets = directions.reduce((acc, d, i) => [...acc, i ? acc[i - 1] + directions[i - 1].styles.length : 0], []);
  return (
    <div className="cc-tf-dirs">
      {directions.map((d, di) => (
        <section key={d.name} className="cc-tf-dir">
          <h4>
            {d.name} <span>{d.styles.length}</span>
          </h4>
          <ul>
            {d.styles.map(([id, name, level], si) => (
              <li
                key={id}
                className={`cc-tf-style is-${level.toLowerCase()}${picked.has(id) ? " is-picked" : ""}`}
                style={{ "--n": offsets[di] + si }}
              >
                <span className="cc-tf-style-id">{id}</span>
                <span className="cc-tf-style-name">{name}</span>
                <span className="cc-tf-level">{ui.strength[level]}</span>
                {picked.has(id) && <span className="sr-only">, {ui.picked}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

// 图片卡片：正面是款式图、面料和三路证据，翻面是相对往季改了什么。
function PickCard({ pick, ui, ready, index, onFlip }) {
  const [flipped, setFlipped] = useState(false);
  const art = pickArt(pick.id);
  const flip = (value) => {
    setFlipped(value);
    onFlip();
  };
  return (
    <li className={`cc-pick${ready ? " is-ready" : ""}${flipped ? " is-flipped" : ""}`} style={{ "--i": index }}>
      <div className="cc-pick-inner">
        <div className="cc-pick-face cc-pick-front" inert={flipped || undefined}>
          <div className="cc-pick-img">
            <Garment kind={art.kind} fill={art.fill} detail={art.detail} label={pick.name} />
            {!ready && <span className="cc-pick-gen">{ui.generating}</span>}
          </div>
          <div className="cc-pick-body">
            <p className="cc-pick-tags">
              <span className="cc-pick-tier">{pick.tier}</span>
              <span>{pick.direction}</span>
            </p>
            <h4 className="cc-pick-name">{pick.name}</h4>
            <p className="cc-pick-fabric">
              <b>{pick.fabric.no}</b> {pick.fabric.name}
              <span>
                {pick.fabric.composition}, {`${pick.fabric.gsm}\u00a0${ui.gsm}`}
              </span>
            </p>
            <ul className="cc-pick-ev" aria-label={ui.evidence}>
              {pick.evidence.map(([route, level, fact]) => (
                <li key={route} title={`${ui.routes[route]}: ${ui.strength[level]}`}>
                  <i className={`cc-light is-${level.toLowerCase()}`} aria-hidden="true" />
                  <span>
                    <span className="sr-only">
                      {ui.routes[route]}, {ui.strength[level]}:{" "}
                    </span>
                    {fact}
                  </span>
                </li>
              ))}
            </ul>
            <button type="button" className="cc-pick-flip" disabled={!ready} onClick={() => flip(true)}>
              {ui.changes}
            </button>
          </div>
        </div>
        <div className="cc-pick-face cc-pick-back" inert={!flipped || undefined}>
          <h4 className="cc-pick-name">{pick.name}</h4>
          <p className="cc-pick-line">{pick.oneLiner}</p>
          <dl className="cc-pick-mods">
            {pick.mods.map(([part, from, to]) => (
              <div key={part}>
                <dt>{part}</dt>
                <dd>
                  <s>{from}</s>
                  <span className="cc-pick-to">
                    <span aria-hidden="true">→</span>
                    <span className="sr-only">{ui.to}</span>
                  </span>
                  {to}
                </dd>
              </div>
            ))}
          </dl>
          <button type="button" className="cc-pick-flip" onClick={() => flip(false)}>
            {ui.back}
          </button>
        </div>
      </div>
    </li>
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

  const question = useMemo(() => Array.from(flow.q), [flow.q]);
  const tokens = useMemo(() => tokenize(flow.answer, lang), [flow.answer, lang]);
  const total = flow.steps.length;
  const cardCount = flow.picks.length;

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
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (run === 0) return;
    setChosen(null);
    if (reducedMotion()) {
      setShown({ typed: question.length, step: total - 1, done: total, cards: cardCount, words: tokens.length, end: true });
      return;
    }
    setShown(START);
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const patch = (next) => setShown((s) => ({ ...s, ...next }));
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
      if (TELA_FLOW_VIEWS[k] === "cards" && TELA_FLOW_VIEWS[k - 1] !== "cards") {
        for (let c = 1; c <= cardCount; c++) {
          at(begin + CARD_FIRST + (c - 1) * CARD_GAP, () => {
            patch({ cards: c });
            pop(POP);
          });
        }
      }
      if (k === total - 1) {
        const wordMs = lang === "zh" ? 24 : 48;
        let w = begin + 250;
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
        pop(TICK);
      });
    }
    at(t + 250, () => patch({ end: true }));
    return () => timers.forEach(clearTimeout);
  }, [run, question, tokens, lang, total, cardCount, pop]);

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
  const longest = flow.steps.reduce((a, s) => ((s.label + s.note).length > (a.label + a.note).length ? s : a));
  const head = (s) => (
    <p className="cc-tf-head">
      <b>{s.label}</b>
      <span>{s.note}</span>
    </p>
  );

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

        <div className={`cc-tf-stage${view ? "" : " is-idle"}`}>
          {/* 看不见的撑高层：三个较高的画面叠在一起，舞台高度取其中最高的，换画面、换语言、换屏宽都不跳 */}
          <div className="cc-tf-sizer" aria-hidden="true" inert>
            <div className="cc-tf-view">
              {head(longest)}
              <InsightsView insights={flow.insights} />
            </div>
            <div className="cc-tf-view">
              {head(longest)}
              <StylesView directions={flow.directions} picks={flow.picks} ui={ui} />
            </div>
            <div className="cc-tf-view">
              {head(longest)}
              <ul className="cc-picks">
                {flow.picks.map((p, i) => (
                  <PickCard key={p.id} pick={p} ui={ui} ready index={i} onFlip={noop} />
                ))}
              </ul>
            </div>
          </div>
          {view && (
            <div className="cc-tf-view" key={view}>
              {head(flow.steps[viewStep])}
              {view === "model" && (
                <ModelView model={flow.model} ui={ui} linking={shown.step >= 1} linked={shown.done >= 2} />
              )}
              {view === "insights" && <InsightsView insights={flow.insights} />}
              {view === "styles" && <StylesView directions={flow.directions} picks={flow.picks} ui={ui} />}
              {view === "cards" && (
                <ul className="cc-picks">
                  {flow.picks.map((p, i) => (
                    <PickCard
                      key={p.id}
                      pick={p}
                      ui={ui}
                      ready={shown.cards > i}
                      index={i}
                      onFlip={() => pop(POP)}
                    />
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className={`cc-msg cc-msg--bot cc-tf-answer${shown.words ? " is-on" : ""}`}>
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
            <span>
              <b>{flow.file.name}</b>
              <span>{flow.file.meta}</span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
