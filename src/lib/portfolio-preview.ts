// The draft is intentionally unavailable in any Vercel deployment, not just production.
export function isPortfolioPreviewAllowed(vercel = process.env.VERCEL, environment = process.env.VERCEL_ENV) {
  return !vercel && !environment;
}
