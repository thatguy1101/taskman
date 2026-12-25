export function getOpenTaskCount<T extends { status: string }>(tasks: T[]): number { return tasks.filter(task => task.status !== "Done").length; }
