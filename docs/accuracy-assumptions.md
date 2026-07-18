# Bazi calculation assumptions — Build Week MVP

## What the live MVP does

The MVP accepts a Gregorian birth date and time and calculates Four Pillars using `lunar-javascript 1.7.6`. Every calculation uses **China Standard Time (UTC+8)**. The library derives the year and month pillars from its exact solar-term calendar, rather than treating the first day of a lunar month as a boundary.

The user also selects the day-boundary convention used for the day pillar:

- **00:00 civil midnight** — the MVP default (`sect 2` in the library);
- **23:00 start of the Zi hour** — a convention used by some schools (`sect 1`).

When the supplied time is between 23:00 and 23:59, the result visibly asks the user to compare both conventions before treating the chart as final. The displayed Five Elements bars are a transparent count of the eight visible stem/branch characters; they are not a hidden-stem or favorable-element conclusion.

## What the live MVP does not do yet

- It does not use or store submitted birthplace coordinates in this demo.
- It does not infer an IANA timezone from a city or country.
- It does not apply historical timezone rules or daylight saving time.
- It does not apply true-solar-time correction.
- It does not calculate hidden stems, favorable elements, chart strength, patterns, combinations, clashes, or penalties.

## Why these boundaries are visible in the product

A wrong calculation that appears certain is worse than a limited calculation with a stated assumption. For the hackathon MVP, the form and result panel identify the current UTC+8 and day-boundary assumptions. Births near solar-term transitions, around 23:00, and outside China require a second review in a production version.

## Test evidence

`npm test` includes:

1. a published reference chart for 1986-05-29 00:00;
2. the two-hour Earthly Branch transition at 15:00;
3. a Li Chun solar-term year/month transition;
4. four valid stem-branch pillars across representative 1900–2099 dates;
5. a reproducible 23:30 comparison showing that the two disclosed day-boundary conventions produce different day pillars;
6. a source-contract test that the shared calculator maps the visible convention choice to the calendar library.

These tests validate the current deterministic base calculation. They are not evidence that the product has implemented geographic or school-specific corrections.