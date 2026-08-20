# COUNTERPOINT

> Know your nature. Meet your complement.

COUNTERPOINT is an explainable, consent-aware relationship experience inspired by Chinese Bazi and the Five Elements. It turns a birth moment into a visible elemental pattern, then shows why another pattern may complement it—without reducing people to a compatibility percentage or presenting cultural interpretation as scientific fact.

![COUNTERPOINT — Different by nature. Balanced together.](public/og.png)

**Live product:** https://he-xu-bazi-match.juliegold.chatgpt.site

**Repository:** https://github.com/jiahairuo1111-cmyk/counterpoint-circle

## Product flow

1. Enter a birth date and time recorded in China Standard Time (UTC+8).
2. Generate deterministic Four Pillars and a visible Five Elements profile.
3. Review potential complements and open the element-level evidence behind the ordering.
4. Compare a second, consented demonstration birth moment in a browser-local session.
5. Optionally ask DeepSeek to translate locked deterministic evidence into plain relationship language.

The AI layer does not calculate the chart, change the recommendation, invent a percentage, or predict an outcome.

## Why it is different

- **Verifiable before interpretive:** the Four Pillars and element counts appear before any relationship language.
- **Not a score. A reason:** the interface exposes which visible elements contribute to a potential complement.
- **Two-person visibility:** Person A, Person B, and their shared pattern are shown side by side.
- **Honest accuracy boundary:** the current UTC+8 limitation and calculation conventions are visible in the product.
- **Privacy by default:** the prototype has no account system or persistent birth-data database; the two-person comparison stays in the current browser session.

## Architecture

```text
Birth date + time
       |
       v
lunar-javascript (deterministic Four Pillars)
       |
       v
Visible Five Elements counts
       |
       +--> deterministic complement evidence and ordering
       |             |
       |             +--> personal and two-person UI (React state)
       |
       +--> evidence-only payload --> server route --> DeepSeek explanation
```

### Stack

- React 19, TypeScript, vinext, and Vite
- `lunar-javascript` 1.7.6 for solar-term-aware Four Pillars calculation
- Cloudflare-compatible OpenAI Sites deployment
- DeepSeek Chat Completions API for optional evidence-locked interpretation
- Node test runner for calculation, boundary, API-contract, and rendered-page regression coverage

### State and data model

The current MVP intentionally has no persistent database schema. Birth inputs, generated profiles, and two-person comparison state live in React memory and disappear on refresh. The optional AI request sends only the derived chart and deterministic match evidence; it does not send the raw birth date or time.

A production version would require encrypted user-controlled storage, explicit consent records, deletion controls, retention policies, access logging, and rate limits before persisting birth data.

## Accuracy contract

The prototype uses standard-time Four Pillars from `lunar-javascript` and exposes a 00:00 / 23:00 day-boundary convention. It currently supports birth data recorded in China Standard Time (UTC+8).

Not yet implemented:

- birthplace geocoding;
- historical timezone and daylight-saving conversion;
- true-solar-time correction;
- configurable school-specific models for strength, favorable elements, hidden stems, and branch interactions.

See [accuracy assumptions](docs/accuracy-assumptions.md) for the current calculation and testing boundary.

## AI evidence boundary

The server route in [`app/api/explain/route.ts`](app/api/explain/route.ts) calls DeepSeek with a structured evidence object. Its instruction permits summarizing visible element distribution, explaining supplied match evidence, and suggesting a low-pressure conversation starter. It forbids recalculating pillars, adding unstated Bazi claims, claiming scientific validity, inventing a score, or predicting fate and relationship outcomes.

The deterministic product flow remains usable when no API key is configured.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
copy .env.example .env.local
npm run dev
```

Add your own `DEEPSEEK_API_KEY` to `.env.local` only if you want to test the optional interpretation. Never commit the real key.

Open `http://localhost:5173` and use the sample values or another birth moment recorded in UTC+8.

## Test

```bash
npm test
```

The suite builds the production worker and checks:

- a published reference Four Pillars chart;
- Earthly Branch two-hour transitions;
- the Li Chun solar-term boundary;
- 00:00 / 23:00 day-boundary behavior;
- representative dates from 1900–2099 and input invariants;
- deterministic matching evidence;
- the DeepSeek evidence contract and safe API failure states;
- final server-rendered content.

## Monetization path

- **Free:** personal elemental profile and one browser-local comparison.
- **Circle:** private, consent-based shareable sessions and guided reports.
- **Studio:** a future facilitator workspace with client consent and deletion controls.

Payments, subscriptions, accounts, and stored profiles are not part of the current prototype and are not represented as live features.

## Responsible use

COUNTERPOINT treats Bazi as a cultural language for reflection, not a factual predictor of relationship quality. Values, intent, distance, boundaries, and consent remain essential. It must never be used for eligibility decisions, discrimination, or covert profiling.

## Project documentation

- [Galuxium submission brief](docs/galuxium-submission.md)
- [DevNetwork submission brief](docs/devnetwork-submission.md)
- [Field-test guide](docs/field-test.md)
- [Hairuo AI Lab record](docs/hairuo-ai-lab.md)

## License

[MIT](LICENSE)
