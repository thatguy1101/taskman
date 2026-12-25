export function getNextTaskId(tasks: { id: number }[]): number { return tasks.reduce((maximum, task) => Math.max(maximum, task.id), 0) + 1; }
