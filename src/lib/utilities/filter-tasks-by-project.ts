export function filterTasksByProject<T extends { project: string }>(tasks: T[], project: string): T[] { return tasks.filter(task => task.project.toLowerCase() === project.trim().toLowerCase()); }
