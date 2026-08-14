# COUNTERPOINT Circle — Galuxium submission brief

## Project name

**COUNTERPOINT Circle**

## One-line pitch

A consent-first, explainable two-person Bazi comparison that shows the visible Five Elements evidence behind a possible complement—not a compatibility score.

## Market friction

Relationship and astrology products generally present one opaque percentage or a generic reading. Users cannot see whether the underlying birth-chart calculation is consistent, what is being compared, or why a recommendation appeared. At the same time, birth data is sensitive and should never be quietly converted into a social ranking.

COUNTERPOINT Circle turns this into a private product interaction: two people can enter their own birth moments, inspect each individual Five Elements pattern, and view a combined pattern before reading a plain-language explanation. It positions Bazi as a cultural lens for reflection, not a prediction or a way to decide who someone should meet.

## Target user

Adults who are already curious about Bazi, astrology, personality systems, or intentional friendship and want a calm way to begin a more meaningful conversation with someone they know. The early product is designed for a voluntary two-person session, not anonymous dating-app discovery.

## Operational MVP

1. A person enters a birth date and time recorded in China Standard Time (UTC+8).
2. The application deterministically derives Four Pillars and a visible Five Elements profile.
3. They can enter a second person’s details with that person’s knowledge and consent.
4. The product shows **You / Them / Shared pattern** diagrams, then explains which visible elements are relatively quieter in each profile and more present in the other.
5. An optional DeepSeek interpretation layer can turn locked deterministic evidence into a low-pressure conversation starter. It cannot calculate a chart, invent a score, or predict relationship outcomes.

The live prototype deliberately does not store, share, or create a profile from either person’s input. That is a privacy boundary, not a claim that account-based matching already exists.

## Current system architecture

```text
Browser input (date + time)
       |
       v
Deterministic Four Pillars engine (lunar-javascript)
       |
       v
Visible Five Elements evidence + complement comparison
       |
       +--> private two-person browser session and shared-pattern view
       |
       +--> optional server-side AI evidence interpretation
```

- React / vinext frontend, deployed to a Cloudflare-compatible runtime
- `lunar-javascript` handles deterministic solar-term-aware Four Pillars calculation
- The complement comparison exposes element-by-element evidence rather than a UI percentage
- The optional AI route uses DeepSeek `deepseek-v4-flash`, accepts locked evidence only, and fails safely when no API key is configured
- Regression tests cover reference charts, solar-term and time boundaries, invalid input, evidence locking, rendering, and API failure behavior

## Accuracy, privacy and governance

- The current prototype supports birth data recorded in China Standard Time (UTC+8).
- Historical timezone conversion, daylight-saving rules, birthplace handling, and true-solar-time correction are not yet implemented.
- The two-person session is browser-local and disappears on refresh. No birth data is persisted in the current deployment.
- The product requires both people’s awareness before a comparison and explicitly avoids dating-app scores, deterministic relationship claims, or eligibility decisions.
- A production release must add account authentication, explicit consent records, encryption, deletion controls, rate limits, data-retention rules, and independent chart benchmarks before storing any personal data.

## Fiscal architecture

The proposed model is a consumer SaaS subscription, not yet live checkout:

- **Free:** personal Five Elements profile and one local two-person comparison.
- **Circle:** a paid private report with a shareable, consent-based session, guided conversation prompts, and user-controlled history.
- **Studio:** a future practitioner / facilitator workspace with client consent, deletion controls, and paid session bundles.

No payment processor, subscription provisioning, or recurring revenue is currently implemented. The project will not claim that it accepts payments until a founder-owned payment account, clear terms, refund policy, and secure webhook flow are in place.

## What remains before final Galuxium submission

- [ ] Public GitHub repository with reproducible setup, architecture and data-model documentation
- [ ] Founder decision on whether real checkout is in scope; never use a mock as evidence of live billing
- [ ] Consent-first accounts and durable, encrypted storage only after a D1 / database binding is provisioned
- [ ] Hosted `DEEPSEEK_API_KEY` and a live, recorded AI interpretation if it is mentioned in the video
- [ ] 2–5 minute product demo recording
- [ ] Screenshots and final Devpost project page

## Demo video outline (2:40–3:30)

1. **0:00–0:25 — Problem:** explain why a black-box percentage is not enough for a sensitive cultural compatibility product.
2. **0:25–1:05 — Your profile:** enter the first birth moment; show the deterministic Four Pillars and Five Elements evidence.
3. **1:05–1:55 — Two-person session:** enter the second person’s details; show You / Them / Shared pattern and the two directional explanations.
4. **1:55–2:30 — AI boundary:** show how the optional DeepSeek layer explains locked evidence without calculating a chart or predicting an outcome.
5. **2:30–3:10 — SaaS path:** explain consent, privacy boundary, and the roadmap toward accounts, shareable sessions, and paid reports.

## Live prototype

https://he-xu-bazi-match.juliegold.chatgpt.site
