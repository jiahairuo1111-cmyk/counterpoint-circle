"use client";
import { useState } from "react";

type Props = {
  chart: { pillars: string[]; dayMaster: string; elements: Record<string, number> };
  match: { name: string; elements: Record<string, number>; evidence?: { base: number; complementUnits: number; overlapUnits: number; rawScore: number } };
};

type ExplanationResponse = { explanation?: string; error?: string };

export function AiExplanationEn({ chart, match }: Props) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function explain() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chart, match, language: "en" }),
      });
      const data = await response.json() as ExplanationResponse;
      if (!response.ok) throw new Error(data.error || "The explanation is temporarily unavailable.");
      if (!data.explanation) throw new Error("The explanation is temporarily unavailable.");
      setText(data.explanation);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The explanation is temporarily unavailable.");
    } finally { setLoading(false); }
  }

  return <div className="ai-explanation">
    <div><small>GPT‑5.6 · EVIDENCE-LOCKED EXPLANATION</small><p>The model puts the deterministic evidence into words. It cannot recalculate your chart or invent a compatibility percentage.</p></div>
    {!text && <button onClick={explain} disabled={loading}>{loading ? "Finding the words…" : "Let GPT‑5.6 explain this match →"}</button>}
    {error && <p className="ai-error">{error === "AI explanation is not configured yet." ? "The explanation layer is awaiting its API key. Your chart and match remain fully functional." : error}</p>}
    {text && <div className="ai-text"><span>AI-GENERATED · REAL CONNECTION STILL DEPENDS ON YOU</span>{text.split("\n").filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}</div>}
  </div>;
}
