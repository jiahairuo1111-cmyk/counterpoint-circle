"use client";

import { FormEvent, useMemo, useState } from "react";
import { AiExplanationEn } from "./AiExplanationEn";
import { CounterpointMark } from "./CounterpointMark";
import { BirthInputError, calculateBazi, type Chart, type Element } from "../lib/bazi";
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

const elementOrder: Element[] = ["木", "火", "土", "金", "水"];

type PillarPart = { romanized: string; element: Element };

const stems: Record<string, PillarPart> = {
  甲: { romanized: "Jia", element: "木" }, 乙: { romanized: "Yi", element: "木" },
  丙: { romanized: "Bing", element: "火" }, 丁: { romanized: "Ding", element: "火" },
  戊: { romanized: "Wu", element: "土" }, 己: { romanized: "Ji", element: "土" },
  庚: { romanized: "Geng", element: "金" }, 辛: { romanized: "Xin", element: "金" },
  壬: { romanized: "Ren", element: "水" }, 癸: { romanized: "Gui", element: "水" },
};

const branches: Record<string, PillarPart> = {
  子: { romanized: "Zi", element: "水" }, 丑: { romanized: "Chou", element: "土" },
  寅: { romanized: "Yin", element: "木" }, 卯: { romanized: "Mao", element: "木" },
  辰: { romanized: "Chen", element: "土" }, 巳: { romanized: "Si", element: "火" },
  午: { romanized: "Wu", element: "火" }, 未: { romanized: "Wei", element: "土" },
  申: { romanized: "Shen", element: "金" }, 酉: { romanized: "You", element: "金" },
  戌: { romanized: "Xu", element: "土" }, 亥: { romanized: "Hai", element: "水" },
};

function translatePillar(pillar: string) {
  const [stem, branch] = Array.from(pillar);
  const stemPart = stems[stem];
  const branchPart = branches[branch];
  return {
    romanized: `${stemPart?.romanized ?? stem} ${branchPart?.romanized ?? branch}`,
    elements: `${stemPart ? labels[stemPart.element] : ""}${stemPart && branchPart ? " · " : ""}${branchPart ? labels[branchPart.element] : ""}`,
  };
}

type Person = {
  name: string;
  city: string;
  note: string;
  image: string;
  element: Element;
  e: Record<Element, number>;
};

type ElementProfile = {
  element: string;
  image: string;
  name: string;
  line: string;
  mayBalanceBy: string;
  values: Record<Element, number>;
  connection: { name: string; image: string; energy: string; copy: string };
};

const people: Person[] = [
  { name: "Jun", city: "London", note: "Independent bookseller · long walks after rain", image: "/people/wood.png", element: "木", e: { 木: 5, 火: 3, 土: 2, 金: 1, 水: 3 } },
  { name: "Amara", city: "Copenhagen", note: "Community architect · makes room for new ideas", image: "/people/fire.png", element: "火", e: { 木: 2, 火: 5, 土: 3, 金: 2, 水: 1 } },
  { name: "Leena", city: "Melbourne", note: "Ceramicist · keeps a table for friends", image: "/people/earth.png", element: "土", e: { 木: 2, 火: 2, 土: 5, 金: 2, 水: 2 } },
  { name: "Mateo", city: "Mexico City", note: "Sound designer · listens for what belongs together", image: "/people/metal-latin-v2.png", element: "金", e: { 木: 1, 火: 2, 土: 3, 金: 5, 水: 2 } },
  { name: "Mina", city: "Vancouver", note: "Filmmaker · follows a question to the water", image: "/people/water.png", element: "水", e: { 木: 3, 火: 1, 土: 2, 金: 4, 水: 5 } },
];

const elementProfiles: ElementProfile[] = [
  {
    element: "Wood", image: "/people/wood.png", name: "Jun", line: "Curious. Expansive. Ready to begin.", mayBalanceBy: "May find balance with Water + Metal.", values: { 木: 5, 火: 3, 土: 2, 金: 1, 水: 3 },
    connection: { name: "Mina", image: "/people/water.png", energy: "Water · Metal", copy: "Jun brings movement and possibility. Mina introduces reflection and a clearer edge to the exchange." },
  },
  {
    element: "Fire", image: "/people/fire.png", name: "Amara", line: "Expressive. Catalytic. Warm in motion.", mayBalanceBy: "May find balance with Water + Metal.", values: { 木: 2, 火: 5, 土: 3, 金: 2, 水: 1 },
    connection: { name: "Laleh", image: "/people/hero-european-v2.png", energy: "Water · Metal", copy: "Amara brings momentum. Laleh adds reflection and precision, so neither person has to be the same to be in conversation." },
  },
  {
    element: "Earth", image: "/people/earth.png", name: "Leena", line: "Steady. Receiving. A place to land.", mayBalanceBy: "May find balance with Wood + Water.", values: { 木: 2, 火: 2, 土: 5, 金: 2, 水: 2 },
    connection: { name: "Jun", image: "/people/wood.png", energy: "Wood", copy: "Leena offers steadiness. Jun brings a gentle outward motion that can keep the relationship from becoming fixed." },
  },
  {
    element: "Metal", image: "/people/metal-latin-v2.png", name: "Mateo", line: "Clear. Exacting. Attentive to form.", mayBalanceBy: "May find balance with Fire + Wood.", values: { 木: 1, 火: 2, 土: 3, 金: 5, 水: 2 },
    connection: { name: "Amara", image: "/people/fire.png", energy: "Fire", copy: "Mateo notices structure. Amara brings initiation, helping clarity turn into something shared and alive." },
  },
  {
    element: "Water", image: "/people/water.png", name: "Mina", line: "Reflective. Adaptive. Deeply observant.", mayBalanceBy: "May find balance with Earth + Fire.", values: { 木: 3, 火: 1, 土: 2, 金: 4, 水: 5 },
    connection: { name: "Leena", image: "/people/earth.png", energy: "Earth", copy: "Mina makes room for nuance. Leena offers a steady surface on which that depth can become trust." },
  },
];

const exampleProfiles = {
  amara: { 木: 2, 火: 5, 土: 3, 金: 2, 水: 1 } as Record<Element, number>,
  laleh: { 木: 3, 火: 1, 土: 2, 金: 4, 水: 5 } as Record<Element, number>,
  together: { 木: 5, 火: 6, 土: 5, 金: 6, 水: 6 } as Record<Element, number>,
};

function matchReason(a: Record<Element, number>, b: Record<Element, number>) {
  const gaps = (Object.keys(a) as Element[])
    .filter((key) => a[key] < 3 && b[key] > a[key])
    .sort((left, right) => (3 - a[right]) * b[right] - (3 - a[left]) * b[left]);

  if (!gaps.length) {
    return "Your visible element profiles are relatively even. The comparison comes more from avoiding excessive overlap than from one single element being filled.";
  }

  const names = gaps.slice(0, 2).map((key) => labels[key]).join(" and ");
  return `${names} are quieter in your visible eight-character profile. They are more present in this person's profile, which is why this person appears higher in the complementarity comparison.`;
}

function sharedPattern(a: Record<Element, number>, b: Record<Element, number>): Record<Element, number> {
  return elementOrder.reduce((pattern, key) => {
    pattern[key] = (a[key] + b[key]) / 2;
    return pattern;
  }, {} as Record<Element, number>);
}

function ElementDiagram({ title, values, combined = false }: { title: string; values: Record<Element, number>; combined?: boolean }) {
  return <div className={`element-diagram${combined ? " is-combined" : ""}`} aria-label={`${title} visible Five Elements distribution`}>
    <small>{title}</small>
    <div className="diagram-bars">{elementOrder.map((key) => <div key={key}><span>{labels[key]}</span><i><em style={{ width: `${Math.min(100, Math.max(12, values[key] / 6 * 100))}%`, background: colors[key] }}/></i></div>)}</div>
  </div>;
}

export default function Home() {
  const [chart, setChart] = useState<Chart | null>(null);
  const [error, setError] = useState("");
  const [partnerChart, setPartnerChart] = useState<Chart | null>(null);
  const [partnerError, setPartnerError] = useState("");
  const [expandedMatch, setExpandedMatch] = useState<string | null>(null);
  const [selectedPerson, setSelectedPerson] = useState("Amara");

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

  const selectedProfile = elementProfiles.find((profile) => profile.name === selectedPerson) ?? elementProfiles[1];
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
      setChart(calculateBazi(date, time));
      setPartnerChart(null);
      setPartnerError("");
      setError("");
    } catch (reason) {
      if (reason instanceof BirthInputError) {
        setError(reason.issue === "future-date" ? "Birth date cannot be in the future." : reason.issue === "time" ? "Enter a valid birth time." : "Enter a valid calendar date.");
      } else setError("We could not calculate this moment. Please check your details.");
    }
  }

  function submitPartner(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const date = String(form.get("partner-date"));
    const time = String(form.get("partner-time"));
    if (!date || !time) {
      setPartnerError("Please enter a complete birth date and time for the second person.");
      return;
    }
    try {
      setPartnerChart(calculateBazi(date, time));
      setPartnerError("");
    } catch (reason) {
      if (reason instanceof BirthInputError) {
        setPartnerError(reason.issue === "future-date" ? "Birth date cannot be in the future." : reason.issue === "time" ? "Enter a valid birth time." : "Enter a valid calendar date.");
      } else setPartnerError("We could not calculate this moment. Please check the details.");
    }
  }

  return <main className="en people-first">
    <nav>
      <a className="brand" href="#top"><CounterpointMark/><small>COUNTERPOINT</small></a>
      <div><a href="#elements">People</a><a href="#method">Our method</a><a className="language" href="/zh">中文</a><button onClick={go}>Find your complement</button></div>
    </nav>

    <section className="hero hero-people" id="top">
      <div className="hero-copy">
        <span className="eyebrow">A RELATIONSHIP PLATFORM INSPIRED BY EASTERN WISDOM</span>
        <h1>Know your nature.<br/><em>Meet your complement.</em></h1>
        <p>Some people mirror you. Others bring what you naturally lack. Counterpoint uses the Five Elements to reveal the difference.</p>
        <p className="hero-principle">Different by nature. Balanced together.</p>
        <div className="actions"><button className="primary" onClick={go}>Find your complement <span>→</span></button></div>
        <p className="hero-product-line">Enter your birth details to discover your elemental pattern—and the kinds of people who may bring it into balance.</p>
      </div>
      <figure className="hero-photo"><img src="/people/hero-counterpoint-pair-v3.png" alt="Two independent women in a quiet editorial composition"/><figcaption>Who might bring her into balance?</figcaption></figure>
    </section>

    <section className="human-idea">
      <div><span className="eyebrow">THE HUMAN IDEA</span><h2>People do not need to be alike to bring one another into balance.</h2></div>
      <div><p>Bazi is only the method. Human connection is the story.</p></div>
    </section>

    <section className="elements" id="elements">
      <header><span className="eyebrow">01 / MEET FIVE PEOPLE</span><h2>Five distinct ways of<br/>being in the world.</h2><p>Select a person to see one possible counterpoint.</p></header>
      <div className="element-gallery">
        {elementProfiles.map((profile, index) => <article className={`element-card element-${index + 1}${selectedProfile.name === profile.name ? " is-selected" : ""}`} key={profile.element}>
          <img src={profile.image} alt={`${profile.name}, a portrait associated with ${profile.element}`}/>
          <div><span>{String(index + 1).padStart(2, "0")} / {profile.element}</span><h3>{profile.name}</h3><p>{profile.line}</p><p className="element-balance-note">{profile.mayBalanceBy}</p><button type="button" onClick={() => setSelectedPerson(profile.name)} aria-pressed={selectedProfile.name === profile.name}>Meet their complement <b>→</b></button></div>
        </article>)}
      </div>
      <section className="connection-reveal" key={selectedProfile.name} aria-live="polite">
        <div className="connection-person"><img src={selectedProfile.image} alt={selectedProfile.name}/><div><small>{selectedProfile.element.toUpperCase()}</small><h3>{selectedProfile.name}</h3></div></div>
        <div className="connection-bridge"><span aria-hidden="true">+</span><i aria-hidden="true"/><p>Potential<br/>counterpoint</p></div>
        <div className="connection-person"><img src={selectedProfile.connection.image} alt={selectedProfile.connection.name}/><div><small>{selectedProfile.connection.energy}</small><h3>{selectedProfile.connection.name}</h3></div></div>
        <p className="connection-copy">{selectedProfile.connection.copy}</p>
      </section>
    </section>

    <section className="example-match">
      <header><span className="eyebrow">02 / A RELATIONSHIP, IN VIEW</span><h2>Not a score.<br/>A reason.</h2><p>Two different profiles can make a more balanced shared pattern.</p></header>
      <div className="example-layout example-layout-diagrams">
        <article className="example-person"><img src="/people/fire.png" alt="Amara in a warm editorial portrait"/><div><span>AMARA</span><h3>Fire-forward</h3><p>Momentum, warmth, and a readiness to begin.</p></div></article>
        <div className="example-explanation">
          <div className="example-symbols" aria-hidden="true"><span>+</span><i>→</i></div>
          <h3>Different, then more balanced.</h3>
          <p>Amara brings Fire and momentum. Laleh brings Water, reflection and Metal clarity. Together, their visible pattern becomes more balanced.</p>
          <div className="diagram-set"><ElementDiagram title="Amara" values={exampleProfiles.amara}/><ElementDiagram title="Laleh" values={exampleProfiles.laleh}/><ElementDiagram title="Together" values={exampleProfiles.together} combined/></div>
          <small>A visible pattern, not a promise. Values, consent and real conversation always come first.</small>
        </div>
        <article className="example-person"><img src="/people/hero-european-v2.png" alt="Laleh in a quiet editorial portrait"/><div><span>LALEH</span><h3>Water &amp; Metal</h3><p>Reflection, clarity, and attention to what is left unsaid.</p></div></article>
      </div>
    </section>

    <section className="method method-people" id="method">
      <header><span className="eyebrow">03 / THE METHOD, AFTER THE PEOPLE</span><h2>How the method works.</h2></header>
      <div className="method-flow" aria-label="Birth data becomes a Five Elements profile, then balance analysis, then compatibility">
        <article><small>01</small><b>Birth data</b><p>Date and time provide the starting context.</p></article>
        <i aria-hidden="true">↓</i>
        <article><small>02</small><b>Five Elements profile</b><p>We make the visible distribution clear.</p></article>
        <i aria-hidden="true">↓</i>
        <article><small>03</small><b>Balance analysis</b><p>We look for gaps and excessive overlap.</p></article>
        <i aria-hidden="true">↓</i>
        <article><small>04</small><b>Compatibility</b><p>A transparent lens for possible complementarity.</p></article>
      </div>
      <p className="method-note">Solar-term boundaries and day conventions remain visible. Interpretation never replaces evidence.</p>
    </section>

    <section className="chart" id="chart">
      <div className="form">
        <span className="eyebrow">04 / FIND YOUR COMPLEMENT</span>
        <h2>Your nature is a pattern, not a verdict.</h2>
        <p className="prototype-note">Current prototype: supports birth data recorded in China Standard Time (UTC+8).</p>
        <details className="methodology-drawer">
          <summary>Calculation transparency &amp; current limits <span>+</span></summary>
          <div><p>The month pillar follows exact solar-term boundaries. This prototype uses civil midnight (00:00) for the day boundary; some schools use the 23:00 Zi-hour convention.</p><p>Automatic birthplace timezone handling, historical daylight-saving rules, and true-solar-time correction are not implemented yet.</p></div>
        </details>
        <form onSubmit={submit}>
          <label>Birth date<input name="date" type="date" defaultValue="1994-08-18" required aria-invalid={Boolean(error)}/></label>
          <label>Birth time<input name="time" type="time" defaultValue="14:30" required aria-invalid={Boolean(error)}/></label>
          {error && <p className="error wide" role="alert">{error}</p>}
          <button className="primary wide">Find my complement <span>→</span></button>
        </form>
      </div>

      <div className="result">
        {chart ? <>
          <header><div><small>YOUR FOUR PILLARS <i>八字</i></small><h3>Four moments. One visible pattern.</h3></div><span>{chart.dayBoundary === "midnight" ? "00:00 DAY BOUNDARY" : "23:00 ZI-HOUR BOUNDARY"}</span></header>
          <div className="pillars">{["Year", "Month", "Day", "Hour"].map((name, index) => {
            const pillar = chart.pillars[index];
            const translation = translatePillar(pillar);
            return <div key={name}><small>{name} pillar</small><b>{pillar}</b><span>{translation.romanized}</span><em>{translation.elements}</em></div>;
          })}</div>
          <div className="element-title"><span>Visible Five Elements <i>五行</i></span><small>the eight characters counted</small></div>
          <div className="bars">{(Object.entries(chart.elements) as [Element, number][]).map(([key, value]) => <div key={key}><span><b>{labels[key]}</b><small>{key}</small></span><i><em style={{ width: `${Math.max(8, value * 12.5)}%`, background: colors[key] }}/></i><b>{value}</b></div>)}</div>
          {chart.conventionSensitive && <aside className="boundary-note"><b>23:00–23:59 needs a convention check.</b><p>Some schools move the day pillar at the start of the Zi hour; others use civil midnight. The badge above records the choice used here. Compare both before treating this chart as final.</p></aside>}
          <aside className="insight"><small>DAY MASTER</small><div><b>{chart.dayMaster}</b><span>{stems[chart.dayMaster]?.romanized} · {stems[chart.dayMaster] && labels[stems[chart.dayMaster].element]}</span></div><p>This is the deterministic base chart for the stated UTC+8 assumption. Favorable elements, chart strength and pattern analysis differ by school; Counterpoint never presents one interpretation as unquestionable fact.</p></aside>
          <p className="lunar">Chinese lunar calendar reference / 农历: {chart.lunar}</p>
        </> : <div className="empty"><CounterpointMark className="empty-mark"/><h3>Your element profile will appear here.</h3><p>We show the chart evidence before any recommendation.</p></div>}
      </div>
    </section>

    {chart && <section className="matches" id="match">
      <header><span className="eyebrow">05 / PEOPLE WHO MAY COMPLEMENT YOU</span><h2>Possible<br/>complements.</h2><p>Balance is a lens, not a verdict. Intent, values, distance, boundaries and consent remain essential.</p></header>
      <div className="cards">{matches.map((person, index) => <article key={person.name}>
        <img className="match-photo" src={person.image} alt={`${person.name}, ${labels[person.element]}`}/>
        <div className="person"><div><p>{labels[person.element]}</p><h3>{person.name}</h3><span>{person.city}</span></div><small className="complement-label">Potential complement</small></div>
        <p className="person-note">{person.note}</p>
        <div className="why"><b>{index === 0 ? "Why this person comes first" : "Where you may complement each other"}</b><p>{person.reason}</p></div>
        <div className="tags">{(Object.entries(person.e) as [Element, number][]).map(([key, value]) => <span key={key} title={labels[key]} style={{ borderColor: colors[key] }}>{labels[key]} {value}</span>)}</div>
        {expandedMatch === person.name && <div className="score-evidence">
          <small>VISIBLE ELEMENT EVIDENCE</small>
          <p className="score-cap">This comparison ranks demo profiles by visible element contributions. It is not a compatibility percentage or prediction.</p>
          <div className="evidence-rows">{person.evidence.elements.filter((row) => row.complementUnits || row.overlapUnits).map((row) => <p key={row.key}><b>{labels[row.key as Element]}</b>{row.complementUnits > 0 && <> · your gap {row.need} × their {row.candidateCount} = +{row.complementUnits} complement units</>}{row.overlapUnits > 0 && <> · combined count {row.profileCount + row.candidateCount} = −{row.overlapUnits} overlap unit{row.overlapUnits === 1 ? "" : "s"}</>}</p>)}</div>
        </div>}
        <button aria-expanded={expandedMatch === person.name} onClick={() => setExpandedMatch(expandedMatch === person.name ? null : person.name)}>{expandedMatch === person.name ? "Hide the evidence  →" : "See the evidence  →"}</button>
      </article>)}</div>
      <AiExplanationEn chart={chart} match={{ name: matches[0].name, elements: matches[0].e, evidence: matches[0].evidence }} />
    </section>}

    {chart && <section className="two-person" id="compare">
      <header><span className="eyebrow">06 / A PRIVATE TWO-PERSON SESSION</span><h2>Bring a second<br/>person into view.</h2><p>Enter a second birth moment to compare two visible patterns. This prototype keeps both inputs in this browser only.</p></header>
      <div className="two-person-layout">
        <form className="partner-form" onSubmit={submitPartner}>
          <h3>Their birth details</h3>
          <p>Use this together, with their knowledge and consent.</p>
          <label>Birth date<input name="partner-date" type="date" required aria-invalid={Boolean(partnerError)}/></label>
          <label>Birth time<input name="partner-time" type="time" required aria-invalid={Boolean(partnerError)}/></label>
          {partnerError && <p className="error partner-error" role="alert">{partnerError}</p>}
          <button className="primary">Compare our patterns <span>→</span></button>
          <small>Nothing is saved, shared or used to make a decision about either person.</small>
        </form>
        <div className="two-person-result" aria-live="polite">
          {partnerChart ? <>
            <span className="eyebrow">A SHARED VIEW</span>
            <h3>Different patterns.<br/>A clearer conversation.</h3>
            <div className="diagram-set comparison-diagrams"><ElementDiagram title="You" values={chart.elements}/><ElementDiagram title="Them" values={partnerChart.elements}/><ElementDiagram title="Shared pattern" values={sharedPattern(chart.elements, partnerChart.elements)} combined/></div>
            <div className="pairing-reasons"><p><b>For you</b>{matchReason(chart.elements, partnerChart.elements)}</p><p><b>For them</b>{matchReason(partnerChart.elements, chart.elements)}</p></div>
            <p className="conversation-prompt"><b>Start here</b> What part of this description feels true in real life—and what part does not?</p>
            <small>Not a score. A reason to talk, not a verdict about a relationship.</small>
          </> : <div className="comparison-empty"><CounterpointMark className="empty-mark"/><h3>A shared pattern will appear here.</h3><p>We show both people and the combined view before offering any interpretation.</p></div>}
        </div>
      </div>
    </section>}

    <footer><span className="footer-brand"><CounterpointMark/> COUNTERPOINT</span><p>Ancient wisdom offers a language for reflection. Real relationships are still made through presence, choice and care.</p><span>OPENAI BUILD WEEK · 2026</span></footer>
  </main>;
}
