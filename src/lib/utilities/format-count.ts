export function formatCount(value: number, locale = "en-AU"): string { return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0); }
