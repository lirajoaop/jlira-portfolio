// Port of normalizeIpsative from psiencontra/api/service/scoring.go.
// scripts/check-ipsative.ts replays the Go test cases against it.

/** Flips a 1-5 Likert answer, as the Go code does for reverse-coded items. */
export function reverseLikert(rating: number): number {
  return 6 - rating;
}

/**
 * Scores each key by how far its mean rating sits from the grand mean of all ratings,
 * scaled linearly to [5, 95] and rounded. A flat profile scores 50 everywhere.
 */
export function normalizeIpsative(ratingsByKey: Record<string, number[]>): Record<string, number> {
  const means: Record<string, number> = {};
  let total = 0;
  let count = 0;
  for (const [key, ratings] of Object.entries(ratingsByKey)) {
    if (ratings.length === 0) continue;
    const sum = ratings.reduce((a, b) => a + b, 0);
    means[key] = sum / ratings.length;
    total += sum;
    count += ratings.length;
  }
  if (count === 0) return {};

  const grandMean = total / count;
  const deviations = Object.entries(means).map(([key, m]) => [key, m - grandMean] as const);
  const values = deviations.map(([, d]) => d);
  const min = Math.min(...values);
  const span = Math.max(...values) - min;

  const scores: Record<string, number> = {};
  for (const [key, d] of deviations) {
    scores[key] = span < 1e-9 ? 50 : Math.round(5 + (90 * (d - min)) / span);
  }
  return scores;
}
