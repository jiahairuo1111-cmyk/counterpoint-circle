"use client";

import { FormEvent, useMemo, useState } from "react";
import { AiExplanationEn } from "./AiExplanationEn";
import { calculateBazi, type Chart, type DayBoundary, type Element } from "../lib/bazi";
import { matchEvidence } from "../lib/match.js";

const colors: Record<Element, string> = {
  木: "#5f7863",
  火: "#b85f45",
  土: "#a8875c",
  金: "#8a8c83",
  水: "#597c91",
};

const labels: Record<Element, string> = {
  木: "Wood",
  火: "Fire",
  土: "Earth",
  金: "Metal",
  水: "Water",
};

type Person = {
  name: string;
  city: string;
  note: string;
  image: string;
  element: Element;
  e: Record<Element, number>;
};

const people: Person[] = [
  {
    name: "Jun",
    city: "London",
    note: "Independent bookseller · long walks after rain",
    image: "/people/wood.png",
    element: "木",
    e: { 木: 5, 火: 3, 土: 2, 金: 1, 水: 3 },
  },
  {
    name: "Amara",
    city: "Copenhagen",
    note: "Community architect · makes room for new ideas",
    image: "/people/fire.png",
    element: "火",
    e: { 木: 2, 火: 5, 土: 3, 金: 2, 水: 1 },
  },
  {
    name: "Leena",
    city: "Melbourne",
    note: "Ceramicist · keeps a table for friends",
    image: "/people/earth.png",
    element: "土",
    e: { 木: 2, 火: 2, 土: 5, 金: 2, 水: 2 },
  },
  {
    name: "Ren",
    city: "Kyoto",
    note: "Typographer · notices what can be made clearer",
    image: "/people/metal.png",
    element: "金",
    e: { 木: 1, 火: 2, 土: 3, 金: 5, 水: 2 },
  },
  {
    name: "Laleh",
    city: "Vancouver",
    note: "Filmmaker · follows a question to the water",
    image: "/people/water.png",
    element: "水",
    e: { 木: 3, 火: 1, 土: 2, 金: 4, 水: 5 },
  },
];

const elementProfiles = [
  { element: "Wood" as const, image: "/people/wood.png", name: "Jun", line: "Curious. Expansive. Ready to begin." },
  { element: "Fire" as const, image: "/people/fire.png", name: "Amara", line: "Expressive. Catalytic. Warm in motion." },
  { element: "Earth" as const, image: "/people/earth.png", name: "Leena", line: "Steady. Receiving. A place to land." },
  { element: "Metal" as const, image: "/people/metal.png", name: "Ren", line: "Clear. Exacting. Attentive to form." },
  { element: "Water" as const, image: "/people/water.png", name: "Laleh", line: "Reflective. Adaptive. Deeply observant." },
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

  return <main className="en people-first">
    <nav>
      <a className="brand" href="#top"><b>合序</b><small>HE XU</small></a>
      <div><a href="#elements">The elements</a><a href="#method">Our method</a><a className="language" href="/zh">中文</a><button onClick={go}>Discover your element</button></div>
    </nav>

    <section className="hero hero-people" id="top">
      <div className="hero-copy">
        <span className="eyebrow">AN EASTERN PHILOSOPHY OF HUMAN COMPATIBILITY</span>
        <h1>Know your nature.<br/><em>Meet your complement.</em></h1>
        <p>Some people mirror you. Some people balance you. Ancient Eastern wisdom helps reveal the difference.</p>
        <div className="actions"><button className="primary" onClick={go}>Discover your element <span>→</span></button><small>A quiet place to begin with people, not labels.</small></div>
      </div>
      <figure className="hero-photo"><img src="/people/hero-portrait.png" alt="A thoughtful woman seated in soft window light"/><figcaption>Every person is more than a profile.</figcaption></figure>
    </section>

    <section className="human-idea">
      <div><span className="eyebrow">THE IDEA</span><h2>Compatibility is not always similarity.</h2></div>
      <div><p className="philosophy-lead">Some people complete what others naturally lack.</p><p>Bazi is only the method. Balance is the story: a gentler language for noticing what two people may bring to one another.</p></div>
    </section>

    <section className="elements" id="elements">
      <header><span className="eyebrow">01 / PEOPLE, NOT TYPES</span><h2>Five ways of moving<br/>through the world.</h2><p>The Five Elements are not five boxes. They are a way to notice different human qualities, held lightly.</p></header>
      <div className="element-gallery">
        {elementProfiles.map((profile, index) => <article className={`element-card element-${index + 1}`} key={profile.element}>
          <img src={profile.image} alt={`${profile.name}, a portrait representing ${profile.element}`}/>
          <div><span>{String(index + 1).padStart(2, "0")} / {profile.element}</span><h3>{profile.name}</h3><p>{profile.line}</p></div>
        </article>)}
      </div>
    </section>

    <section className="method method-people" id="method">
      <header><span className="eyebrow">02 / HOW MATCHING WORKS</span><h2>A simple way to<br/>see the pattern.</h2><p>Only after the human story comes the method behind it.</p></header>
      <div className="method-flow" aria-label="Birth data becomes a Five Elements profile, then balance analysis, then compatibility">
        <article><small>01</small><b>Birth data</b><p>Date, time and place provide the starting context.</p></article>
        <i aria-hidden="true">↓</i>
        <article><small>02</small><b>Five Elements profile</b><p>We make the visible distribution clear.</p></article>
        <i aria-hidden="true">↓</i>
        <article><small>03</small><b>Balance analysis</b><p>We look for gaps and excessive overlap.</p></article>
        <i aria-hidden="true">↓</i>
        <article><small>04</small><b>Compatibility</b><p>A transparent lens for possible complementarity.</p></article>
      </div>
      <p className="method-note">Solar-term boundaries and day conventions remain visible. Interpretation never replaces evidence.</p>
    </section>

    <section className="example-match">
      <header><span className="eyebrow">03 / AN EXAMPLE, IN VIEW</span><h2>What balance can look like<br/>between two people.</h2></header>
      <div className="example-layout">
        <article className="example-person"><img src="/people/fire.png" alt="Amara in a warm editorial portrait"/><div><span>AMARA</span><h3>Fire-forward</h3><p>Expressive, initiating, quick to make a connection.</p></div></article>
        <div className="example-explanation"><span className="example-line" aria-hidden="true"/><p className="eyebrow">NOT A SCORE. A REASON.</p><h3>She brings Water and Metal.</h3><p>Where Amara is rich in Fire, Laleh adds calm reflection and clear boundaries. In this model, their visible profiles move toward a more balanced whole.</p><small>Compatibility is a starting point for curiosity, not a verdict about a relationship.</small></div>
        <article className="example-person"><img src="/people/water.png" alt="Laleh by a quiet waterfront"/><div><span>LALEH</span><h3>Water &amp; Metal</h3><p>Reflective, discerning, attentive to what is left unsaid.</p></div></article>
      </div>
    </section>

    <section className="chart" id="chart">
      <div className="form">
        <span className="eyebrow">04 / DISCOVER YOUR ELEMENT</span>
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
          <aside className="wide"><b>Why does place matter?</b><br/>In the full product, it will support timezone and true-solar-time correction. This demo does not use or store birthplace; every calculation uses UTC+8 standard time.</aside>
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
        </> : <div className="empty"><span className="empty-mark">合序</span><h3>Your element profile will appear here.</h3><p>We show the chart evidence before any recommendation.</p></div>}
      </div>
    </section>

    {chart && <section className="matches" id="match">
      <header><span className="eyebrow">05 / PEOPLE WHO MAY BALANCE YOU</span><h2>Compatibility is not always<br/>similarity.</h2><p>Balance is a lens, not a verdict. Intent, values, distance, boundaries and consent remain essential.</p></header>
      <div className="cards">{matches.map((person, index) => <article key={person.name}>
        <img className="match-photo" src={person.image} alt={`${person.name}, ${labels[person.element]}`}/>
        <div className="person"><div><p>{labels[person.element]}</p><h3>{person.name}</h3><span>{person.city}</span></div><strong>{person.score}<small>%</small></strong></div>
        <p className="person-note">{person.note}</p>
        <div className="why"><b>{index === 0 ? "Why this person comes first" : "Where you may complement each other"}</b><p>{person.reason}</p></div>
        <div className="tags">{(Object.entries(person.e) as [Element, number][]).map(([key, value]) => <span key={key} title={labels[key]} style={{ borderColor: colors[key] }}>{labels[key]} {value}</span>)}</div>
        {expandedMatch === person.name && <div className="score-evidence">
          <small>TRANSPARENT SCORE</small>
          <p className="score-formula">{person.evidence.base} + 1.8 × {person.evidence.complementUnits} − 2 × {person.evidence.overlapUnits} = {person.evidence.rawScore.toFixed(1)} → {person.score}%</p>
          <p className="score-cap">Rounded, then capped from 62% to 96%.</p>
          <div className="evidence-rows">{person.evidence.elements.filter((row) => row.complementUnits || row.overlapUnits).map((row) => <p key={row.key}><b>{labels[row.key as Element]}</b>{row.complementUnits > 0 && <> · your gap {row.need} × their {row.candidateCount} = +{row.complementUnits} complement units</>}{row.overlapUnits > 0 && <> · combined count {row.profileCount + row.candidateCount} = −{row.overlapUnits} overlap unit{row.overlapUnits === 1 ? "" : "s"}</>}</p>)}</div>
        </div>}
        <button aria-expanded={expandedMatch === person.name} onClick={() => setExpandedMatch(expandedMatch === person.name ? null : person.name)}>{expandedMatch === person.name ? "Hide the evidence  →" : "See the evidence  →"}</button>
      </article>)}</div>
      <AiExplanationEn chart={chart} match={{ name: matches[0].name, score: matches[0].score, elements: matches[0].e, evidence: matches[0].evidence }} />
    </section>}

    <footer><span>合序 · HE XU</span><p>Ancient wisdom offers a language for reflection. Real relationships are still made through presence, choice and care.</p><span>OPENAI BUILD WEEK · 2026</span></footer>
  </main>;
}
