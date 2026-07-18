# OpenAI Build Week Submission Kit

## Project name

**He Xu (合序) — Explainable Bazi Social Matching**

## One-line description

He Xu turns a verifiable Chinese Bazi chart into an explainable social-discovery profile, helping people find potentially complementary friends without treating astrology as destiny.

## Short description

Most astrology products jump from birth data to opaque conclusions. He Xu first shows the exact Four Pillars and Five Elements derived from the user’s birth time, then explains how elemental complementarity contributes to each recommendation. The MVP combines a deterministic calendar engine with a transparent matching formula and clearly labels unresolved issues such as true solar time, timezone history, and school-specific interpretation.

## The problem

- Bazi calculators often disagree without explaining why.
- Social matching scores are usually black boxes.
- Birth time and location are sensitive data, yet many products expose or overuse them.

## What makes it different

1. **Verifiable before interpretive:** users see the chart before any recommendation.
2. **Explainable matching:** the product shows which elements contribute to a match.
3. **Honest uncertainty:** standard time, true solar time, day-boundary conventions, and interpretive schools are explicitly separated.
4. **Culture without determinism:** Bazi is a conversation lens, while values, intent, distance, and consent remain essential.

## How OpenAI fits the full product

Codex accelerated product design, implementation, testing, and deployment. In the next version, an OpenAI model will translate deterministic chart and match features into natural-language explanations constrained to structured evidence. The model will not calculate the chart or invent compatibility scores; those remain deterministic and testable.

## Technical architecture

- vinext / React user interface
- `lunar-javascript` deterministic Four Pillars engine
- transparent local Five Elements scoring for the MVP
- Cloudflare-compatible Sites deployment
- planned structured OpenAI explanation layer fed only verified calculation output

## Three-minute demo script

**0:00–0:25 — Problem**  
“Most Bazi apps give you a conclusion, but not a way to check whether the underlying chart is correct. At the same time, friendship apps rarely explain why two people are recommended.”

**0:25–0:50 — Product**  
“This is He Xu, a Bazi-inspired social discovery platform. It does not use astrology to define a person. It offers one additional language for understanding possible complementarity.”

**0:50–1:30 — Live chart**  
Enter a birth date and time. Point out the Four Pillars, day master, and Five Elements bars. Explain that the month pillar follows solar terms. Mention that the MVP currently uses China Standard Time and openly flags true-solar-time and timezone limitations.

**1:30–2:15 — Matching**  
Scroll to the three profiles. Show that the score changes from the user’s element distribution and that each card explains the contribution. Emphasize that values, friendship intent, distance, and consent will be first-class signals, not afterthoughts.

**2:15–2:45 — OpenAI**  
“The calculation is deterministic and testable. OpenAI is used to turn verified structured evidence into clear, culturally sensitive explanations—not to hallucinate a chart.” Mention that Codex helped build and test the MVP rapidly.

**2:45–3:00 — Vision**  
“He Xu makes an old cultural framework transparent enough for a modern social product: verifiable where it can be verified, honest where interpretations differ, and always secondary to human choice.”

## Suggested Devpost tagline

**A verifiable, explainable Bazi-based way to discover potentially complementary friends.**

## Submission checklist

- [ ] Public project URL accessible without owner-only login
- [ ] Public Git repository or permitted source link
- [ ] Demo video under the event time limit
- [ ] English description and screenshots
- [ ] OpenAI/Codex usage explained accurately
- [ ] Privacy and non-determinism disclaimer visible
- [ ] Test evidence for reference chart and solar-term boundary
