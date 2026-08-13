# Hairuo AI Lab — COUNTERPOINT

## Project card

**Name:** COUNTERPOINT  
**Status:** Functional prototype; ready for small, observed user tests  
**Live prototype:** https://he-xu-bazi-match.juliegold.chatgpt.site/  
**Built:** OpenAI Build Week 2026  
**One sentence:** An Eastern relationship-compatibility experience that asks, “Who brings me into balance?” rather than “Who should I date?”

## Why it belongs in Hairuo AI Lab

COUNTERPOINT is an experiment in translating a culturally specific system—Bazi and the Five Elements—into a modern relationship product without reducing people to a score or a prediction.

The design hypothesis is simple: people do not need to be similar. They may need to bring different things into balance.

The Bazi calculation is the method. Human connection is the story.

## What exists today

- A deployed bilingual editorial website with the COUNTERPOINT brand system.
- A birth date/time flow that produces Four Pillars and visible Five Elements evidence.
- Deterministic complementarity ordering; the interface deliberately does not show a fake compatibility percentage.
- An optional GPT explanation that can only explain the computed evidence, not alter it or make predictions.
- Five editorial people that make element complementarity tangible before the method is introduced.
- Automated checks for time boundaries, input validity, element totals, rendering, and the GPT evidence contract.

## What is proven vs. what is still a hypothesis

| Area | Current status |
| --- | --- |
| The concept is understandable as a relationship experience | Strong design hypothesis; needs five-second user testing |
| Four Pillars and visible element counts are reproducible | Tested for the prototype’s stated China Standard Time boundary |
| People prefer “balance” over a compatibility score | Product hypothesis; not yet tested with real participants |
| Users will share enough birth information | Product and trust hypothesis; needs consent/trust research |
| GPT adds meaningful clarity | Technical implementation exists; live production key and user evaluation still needed |
| The method is fully accurate for all locations and schools | Not claimed; birthplace timezone, historic DST and true solar time are not implemented |

## Current completeness: 65–70%

The first 30–35% was the idea, cultural framing and visual language. The next 30–35% is now a working, explainable prototype. The final 30–35% is not “more screens”; it is evidence:

1. Observe five to eight real people using it.
2. Learn where they understand, hesitate, doubt or become curious.
3. Change only the three most repeated issues.
4. Test again with a new group.

That is the bridge from a beautiful AI-built prototype to an actual product.

## Next experiment

**Experiment:** Give six people the link without explaining it first. Ask them to narrate what they think it is and then complete one result.

**Success signals**

- At least four of six can describe it as a relationship/complementarity product, not a fortune-telling calculator.
- At least four of six can explain one reason behind their recommended complement without prompting.
- At least three of six say they would send it to a friend or want to compare results with someone.
- No participant believes a result is a guaranteed relationship prediction.

**Decision rule:** Do not add features until this test is complete. Fix the most repeated comprehension or trust issue first.

## Evidence and working files

- [Product overview and setup](../README.md)
- [Calculation assumptions](accuracy-assumptions.md)
- [Field-test guide](field-test.md)
- [Submission narrative](submission.md)
- [Automated tests](../tests)

## Log

| Date | What changed / learned | Evidence | Next decision |
| --- | --- | --- | --- |
| 2026-07 | Built and deployed the first end-to-end prototype | Live site and codebase | Validate comprehension and trust with real users |
| 2026-07 | Replaced scoring language with visible evidence and “Not a score. A reason.” | UI and rendered-page tests | Learn whether people understand the relationship explanation |
| 2026-08 | Created Hairuo AI Lab project record and first research protocol | This document and field-test guide | Recruit six test participants |

