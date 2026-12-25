export function normalizeAssigneeName(name: string): string { return name.trim().replace(/\s+/g, " ").replace(/\b\p{L}/gu, letter => letter.toUpperCase()); }
