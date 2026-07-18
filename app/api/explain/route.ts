const MODEL = "gpt-5.6";

type ExplainRequest = {
  chart: { pillars: string[]; dayMaster: string; elements: Record<string, number> };
  match: { name: string; score: number; elements: Record<string, number>; evidence?: { base: number; complementUnits: number; overlapUnits: number; rawScore: number } };
  language?: "en" | "zh";
};

export function buildEvidence(input: ExplainRequest) {
  return JSON.stringify({
    verified_chart: input.chart,
    deterministic_match: input.match,
    requested_language: input.language === "en" ? "English" : "Chinese",
    interpretation_policy: {
      allowed: ["summarize the supplied element distribution", "explain only the supplied deterministic match score and score evidence", "suggest a low-pressure conversation starter"],
      forbidden: ["recalculate or alter pillars", "invent hidden stems or favorable elements", "predict fate, health, wealth, marriage, or relationship outcomes", "claim scientific validity"],
    },
  });
}

function extractText(response: any) {
  for (const item of response.output ?? []) for (const content of item.content ?? []) {
    if (content.type === "output_text" && content.text) return content.text;
  }
  return "";
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return Response.json({ error: "AI explanation is not configured yet." }, { status: 503 });

  let input: ExplainRequest;
  try { input = await request.json(); }
  catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  if (!input?.chart?.pillars || input.chart.pillars.length !== 4 || !input?.match?.name) {
    return Response.json({ error: "Missing verified chart or match evidence." }, { status: 400 });
  }

  const english = input.language === "en";
  const instruction = english
    ? "You are the explanation layer for Counterpoint. Using only the structured evidence provided, write three concise sections in calm, natural English: Element Pattern, Why This Match, and A Conversation To Begin. State that this is a cultural lens, not a scientific prediction. Never recalculate the chart, add unstated Bazi claims, change the score, or promise a relationship outcome."
    : "你是 COUNTERPOINT 的解释助手。只根据给定的结构化证据，用自然、克制的中文写三小段：盘面观察、匹配依据、一个轻松的聊天开场。明确这是文化视角而非科学预测。不得重新排盘、补充未提供的命理结论、修改分数或承诺关系结果。";

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: MODEL,
      reasoning: { effort: "low" },
      max_output_tokens: 450,
      input: [
        { role: "developer", content: [{ type: "input_text", text: instruction }] },
        { role: "user", content: [{ type: "input_text", text: buildEvidence(input) }] },
      ],
    }),
  });
  if (!response.ok) {
    const detail = await response.text();
    console.error("OpenAI Responses API error", response.status, detail.slice(0, 300));
    return Response.json({ error: "AI explanation is temporarily unavailable." }, { status: 502 });
  }
  const explanation = extractText(await response.json());
  if (!explanation) return Response.json({ error: "The model returned no explanation." }, { status: 502 });
  return Response.json({ explanation, model: MODEL, evidenceLocked: true, language: english ? "en" : "zh" });
}
