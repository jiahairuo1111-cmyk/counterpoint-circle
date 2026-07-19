export type ExplainRequest = {
  chart: { pillars: string[]; dayMaster: string; elements: Record<string, number> };
  match: {
    name: string;
    elements: Record<string, number>;
    evidence?: { base: number; complementUnits: number; overlapUnits: number; rawScore: number };
  };
  language?: "en" | "zh";
};

type ResponseContent = { type?: unknown; text?: unknown };
type ResponseItem = { content?: unknown };
type ResponsesPayload = { output?: unknown };

const hasFiniteElementValues = (value: unknown): value is Record<string, number> =>
  typeof value === "object" && value !== null &&
  Object.values(value).every((item) => typeof item === "number" && Number.isFinite(item));

export function isExplainRequest(value: unknown): value is ExplainRequest {
  if (typeof value !== "object" || value === null) return false;
  const input = value as Partial<ExplainRequest>;
  return Array.isArray(input.chart?.pillars) &&
    input.chart.pillars.length === 4 &&
    input.chart.pillars.every((pillar) => typeof pillar === "string" && pillar.length > 0) &&
    typeof input.chart.dayMaster === "string" &&
    hasFiniteElementValues(input.chart.elements) &&
    typeof input.match?.name === "string" && input.match.name.trim().length > 0 && input.match.name.length <= 80 &&
    hasFiniteElementValues(input.match.elements) &&
    (input.language === undefined || input.language === "en" || input.language === "zh");
}

export function buildEvidence(input: ExplainRequest) {
  return JSON.stringify({
    deterministic_chart: input.chart,
    deterministic_match_evidence: input.match,
    requested_language: input.language === "en" ? "English" : "Chinese",
    interpretation_policy: {
      allowed: ["summarize the supplied element distribution", "explain only the supplied deterministic match evidence", "suggest a low-pressure conversation starter"],
      forbidden: ["recalculate or alter pillars", "invent hidden stems or favorable elements", "predict fate, health, wealth, marriage, or relationship outcomes", "claim scientific validity"],
    },
  });
}

export function extractText(response: unknown) {
  const payload = response as ResponsesPayload;
  if (!Array.isArray(payload?.output)) return "";
  for (const item of payload.output as ResponseItem[]) {
    if (!Array.isArray(item?.content)) continue;
    for (const content of item.content as ResponseContent[]) {
      if (content?.type === "output_text" && typeof content.text === "string") return content.text;
    }
  }
  return "";
}
