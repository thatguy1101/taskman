export function sortTasksByDueDate<T extends { due: string }>(tasks: T[]): T[] { return [...tasks].sort((a, b) => Date.parse(a.due) - Date.parse(b.due)); }
