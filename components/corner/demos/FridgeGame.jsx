"use client";

// 云端小灶的玩具版：从 3×3 冰箱里挑最多三样，点「开火」，颠勺之后出一张菜谱卡。
// 龙虾、牛排、惠灵顿三道出 Colar 的实拍照片；牛排 + 鸡蛋 + 黄油是隐藏菜。

import { useEffect, useRef, useState } from "react";
import { ART } from "@/lib/corner";
import { FRIDGE_UI, INGREDIENTS, matchRecipe } from "@/lib/corner-demos";
import Ingredient from "./Ingredient";

const COOK_MS = 1500;

export default function FridgeGame({ lang }) {
  const ui = FRIDGE_UI[lang];
  const other = lang === "zh" ? "en" : "zh";
  const [picked, setPicked] = useState([]);
  const [stage, setStage] = useState("pick");
  const [dish, setDish] = useState(null);
  const timer = useRef(0);
  const resultRef = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (stage === "done") resultRef.current?.focus({ preventScroll: true });
  }, [stage]);

  const toggle = (key) => {
    setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : p.length >= 3 ? p : [...p, key]));
  };

  const cook = () => {
    setDish(matchRecipe(picked));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("done");
      return;
    }
    setStage("cooking");
    timer.current = setTimeout(() => setStage("done"), COOK_MS);
  };

  const again = () => {
    clearTimeout(timer.current);
    setPicked([]);
    setDish(null);
    setStage("pick");
  };

  const nameOf = (key) => INGREDIENTS.find((i) => i.key === key)[lang];

  return (
    <div className="cc-kitchen">
      <div className="cc-fridge">
        <p className="cc-fridge-head">
          <span className="cc-fridge-title">{ui.fridge}</span>
          <span>{ui.pick}</span>
        </p>
        <ul className="cc-fridge-grid">
          {INGREDIENTS.map((ing) => {
            const on = picked.includes(ing.key);
            return (
              <li key={ing.key}>
                <button
                  type="button"
                  className={`cc-ing${on ? " is-on" : ""}`}
                  aria-pressed={on}
                  disabled={stage !== "pick" || (!on && picked.length >= 3)}
                  onClick={() => toggle(ing.key)}
                >
                  <Ingredient name={ing.key} />
                  <span>{ing[lang]}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={`cc-stove is-${stage}`}>
        {stage === "done" && dish ? (
          <article className="cc-dish" tabIndex={-1} ref={resultRef} aria-live="polite">
            {dish.hidden && <span className="cc-dish-badge">{ui.hidden}</span>}
            {dish.photo && (
              <figure className="cc-dish-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={dish.photo.src} width={dish.photo.w} height={dish.photo.h} alt={dish[lang].name} />
                <figcaption>{ui.photo}</figcaption>
              </figure>
            )}
            <h3 className="cc-dish-name">{dish[lang].name}</h3>
            <p className="cc-dish-alt" lang={other === "zh" ? "zh-CN" : "en"}>
              {dish[other].name}
            </p>
            <p className="cc-dish-time">
              {dish.mins} {ui.mins}
            </p>
            <ol className="cc-dish-steps">
              {dish[lang].steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <button type="button" className="cc-btn cc-btn--ghost" onClick={again}>
              {ui.again}
            </button>
          </article>
        ) : (
          <>
            <div className="cc-stove-chef" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ART.cook.src} width={ART.cook.w} height={ART.cook.h} alt="" loading="lazy" />
              {stage === "cooking" && <span className="cc-sfx">SIZZLE!</span>}
            </div>
            <div className="cc-wok">
              <p className="cc-wok-label">{ui.picked}</p>
              <ul className="cc-wok-items">
                {picked.length === 0 && <li className="is-empty">{ui.empty}</li>}
                {picked.map((k) => (
                  <li key={k}>
                    <Ingredient name={k} />
                    {nameOf(k)}
                  </li>
                ))}
              </ul>
              <button type="button" className="cc-btn cc-cook-btn" disabled={picked.length === 0 || stage === "cooking"} onClick={cook}>
                {stage === "cooking" ? ui.cooking : ui.cook}
              </button>
            </div>
          </>
        )}
      </div>

      <p className="cc-demo-label cc-kitchen-label">{ui.label}</p>
    </div>
  );
}
