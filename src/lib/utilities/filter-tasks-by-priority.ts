export function filterTasksByPriority<T extends { priority: string }>(tasks: T[], priority: string): T[] { return priority === "All" ? [...tasks] : tasks.filter(task => task.priority === priority); }
