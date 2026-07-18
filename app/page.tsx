"use client";

import { FormEvent, useMemo, useState } from "react";
import { AiExplanationEn } from "./AiExplanationEn";
import { calculateBazi, type Chart, type DayBoundary, type Element } from "../lib/bazi";
import { matchEvidence } from "../lib/match.js";

const colors: Record<Element, string> = { 木: "#4f7c62", 火: "#d1684b", 土: "#b58a54", 金: "#8e8270", 水: "#4c7188" };
const labels: Record<Element, string> = { 木: "Wood", 火: "Fire", 土: "Earth", 金: "Metal", 水: "Water" };

type Person = { name: string; city: string; note: string; e: Record<Element, number> };
const people: Person[] = [
  { name: "Maya", city: "London", note: "Documentary photographer · old books and wild trails", e: { 木: 5, 火: 3, 土: 2, 金: 1, 水: 3 } },
  { name: "Theo", city: "Berlin", note: "Product designer · learning to make ceramics", e: { 木: 2, 火: 5, 土: 3, 金: 2, 水: 1 } },
  { name: "Iris", city: "Toronto", note: "Independent filmmaker · weekend diver", e: { 木: 3, 火: 2, 土: 1, 金: 3, 水: 5 } },
];

function matchReason(a: Record<Element, number>, b: Record<Element, number>) {
  const gaps = (Object.keys(a) as Element[])
    .filter((key) => a[key] < 3 && b[key] > a[key])
    .sort((left, right) => (3 - a[right]) * b[right] - (3 - a[left]) * b[left]);

  if (!gaps.length) {
    return "Your visible element profiles are relatively even. This score comes more from avoiding excessive overlap than from one single element being filled.";
  }

  const names = gaps.slice(0, 2).map((key) => labels[key]).join(" and ");
  return `${names} are quieter in your visible eight-character profile. They are more present in this person's profile, which is why their score rises in this transparent complementarity model.`;
}

export default function Home() {
  const [chart, setChart] = useState<Chart | null>(null);
  const [dayBoundary, setDayBoundary] = useState<DayBoundary>("midnight");
  const [error, setError] = useState("");
  const [expandedMatch, setExpandedMatch] = useState<string | null>(null);

  const matches = useMemo(
    () => chart
      ? people
        .map((person) => {
          const evidence = matchEvidence(chart.elements, person.e);
          return { ...person, score: evidence.score, evidence, reason: matchReason(chart.elements, person.e) };
        })
        .sort((a, b) => b.score - a.score)
      : [],
    [chart],
  );

  const go = () => document.getElementById("chart")?.scrollIntoView({ behavior: "smooth" });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const date = String(form.get("date"));
    const time = String(form.get("time"));
    if (!date || !time) {
      setError("Please enter a complete birth date and time.");
      return;
    }
    try {
      setChart(calculateBazi(date, time, dayBoundary));
      setError("");
    } catch {
      setError("We could not calculate this moment. Please check your details.");
    }
  }

  return <main className="en">
    <nav>
      <a className="brand" href="#top"><b>合序</b><small>HE XU</small></a>
      <div><a href="#method">Our method</a><a href="#match">How matching works</a><a className="language" href="/zh">中文</a><button onClick={go}>Read your map</button></div>
    </nav>

    <section className="hero" id="top">
      <span className="eyebrow">ANCIENT EASTERN WISDOM × MODERN RELATIONSHIPS</span>
      <h1>Know your nature.<br/><em>Meet your complement.</em></h1>
      <p>This is not a fortune-telling website. It is not another dating app. He Xu is an ancient Eastern relationship compatibility platform. Instead of asking "Who should I date?", it asks who brings you into balance. Two people do not need to be similar; they may balance each others energy.</p>
      <div className="actions"><button className="primary" onClick={go}>Begin with your nature <span>↘</span></button><small>No profile is created in this demo · Every result can be traced</small></div>
      <div className="orbit" aria-hidden="true"><i>木</i><i>火</i><i>土</i><i>金</i><i>水</i><b>合<br/>序</b></div>
    </section>

    <section className="philosophy">
      <div><span className="eyebrow">THE IDEA</span><h2>Compatibility is not always similarity.</h2></div>
      <div><p className="philosophy-lead">Some people complete what others naturally lack.</p><p>Bazi is only the method. Balance is the story: a quieter way to notice the qualities two people may bring to one another.</p></div>
    </section>

    <section className="method" id="method">
      <header><span className="eyebrow">01 / THE METHOD, IN VIEW</span><h2>Bazi is a method.<br/>Balance is the story.</h2></header>
      <div className="principles">
        <article><b>Solar terms, not shortcuts</b><p>The month pillar follows solar-term boundaries, not a rough lunar-month shortcut.</p></article>
        <article><b>A stated convention</b><p>The day-boundary convention is chosen in view. Timezone and true-solar-time limits remain explicit.</p></article>
        <article><b>An open method</b><p>Four Pillars, visible elements and score logic stay available for review. Interpretation never replaces evidence.</p></article>
      </div>
    </section>

    <section className="chart" id="chart">
      <div className="form">
        <span className="eyebrow">02 / KNOW YOUR NATURE</span>
        <h2>Your nature is a pattern, not a verdict.</h2>
        <p>This Build Week demo calculates from date and time in China Standard Time (UTC+8). It uses exact solar terms and makes the 00:00/23:00 day-boundary convention explicit. It does not yet apply birthplace coordinates, historical timezones, daylight saving, or true-solar-time correction.</p>
        <form onSubmit={submit}>
          <label>Birth date<input name="date" type="date" defaultValue="1994-08-18"/></label>
          <label>Birth time<input name="time" type="time" defaultValue="14:30"/></label>
          <label className="wide">Day boundary convention
            <select value={dayBoundary} onChange={(event) => setDayBoundary(event.target.value as DayBoundary)}>
              <option value="midnight">00:00 civil midnight — demo default</option>
              <option value="zi-hour">23:00 start of the Zi hour — used by some schools</option>
            </select>
          </label>
          <label className="wide">Birthplace<input name="place" defaultValue="Shenzhen, China"/></label>
          <aside className="wide">◎　<b>Why does place matter?</b><br/>　　In the full product, it will support timezone and true-solar-time correction. This demo does not use or store birthplace; every calculation uses UTC+8 standard time.</aside>
          {error && <p className="error wide">{error}</p>}
          <button className="primary wide">Create my element profile <span>→</span></button>
        </form>
      </div>

      <div className="result">
        {chart ? <>
          <header><div><small>YOUR FOUR PILLARS</small><h3>{chart.pillars.join(" · ")}</h3></div><span>{chart.dayBoundary === "midnight" ? "00:00 DAY BOUNDARY" : "23:00 ZI-HOUR BOUNDARY"}</span></header>
          <div className="pillars">{["Year", "Month", "Day", "Hour"].map((name, index) => <div key={name}><small>{name} pillar</small><b>{chart.pillars[index]}</b></div>)}</div>
          <div className="element-title"><span>Visible Five Elements distribution</span><small>the eight characters counted</small></div>
          <div className="bars">{(Object.entries(chart.elements) as [Element, number][]).map(([key, value]) => <div key={key}><span title={labels[key]}>{key}</span><i><em style={{ width: `${Math.max(8, value * 12.5)}%`, background: colors[key] }}/></i><b>{value}</b></div>)}</div>
          {chart.conventionSensitive && <aside className="boundary-note"><b>23:00–23:59 needs a convention check.</b><p>Some schools move the day pillar at the start of the Zi hour; others use civil midnight. The badge above records the choice used here. Compare both before treating this chart as final.</p></aside>}
          <aside className="insight"><small>DAY MASTER</small><b>{chart.dayMaster}</b><p>This is the deterministic base chart for the stated UTC+8 assumption. Favorable elements, chart strength and pattern analysis differ by school; He Xu never presents one interpretation as unquestionable fact.</p></aside>
          <p className="lunar">Traditional lunar date: {chart.lunar}</p>
        </> : <div className="empty"><b>八<br/>字</b><h3>Your element profile will appear here.</h3><p>We show the chart evidence before any recommendation.</p></div>}
      </div>
    </section>

    {chart && <section className="matches" id="match">
      <header><span className="eyebrow">03 / COMPATIBILITY, NOT SIMILARITY</span><h2>Compatibility is not always<br/>similarity.</h2><p>Balance is a lens, not a verdict. Intent, values, distance, boundaries and consent remain essential.</p></header>
      <div className="cards">{matches.map((person, index) => <article key={person.name}>
        <div className="person"><span>{person.name[0]}</span><div><h3>{person.name}</h3><p>{person.city} · {person.note}</p></div><strong>{person.score}<small>%</small></strong></div>
        <div className="why"><b>{index === 0 ? "Why this person comes first" : "Where you may complement each other"}</b><p>{person.reason}</p></div>
        <div className="tags">{(Object.entries(person.e) as [Element, number][]).map(([key, value]) => <span key={key} title={labels[key]} style={{ borderColor: colors[key] }}>{labels[key]} {value}</span>)}</div>
        {expandedMatch === person.name && <div className="score-evidence">
          <small>TRANSPARENT SCORE</small>
          <p className="score-formula">{person.evidence.base} + 1.8 × {person.evidence.complementUnits} − 2 × {person.evidence.overlapUnits} = {person.evidence.rawScore.toFixed(1)} → {person.score}%</p>
          <p className="score-cap">Rounded, then capped from 62% to 96%.</p>
          <div className="evidence-rows">{person.evidence.elements.filter((row) => row.complementUnits || row.overlapUnits).map((row) => <p key={row.key}><b>{labels[row.key as Element]}</b>{row.complementUnits > 0 && <> · your gap {row.need} × their {row.candidateCount} = +{row.complementUnits} complement units</>}{row.overlapUnits > 0 && <> · combined count {row.profileCount + row.candidateCount} = −{row.overlapUnits} overlap unit{row.overlapUnits === 1 ? "" : "s"}</>}</p>)}</div>
        </div>}
        <button aria-expanded={expandedMatch === person.name} onClick={() => setExpandedMatch(expandedMatch === person.name ? null : person.name)}>{expandedMatch === person.name ? "Hide the evidence　↑" : "See the evidence　→"}</button>
      </article>)}</div>
      <AiExplanationEn chart={chart} match={{ name: matches[0].name, score: matches[0].score, elements: matches[0].e, evidence: matches[0].evidence }} />
    </section>}

    <footer><span>合序 · HE XU</span><p>Ancient wisdom offers a language for reflection. Real relationships are still made through presence, choice and care.</p><span>OPENAI BUILD WEEK · 2026</span></footer>
  </main>;
}