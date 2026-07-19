"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { AiExplanation } from "../AiExplanation";
import { CounterpointMark } from "../CounterpointMark";
import { BirthInputError, calculateBazi, type Chart, type DayBoundary, type Element } from "../../lib/bazi";
import { matchEvidence } from "../../lib/match.js";

const colors: Record<Element, string> = { 木: "#4f7c62", 火: "#d1684b", 土: "#b58a54", 金: "#8e8270", 水: "#4c7188" };

type Person = { name: string; city: string; note: string; e: Record<Element, number> };
const people: Person[] = [
  { name: "林澈", city: "杭州", note: "独立摄影师 · 喜欢山野与旧书", e: { 木: 5, 火: 3, 土: 2, 金: 1, 水: 3 } },
  { name: "夏予", city: "上海", note: "产品设计师 · 正在学习陶艺", e: { 木: 2, 火: 5, 土: 3, 金: 2, 水: 1 } },
  { name: "周屿", city: "深圳", note: "纪录片导演 · 周末会去潜水", e: { 木: 3, 火: 2, 土: 1, 金: 3, 水: 5 } },
];

function matchReason(a: Record<Element, number>, b: Record<Element, number>) {
  const gaps = (Object.keys(a) as Element[])
    .filter((key) => a[key] < 3 && b[key] > a[key])
    .sort((left, right) => (3 - a[right]) * b[right] - (3 - a[left]) * b[left]);

  if (!gaps.length) {
    return "你的八字表层五行相对均衡；这次比较更多来自避免过度叠加，而不是单一元素的补足。";
  }

  const names = gaps.slice(0, 2).join("、");
  return `你的八字表层里，${names} 相对较弱；对方的对应元素更明显，因此在这套公开的互补比较中排得更靠前。`;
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
      setError("请填写完整的出生日期与时间");
      return;
    }
    try {
      setChart(calculateBazi(date, time, dayBoundary));
      setError("");
    } catch (reason) {
      if (reason instanceof BirthInputError) {
        setError(reason.issue === "future-date" ? "出生日期不能晚于今天。" : reason.issue === "time" ? "请输入有效的出生时间。" : "请输入真实有效的出生日期。");
      } else setError("这个时间暂时无法排盘，请检查输入");
    }
  }

  return <main>
    <nav>
      <a className="brand" href="#top"><CounterpointMark/><small>COUNTERPOINT</small></a>
      <div><a href="#method">推导方法</a><a href="#match">匹配逻辑</a><Link className="language" href="/">EN</Link><button onClick={go}>开始排盘</button></div>
    </nav>

    <section className="hero" id="top">
      <span className="eyebrow">BAZI-BASED SOCIAL DISCOVERY</span>
      <h1>知己之性，<br/><em>遇见相补之人。</em></h1>
      <p>COUNTERPOINT 不是算命网站，也不想成为又一个交友 App。它借由东方关系智慧，邀请你认识自己的五行结构，再遇见可能带来平衡的人。</p>
      <div className="actions"><button className="primary" onClick={go}>开始认识自己 <span>↘</span></button><small>不创建账户 · 结果可复核</small></div>
      <div className="orbit" aria-hidden="true"><i>木</i><i>火</i><i>土</i><i>金</i><i>水</i><CounterpointMark className="orbit-mark"/></div>
    </section>

    <section className="philosophy">
      <div><span className="eyebrow">COUNTERPOINT 的想法</span><h2>合拍，未必是相像。</h2></div>
      <div><p className="philosophy-lead">有些人，恰好补足另一些人自然缺少的部分。</p><p>八字只是方法，平衡才是故事：用一种更安静的语言，看见两个人可能带给彼此的东西。</p></div>
    </section>

    <section className="method" id="method">
      <header><span className="eyebrow">01 / 方法，在视野之内</span><h2>八字只是方法。<br/>平衡才是故事。</h2></header>
      <div className="principles">
        <article><b>节气定月</b><p>月柱依照节气交接，而不是用农历初一作粗略替代。</p></article>
        <article><b>口径说清</b><p>换日口径由你选择；时区与真太阳时的边界也会明确写出。</p></article>
        <article><b>方法公开</b><p>四柱、表层五行与分数依据都可复核；解释不代替证据。</p></article>
      </div>
    </section>

    <section className="chart" id="chart">
      <div className="form">
        <span className="eyebrow">02 / 认识你的本性</span>
        <h2>你的本性是一种结构，不是一句判词。</h2>
        <p className="prototype-note">本原型目前只适用于出生记录为中国标准时间（UTC+8）的情况。</p>
        <details className="methodology-drawer">
          <summary>计算说明与当前限制 <span>+</span></summary>
          <div><p>月份按精确节气交接推导；换日口径可选择民用午夜或 23:00 子初。</p><p>出生地时区、历史夏令时与真太阳时校正尚未实现。此原型不会使用或存储出生地。</p></div>
        </details>
        <form onSubmit={submit}>
          <label>出生日期<input name="date" type="date" defaultValue="1994-08-18" required aria-invalid={Boolean(error)}/></label>
          <label>出生时间<input name="time" type="time" defaultValue="14:30" required aria-invalid={Boolean(error)}/></label>
          <label className="wide">换日口径
            <select value={dayBoundary} onChange={(event) => setDayBoundary(event.target.value as DayBoundary)}>
              <option value="midnight">子正换日（00:00）— 当前演示默认</option>
              <option value="zi-hour">子初换日（23:00）— 部分流派采用</option>
            </select>
          </label>
          <label className="wide">出生地 <small>本原型暂不使用</small><input name="place" defaultValue="深圳，中国"/></label>
          {error && <p className="error wide" role="alert">{error}</p>}
          <button className="primary wide">生成我的五行名片 <span>→</span></button>
        </form>
      </div>

      <div className="result">
        {chart ? <>
          <header><div><small>你的四柱</small><h3>{chart.pillars.join(" · ")}</h3></div><span>{chart.dayBoundary === "midnight" ? "子正换日（00:00）" : "子初换日（23:00）"}</span></header>
          <div className="pillars">{["年柱", "月柱", "日柱", "时柱"].map((name, index) => <div key={name}><small>{name}</small><b>{chart.pillars[index]}</b></div>)}</div>
          <div className="element-title"><span>五行表层分布</span><small>按八字八个字计数</small></div>
          <div className="bars">{(Object.entries(chart.elements) as [Element, number][]).map(([key, value]) => <div key={key}><span>{key}</span><i><em style={{ width: `${Math.max(8, value * 12.5)}%`, background: colors[key] }}/></i><b>{value}</b></div>)}</div>
          {chart.conventionSensitive && <aside className="boundary-note"><b>23:00–23:59 需要复核换日口径。</b><p>有的流派在子初换日，有的按民用午夜换日。上方标签记录了本次使用的口径；若要把这张盘作为最终结论，请对照两种结果。</p></aside>}
          <aside className="insight"><small>日主</small><b>{chart.dayMaster}</b><p>这是可复核的基础排盘结果。喜用神、强弱与格局存在流派差异，COUNTERPOINT 不会把它们包装成唯一答案。</p></aside>
          <p className="lunar">农历：{chart.lunar}</p>
        </> : <div className="empty"><b>八<br/>字</b><h3>你的五行名片会出现在这里</h3><p>我们会先展示四柱依据，再生成匹配结果。</p></div>}
      </div>
    </section>

    {chart && <section className="matches" id="match">
      <header><span className="eyebrow">03 / 合拍，不等于相像</span><h2>合拍，未必是<br/>相像。</h2><p>平衡是一种观察视角，不是一句结论；意图、价值观、距离与边界同样重要。</p></header>
      <div className="cards">{matches.map((person, index) => <article key={person.name}>
        <div className="person"><span>{person.name[0]}</span><div><h3>{person.name}</h3><p>{person.city} · {person.note}</p></div><small className="complement-label">可能带来平衡</small></div>
        <div className="why"><b>{index === 0 ? "为什么排在前面" : "你们可能合拍的地方"}</b><p>{person.reason}</p></div>
        <div className="tags">{(Object.entries(person.e) as [Element, number][]).map(([key, value]) => <span key={key} style={{ borderColor: colors[key] }}>{key} {value}</span>)}</div>
        {expandedMatch === person.name && <div className="score-evidence">
          <small>可见五行依据</small>
          <p className="score-cap">这里按可见五行贡献比较演示档案，不代表匹配百分比或关系预测。</p>
          <div className="evidence-rows">{person.evidence.elements.filter((row) => row.complementUnits || row.overlapUnits).map((row) => <p key={row.key}><b>{row.key}</b>{row.complementUnits > 0 && <> · 你的缺口 {row.need} × 对方数量 {row.candidateCount} = +{row.complementUnits} 个互补单位</>}{row.overlapUnits > 0 && <> · 合计数量 {row.profileCount + row.candidateCount} = −{row.overlapUnits} 个叠加单位</>}</p>)}</div>
        </div>}
        <button aria-expanded={expandedMatch === person.name} onClick={() => setExpandedMatch(expandedMatch === person.name ? null : person.name)}>{expandedMatch === person.name ? "收起匹配依据　↑" : "查看匹配依据　→"}</button>
      </article>)}</div>
      <AiExplanation chart={chart} match={{ name: matches[0].name, elements: matches[0].e, evidence: matches[0].evidence }} />
    </section>}

    <footer><span className="footer-brand"><CounterpointMark/> COUNTERPOINT</span><p>传统文化提供一种观察语言，真实关系仍由相处与选择共同建立。</p><span>Build Week · MVP 2026</span></footer>
  </main>;
}
