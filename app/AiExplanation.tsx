"use client";
import { useState } from "react";

type Props = {
  chart: { pillars: string[]; dayMaster: string; elements: Record<string, number> };
  match: { name: string; elements: Record<string, number>; evidence?: { base: number; complementUnits: number; overlapUnits: number; rawScore: number } };
};

type ExplanationResponse = { explanation?: string; error?: string };

export function AiExplanation({ chart, match }: Props) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function explain() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chart, match }),
      });
      const data = await response.json() as ExplanationResponse;
      if (!response.ok) throw new Error(data.error || "暂时无法生成解释");
      if (!data.explanation) throw new Error("暂时无法生成解释");
      setText(data.explanation);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "暂时无法生成解释");
    } finally { setLoading(false); }
  }

  return <div className="ai-explanation">
    <div><small>GPT‑5.6 · 证据锁定解释</small><p>模型只负责把确定性证据说清楚，不会重算四柱或编造匹配百分比。</p></div>
    {!text && <button onClick={explain} disabled={loading}>{loading ? "正在组织语言…" : "让 GPT‑5.6 解释这次匹配 →"}</button>}
    {error && <p className="ai-error">{error === "AI explanation is not configured yet." ? "AI 解释功能正在等待 API Key 配置；排盘与匹配结果不受影响。" : error}</p>}
    {text && <div className="ai-text"><span>AI 生成 · 请结合真实相处判断</span>{text.split("\n").filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}</div>}
  </div>;
}
