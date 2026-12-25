export function getCompletionRate<T extends { status: string }>(tasks: T[]): number { return tasks.length ? Math.round(tasks.filter(task => task.status === "Done").length / tasks.length * 100) : 0; }
