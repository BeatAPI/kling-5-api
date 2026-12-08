/**
 * Zero-key BeatAPI cost estimator for Kling 5 (live baseline: kling-v4).
 */
export const PRICING = [
  {
    "tier": "720p (kling-v4)",
    "rate": 0.15,
    "note": "$1.20 per 8s clip (native audio included)"
  },
  {
    "tier": "1080p (kling-v4)",
    "rate": 0.23,
    "note": "$1.84 per 8s clip (native audio included)"
  },
  {
    "tier": "720p (kling-v4-flash)",
    "rate": 0.0799,
    "note": "$0.6392 per 8s clip (fast tier)"
  }
];

export function estimateCost(tierIndex = 0, units = 8) {
  const row = PRICING[tierIndex] ?? PRICING[0];
  return {
    tier: row.tier,
    unit: "second",
    units,
    rateUsd: row.rate,
    totalUsd: Number((row.rate * units).toFixed(4)),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const units = Number(process.argv[2] || 8);
  console.table(PRICING.map((_, i) => estimateCost(i, units)));
}
