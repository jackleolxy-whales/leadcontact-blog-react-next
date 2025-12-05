export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

export const locales = ["en", "zh-CN"] as const;
export type Locale = typeof locales[number];
