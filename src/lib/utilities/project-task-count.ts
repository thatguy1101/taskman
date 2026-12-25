export function getProjectTaskCount<T extends { project: string }>(tasks: T[], project: string): number { return tasks.filter(task => task.project === project).length; }
