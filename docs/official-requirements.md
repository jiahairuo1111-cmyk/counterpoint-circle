# Build Week official requirements audit — 2026-07-18

## Deadline

July 21, 2026 at 5:00 PM Pacific Time, which is July 22 at 8:00 AM in China Standard Time.

## Chosen track

**Apps for Your Life**

## Required submission artifacts

- Working project
- Project category
- Project description
- Public YouTube demo shorter than three minutes
- Voiceover explaining the product, Codex usage, and GPT-5.6 usage
- Code repository link
- README with setup instructions and sample/test guidance
- Evidence of where Codex accelerated the work and where key decisions were made
- `/feedback` Codex Session ID from the primary build task

## Current compliance status

| Requirement | Status | Evidence / next action |
| --- | --- | --- |
| Working project | Ready | Deployed COUNTERPOINT MVP |
| Track | Ready | Apps for Your Life |
| English description | Ready | `docs/submission.md` |
| Under-3-minute script | Ready | `docs/submission.md` |
| Code README | Ready | `README.md` |
| Deterministic Bazi tests | Ready | `tests/bazi-accuracy.test.mjs` |
| Codex evidence | Partly ready | Git history and this primary Codex task; still run `/feedback` before submission |
| GPT-5.6 code path | Implemented | `app/api/explain/route.ts` uses the Responses API and evidence-locked prompt |
| GPT-5.6 live execution | **Needs API key** | Add `OPENAI_API_KEY`, test a real response, then show it in the demo |
| Public repository | Not ready | Publish the repository or share a private repo with the judging addresses |
| Public YouTube demo | Not ready | Record after GPT-5.6 live verification |
| Devpost submission | Not ready | Complete before the deadline |

## Important interpretation

Using Codex to build the site satisfies the Codex portion, but the rules separately require meaningful GPT-5.6 usage. The model is intentionally restricted to explaining deterministic evidence. It does not calculate the Four Pillars or invent a compatibility percentage, preserving the product’s accuracy boundary.
