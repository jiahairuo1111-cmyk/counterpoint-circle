# Bazi calculation assumptions — Build Week MVP

## What the live MVP does

The MVP accepts a Gregorian birth date and time and calculates Four Pillars using `lunar-javascript 1.7.6`. The application uses **China Standard Time (UTC+8)** for every live calculation. The displayed Five Elements bars are a transparent count of the eight visible stem/branch characters.

## What the live MVP does not do yet

- It does not use the submitted birthplace coordinates in the calculation.
- It does not infer an IANA timezone from a city or country.
- It does not apply historical timezone rules or daylight saving time.
- It does not apply true-solar-time correction.
- It does not choose between different schools’ 23:00 day-boundary conventions.
- It does not calculate hidden stems, favorable elements, chart strength, patterns, combinations, clashes, or penalties.

## Why this boundary is visible in the product

A wrong calculation that appears certain is worse than a limited calculation with a stated assumption. For the hackathon MVP, the input form and result panel explicitly state that the current output is a deterministic UTC+8 base chart. Births near solar-term transitions, around 23:00, and outside China require a second review in a production version.

## Test evidence

`tests/bazi-accuracy.test.mjs` verifies:

1. the published reference chart for 1986-05-29 00:00;
2. the two-hour Earthly Branch transition at 15:00;
3. a Li Chun solar-term year/month transition;
4. four valid stem-branch pillars across representative 1900–2099 dates.

These tests validate the current deterministic base calculation. They are not evidence that the product has implemented geographic or school-specific corrections.
