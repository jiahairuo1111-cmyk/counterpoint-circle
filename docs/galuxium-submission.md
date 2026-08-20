# COUNTERPOINT — Galuxium Nexus V2 submission brief

## Project name

COUNTERPOINT

## One-line pitch

A consent-aware relationship product that makes Five Elements complementarity visible and explainable—not a compatibility score.

## Market friction

Matching and astrology products often present one opaque percentage or a generic reading. Users cannot see what was calculated, what is being compared, or why a recommendation appeared. Birth data is also sensitive and should not be quietly converted into a social ranking.

COUNTERPOINT turns that friction into a transparent product interaction. A person can inspect an individual Five Elements pattern, open the evidence behind a potential complement, and compare two consented demonstration birth moments side by side. Bazi is presented as a cultural lens for reflection, not a prediction or a decision about who someone should meet.

## Target users

Adults curious about Bazi, astrology, personality systems, intentional friendship, or deeper relationship conversations—and who want an experience more thoughtful than a dating-app score.

## Operational MVP

1. Enter a birth date and time recorded in China Standard Time (UTC+8).
2. Generate deterministic Four Pillars and a visible Five Elements profile.
3. Review demonstration complements ordered by visible element evidence.
4. Open the reason behind the recommendation.
5. Enter a second synthetic or consented birth moment and view **You / Them / Shared pattern**.
6. Optionally ask DeepSeek to turn the locked evidence into a plain-language explanation and conversation starter.

The live prototype does not create dating profiles, persist birth data, or claim a compatibility percentage.

## Architecture

```text
Browser input (date + time)
       |
       v
lunar-javascript deterministic Four Pillars engine
       |
       v
Visible Five Elements profile
       |
       +--> local complement evidence and ordering
       |             |
       |             +--> React personal and two-person state
       |
       +--> derived evidence only --> server API --> DeepSeek interpretation
```

- React / TypeScript / vinext frontend
- Cloudflare-compatible OpenAI Sites deployment
- Deterministic solar-term-aware chart calculation
- Element-by-element explanation rather than a UI percentage
- Evidence-locked DeepSeek route that fails safely when unavailable
- Automated calculation, boundary, evidence-contract, and rendering tests

### State and database schema

The current MVP deliberately has no persistent database. Personal and comparison state stays in React memory and disappears on refresh. This avoids claiming production data handling before consent, encryption, deletion, and retention controls exist.

## Privacy and governance

- Current accuracy is limited to birth data recorded in China Standard Time (UTC+8).
- Historical timezone conversion, daylight-saving rules, birthplace handling, and true-solar-time correction are not implemented.
- Raw birth date and time are not sent to the AI route; only derived chart and matching evidence are sent.
- The product avoids scores, deterministic relationship claims, eligibility decisions, and covert profiling.
- Production storage would require explicit consent, encryption, deletion controls, retention policies, access logging, and rate limits.

## Fiscal architecture

COUNTERPOINT is designed for a consumer SaaS path:

- **Free:** personal Five Elements profile and one browser-local comparison.
- **Circle:** private shareable sessions, guided conversation prompts, and user-controlled history.
- **Studio:** a facilitator workspace with client consent, deletion controls, and paid session bundles.

Payments, subscriptions, accounts, and recurring revenue are not implemented in the current prototype. They will not be described as live until a founder-owned payment account, secure webhook flow, terms, and refund policy are in place.

## Public links

- Live product: https://he-xu-bazi-match.juliegold.chatgpt.site
- GitHub: https://github.com/jiahairuo1111-cmyk/counterpoint-circle
- Required 2–5 minute demo file: `outputs/COUNTERPOINT-Galuxium-Demo-Final.mp4`

## Devpost story

### Inspiration

Most matching systems ask who is similar to you. COUNTERPOINT asks what another person might bring that you naturally lack. The idea is to translate an ancient relationship framework into a modern, transparent experience without turning culture into a verdict.

### What it does

COUNTERPOINT generates a visible Five Elements pattern from a UTC+8 birth moment, explains why demonstration profiles may offer a counterpoint, and lets two people compare their patterns in a private browser session. Instead of a compatibility score, the product shows Person A, Person B, and the shared pattern. An optional AI layer translates only the supplied evidence into calm, non-deterministic language.

### How we built it

We separated the system into three layers: deterministic chart calculation, inspectable complement evidence, and optional AI interpretation. React manages the private in-browser interaction, `lunar-javascript` calculates the Four Pillars, and DeepSeek explains a locked structured evidence object from a server route. Automated tests protect calculation boundaries and prevent the model layer from replacing evidence.

### Challenges

The central challenge was building cultural intelligence without false certainty. Timezone, solar-term, and school conventions can change a Bazi chart, while generative models can make unsupported claims sound authoritative. The prototype makes its UTC+8 boundary visible and restricts AI to summarizing deterministic evidence.

### Accomplishments

- Public end-to-end MVP
- Distinctive editorial relationship experience
- Visible personal, complementary, and shared elemental profiles
- Explainable recommendation evidence with no compatibility percentage
- Privacy-aware browser-local state
- Reproducible setup and automated regression tests

### What we learned

A cultural system can support reflection without pretending to be a scientific predictor. The product becomes more credible when calculation, interpretation, uncertainty, and consent are visible parts of the experience.

### What's next

Global timezone handling, independent chart benchmarks, user research, consent-first accounts, encrypted shareable sessions, deletion controls, and founder-owned subscription infrastructure.

## Built with

React, TypeScript, vinext, Vite, lunar-javascript, DeepSeek API, Cloudflare-compatible OpenAI Sites, Codex
