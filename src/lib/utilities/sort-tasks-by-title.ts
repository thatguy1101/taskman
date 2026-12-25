export function sortTasksByTitle<T extends { title: string }>(tasks: T[]): T[] { return [...tasks].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" })); }
