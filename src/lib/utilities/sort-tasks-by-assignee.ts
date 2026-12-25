export function sortTasksByAssignee<T extends { assignee: string }>(tasks: T[]): T[] { return [...tasks].sort((a, b) => a.assignee.localeCompare(b.assignee, undefined, { sensitivity: "base" })); }
