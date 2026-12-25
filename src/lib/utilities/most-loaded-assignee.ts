export function getMostLoadedAssignee(counts: Record<string, number>): string | null { return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null; }
