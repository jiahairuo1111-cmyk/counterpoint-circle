# COUNTERPOINT — DevNetwork submission brief

## Project name

COUNTERPOINT

## Elevator pitch

A verifiable Five Elements relationship experience that shows why two people may complement one another—not a compatibility percentage.

## Challenge selection

Submit to the **overall hackathon only**. Do not select a sponsor challenge unless that sponsor's API is meaningfully integrated before the deadline. The event instructions explicitly allow zero sponsor challenges.

## Whole story

### Inspiration

Most matching products ask how similar two people are and then return an opaque score. Many Bazi products also jump directly from birth data to a conclusion without making the underlying chart easy to inspect. COUNTERPOINT begins with a different question: what might another person bring that you naturally lack?

### What it does

COUNTERPOINT converts a birth date and time recorded in China Standard Time into deterministic Four Pillars and a visible Five Elements profile. It then orders demonstration profiles using transparent element-level complement evidence. Users can open the reason behind a recommendation and compare two consented birth moments in a private browser session. An optional DeepSeek layer turns the locked deterministic evidence into calm relationship language and a conversation starter. It cannot recalculate the chart, change the ordering, invent a percentage, or predict an outcome.

### How we built it

The product is a responsive React and TypeScript application built with vinext and Vite. `lunar-javascript` performs the solar-term-aware calendar calculation. Matching runs locally from visible Five Elements evidence. The optional AI route calls DeepSeek from the server and sends only the derived chart and match evidence, never the raw birth date or time. The application is deployed on a Cloudflare-compatible OpenAI Sites environment.

### Challenges

The hardest problem was accuracy without false certainty. Bazi tools can disagree because they mix timezone handling, true solar time, solar-term boundaries, and school-specific conventions. We restricted this MVP to China Standard Time, exposed the day-boundary convention, added reference and boundary tests, and made all remaining limitations visible. A second challenge was using generative AI without letting it manufacture the underlying evidence, so the model is deliberately constrained to explanation only.

### Accomplishments

- A public end-to-end product with personal and two-person flows
- Deterministic Four Pillars and visible Five Elements output
- Explainable complement evidence instead of a black-box score
- Evidence-locked AI interpretation with safe fallback
- Browser-local comparison with no persistent birth-data storage
- Automated reference, boundary, API-contract, and rendering tests

### What we learned

Traditional cultural systems become more trustworthy digital products when calculation, interpretation, and uncertainty are separate layers. Generative AI is most useful here as an explanation interface over structured evidence—not as a replacement for a deterministic engine.

### What's next

Next steps include birthplace geocoding, historical timezone and daylight-saving conversion, optional true-solar-time correction, independent chart benchmarks, consent-first accounts, encrypted storage, deletion controls, and matching signals based on friendship intent, values, distance, and boundaries.

## Built with

React, TypeScript, vinext, Vite, lunar-javascript, DeepSeek API, Cloudflare-compatible OpenAI Sites, Codex

## Public links

- Live product: https://he-xu-bazi-match.juliegold.chatgpt.site
- GitHub: https://github.com/jiahairuo1111-cmyk/counterpoint-circle
- Demo video file: `outputs/COUNTERPOINT-Hackathon-Demo-1.5x-Final.mp4`

## Suggested testing instructions

1. Open the live product.
2. Select **Find your complement**.
3. Keep the sample birth date and time or enter another moment recorded in UTC+8.
4. Generate the profile and inspect the Four Pillars and Five Elements bars.
5. Open **See the evidence** on a recommendation.
6. Try the private two-person comparison with the provided synthetic demo values.
7. If the hosted AI key is available, select **Let AI explain this match** and verify that the response stays within the visible evidence.
