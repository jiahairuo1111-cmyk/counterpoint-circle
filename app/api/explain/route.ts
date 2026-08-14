import { buildEvidence, extractText, isExplainRequest, type ExplainRequest } from "../../../lib/explanation";

// Terra is ample for a brief, evidence-locked explanation while keeping the
// optional layer proportionate to an MVP interaction.
const MODEL = "gpt-5.6-terra";

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return Response.json({ error: "AI explanation is not configured yet." }, { status: 503 });

  let input: ExplainRequest;
  try {
    const body = await request.json() as unknown;
    if (!isExplainRequest(body)) return Response.json({ error: "Missing or invalid chart and match evidence." }, { status: 400 });
    input = body;
  } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }

  const english = input.language === "en";
  const instruction = english
    ? "You are the explanation layer for Counterpoint. Using only the structured evidence provided, write three concise sections in calm, natural English: Element Pattern, Why This Match, and A Conversation To Begin. State that this is a cultural lens, not a scientific prediction. Never recalculate the chart, add unstated Bazi claims, invent a compatibility percentage, or promise a relationship outcome."
    : "你是 COUNTERPOINT 的解释助手。只根据给定的结构化证据，用自然、克制的中文写三小段：盘面观察、匹配依据、一个轻松的聊天开场。明确这是文化视角而非科学预测。不得重新排盘、补充未提供的命理结论、编造匹配百分比或承诺关系结果。";

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: MODEL,
      // Birth-pattern evidence is sensitive. This request must not create a
      // stored Responses API object.
      store: false,
      reasoning: { effort: "low" },
      max_output_tokens: 450,
      input: [
        { role: "developer", content: [{ type: "input_text", text: instruction }] },
        { role: "user", content: [{ type: "input_text", text: buildEvidence(input) }] },
      ],
    }),
  });
  if (!response.ok) {
    console.error("OpenAI Responses API error", response.status);
    return Response.json({ error: "AI explanation is temporarily unavailable." }, { status: 502 });
  }
  const explanation = extractText(await response.json());
  if (!explanation) return Response.json({ error: "The model returned no explanation." }, { status: 502 });
  return Response.json({ explanation, model: MODEL, evidenceLocked: true, language: english ? "en" : "zh" });
}
