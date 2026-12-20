export const site = new URL(process.env.SITE_URL || (process.env.VERCEL_URL
  ? "https://" + process.env.VERCEL_URL : "http://localhost:3000"));
