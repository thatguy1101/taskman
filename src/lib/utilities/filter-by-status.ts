export function filterTasksByStatus<T extends { status: string }>(tasks: T[], status: string): T[] { return status === "All" ? [...tasks] : tasks.filter(task => task.status === status); }
