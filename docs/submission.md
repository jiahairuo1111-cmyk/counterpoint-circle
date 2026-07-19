# OpenAI Build Week Submission Kit

## Project name

**COUNTERPOINT — Explainable Bazi Social Matching**

## Brand philosophy

**Know your nature. Meet your complement.**

COUNTERPOINT is not a fortune-telling website or another dating app. It is a relationship compatibility platform: two people do not need to be similar; they may bring each other into balance. The visual language is quiet, minimal, organic, spacious, and quietly magical—more like a thoughtful contemporary product than a spiritual marketplace.
## One-line description

COUNTERPOINT turns a verifiable Chinese Bazi chart into an explainable social-discovery profile, helping people find potentially complementary friends without treating astrology as destiny.

## Short description

Most astrology products jump from birth data to opaque conclusions. COUNTERPOINT first shows the exact Four Pillars and Five Elements derived from the user’s birth time, then explains how elemental complementarity contributes to each recommendation. The MVP uses exact solar terms, exposes the 00:00 / 23:00 day-boundary convention, and clearly labels limits such as true solar time and timezone history.

## The problem

- Bazi calculators often disagree without explaining why.
- Social matching scores are usually black boxes.
- Birth time and location are sensitive data, yet many products expose or overuse them. The demo avoids account creation and does not store birthplace data; GPT explanations are clearly labeled as an API-powered optional step.

## What makes it different

1. **Verifiable before interpretive:** users see the chart before any recommendation.
2. **A visible accuracy contract:** exact solar terms, the selected day-boundary convention, and unimplemented geographic corrections are clearly separated.
3. **Inspectable matching:** each recommendation can expand its visible complement and overlap contributions, element by element, without presenting an arbitrary compatibility percentage.
4. **Culture without determinism:** Bazi is a conversation lens, while values, intent, distance, and consent remain essential.

## How OpenAI fits the product

Codex accelerated product framing, implementation, tests, deployment, and the submission materials. The live `gpt-5.6` Responses API route receives a locked structured object containing only the deterministic chart and match evidence. It translates that evidence into a concise, culturally sensitive explanation and a low-pressure conversation starter. It may not recalculate pillars, invent a compatibility percentage, claim scientific validity, or predict a relationship outcome.

## Technical architecture

- vinext / React user interface
- `lunar-javascript` deterministic Four Pillars engine
- transparent local Five Elements complementarity evidence and ordering
- explicit 00:00 / 23:00 day-boundary choice
- GPT-5.6 Responses API explanation layer, locked to verified output
- Cloudflare-compatible Sites deployment

## Three-minute demo script

**0:00–0:25 — Problem**
“Most Bazi apps give you a conclusion, but not a way to check whether the underlying chart is correct. At the same time, friendship apps rarely explain why two people are recommended.”

**0:25–0:50 — Product**
“This is COUNTERPOINT, a Bazi-inspired social discovery platform. It does not use astrology to define a person. It offers one additional language for understanding possible complementarity.”

**0:50–1:35 — Live chart and accuracy contract**
Enter a birth date and time. Point out the Four Pillars, day master, and Five Elements bars. Explain that the month pillar follows solar terms. Show the 00:00 / 23:00 day-boundary selector. If using a 23:xx time, switch the selector and explain that the product makes this school difference visible. Mention the MVP’s stated UTC+8, timezone, and true-solar-time limits.

**1:35–2:10 — Matching**
Scroll to the three profiles. Show that the ordering follows the user’s visible element distribution and that each card identifies why it appears where it does. Emphasize that values, friendship intent, distance, and consent are first-class signals, not afterthoughts.

**2:10–2:40 — GPT-5.6 and Codex**
“GPT-5.6 turns deterministic chart and match evidence into a clear explanation. It is deliberately prevented from calculating a chart, inventing a compatibility percentage, or predicting an outcome. Codex helped me build, test, and deploy the product during Build Week.” Show the live explanation button.

**2:40–3:00 — Vision**
“COUNTERPOINT makes an old cultural framework transparent enough for a modern social product: verifiable where it can be verified, honest where interpretations differ, and always secondary to human choice.”

## Suggested Devpost tagline

**A verifiable, explainable Bazi-based way to discover potentially complementary friends.**

## Submission checklist

- [ ] Public project URL accessible without owner-only login
- [ ] Public Git repository or permitted source link
- [ ] Public YouTube demo video under three minutes
- [ ] English description and screenshots
- [ ] GPT-5.6 and Codex usage demonstrated accurately
- [ ] `/feedback` Session ID included
- [ ] Privacy and non-determinism disclaimer visible
- [x] Test evidence for reference chart, solar-term boundary, and day-boundary convention
