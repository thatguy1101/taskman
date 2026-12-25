export function deduplicateTasksById<T extends { id: number }>(tasks: T[]): T[] { const seen = new Set<number>(); return tasks.filter(task => !seen.has(task.id) && Boolean(seen.add(task.id))); }
