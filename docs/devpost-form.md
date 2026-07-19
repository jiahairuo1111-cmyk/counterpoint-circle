# Devpost final form answers

Copy these fields into the submission form after replacing every bracketed placeholder.

## Project name

COUNTERPOINT

## Tagline

A verifiable, explainable Bazi-based way to discover potentially complementary friends.

## Track

Apps for Your Life

## Project URL

https://he-xu-bazi-match.juliegold.chatgpt.site

## Repository URL

`[PUBLIC_GITHUB_REPOSITORY_URL]`

## Demo video URL

`[PUBLIC_YOUTUBE_URL — UNDER 3 MINUTES]`

## Codex Session ID

`[RUN /feedback IN THE PRIMARY CODEX THREAD AND PASTE THE GENERATED SESSION ID]`

## Inspiration

Chinese Bazi is widely used as a language for thinking about personality and relationships, but many existing tools disagree on the underlying chart and rarely explain why. At the same time, social matching products often present an opaque score. We wanted to combine cultural curiosity with modern product transparency: verify the chart first, explain the match second, and keep human choice above any prediction.

## What it does

COUNTERPOINT converts a birth date and time into the Four Pillars and a visible Five Elements profile. It then compares that deterministic profile with demonstration friend profiles and ranks potentially complementary matches. Every recommendation shows the visible element evidence behind its placement, not a compatibility percentage. GPT-5.6 turns the deterministic chart and match evidence into a concise, culturally sensitive explanation and a low-pressure conversation starter; it cannot recalculate the chart, invent a compatibility percentage, or predict relationship outcomes.

## How we built it

The interface is a responsive vinext/React site deployed on a Cloudflare-compatible runtime. `lunar-javascript` provides deterministic calendar and Four Pillars calculation. A transparent local formula orders the MVP demonstration profiles by visible complement evidence. The GPT-5.6 Responses API receives only a locked structured evidence object. Automated tests cover a published reference chart, Earthly Branch time boundaries, the Li Chun solar-term transition, valid and invalid dates, element-count invariants, the GPT evidence contract, API failure handling, and finished server rendering.

## How we used Codex

Codex was the primary product and development partner from an empty repository to a deployed MVP. It helped reframe the idea from a fortune-telling score into a verifiable cultural social-discovery product, scaffolded and implemented the site, integrated the calendar engine, created the test suite, designed the interface and social card, audited the official Build Week requirements, and prepared the submission materials. Key product decisions—especially separating deterministic calculation from GPT-generated explanation—were made collaboratively in the primary Codex thread and are documented in the repository and commit history.

## Challenges we ran into

The central challenge was accuracy without false certainty. Bazi results can differ because products mix standard time, true solar time, solar-term boundaries, historical timezones, and school-specific day-boundary conventions. We limited the MVP to a clearly stated China Standard Time calculation, added reference and boundary tests, and exposed unresolved assumptions instead of hiding them. We also constrained GPT-5.6 so it can explain evidence but never manufacture it.

## Accomplishments that we're proud of

- A working, deployed experience built during Build Week
- A verifiable chart before any interpretation
- Solar-term and time-period regression tests
- Explainable element evidence instead of a black box or compatibility percentage
- Meaningful GPT-5.6 usage with an explicit evidence boundary
- A non-deterministic, privacy-aware product position

## What we learned

Traditional cultural systems can become more trustworthy digital products when calculation, interpretation, and uncertainty are treated as separate layers. We also learned that generative AI is most useful here when it explains structured evidence rather than replacing a deterministic engine.

## What's next

Next we will add geocoding, historical timezone and daylight-saving conversion, optional true-solar-time correction, configurable day-boundary conventions, and independent benchmark charts. Social matching will expand beyond Five Elements to friendship intent, values, distance, consent, and user-controlled privacy. We also plan to evaluate GPT explanations for evidence fidelity and cultural sensitivity.

## Built with

Codex, GPT-5.6, OpenAI Responses API, React, TypeScript, vinext, lunar-javascript, Cloudflare-compatible Sites

## Testing instructions for judges

1. Open the live project URL.
2. Keep the sample birth date and time, or enter another China Standard Time birth moment.
3. Select “生成我的五行名片”.
4. Review the Four Pillars, Five Elements bars, and three match cards.
5. Select “让 GPT-5.6 解释这次匹配”.
6. The generated text should describe only the visible chart and top match, include a conversation starter, and avoid deterministic claims.
