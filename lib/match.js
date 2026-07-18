export const SCORE_BASE = 72;
export const COMPLEMENT_MULTIPLIER = 1.8;
export const OVERLAP_MULTIPLIER = 2;
export const MIN_SCORE = 62;
export const MAX_SCORE = 96;

/**
 * Keeps the recommendation score and its visible evidence in one place.
 * Element values are counts from the eight visible stem/branch characters.
 */
export function matchEvidence(profile, candidate) {
  const elements = Object.keys(profile).map((key) => {
    const profileCount = profile[key];
    const candidateCount = candidate[key];
    const need = Math.max(0, 3 - profileCount);
    const complementUnits = need * candidateCount;
    const overlapUnits = Math.max(0, profileCount + candidateCount - 8);

    return { key, profileCount, candidateCount, need, complementUnits, overlapUnits };
  });

  const complementUnits = elements.reduce((sum, element) => sum + element.complementUnits, 0);
  const overlapUnits = elements.reduce((sum, element) => sum + element.overlapUnits, 0);
  const rawScore = SCORE_BASE + complementUnits * COMPLEMENT_MULTIPLIER - overlapUnits * OVERLAP_MULTIPLIER;
  const score = Math.max(MIN_SCORE, Math.min(MAX_SCORE, Math.round(rawScore)));

  return { score, rawScore, base: SCORE_BASE, complementUnits, overlapUnits, elements };
}
