export function isTaskDueToday(due: string, now = new Date()): boolean { const date = new Date(due); return Number.isFinite(date.getTime()) && date.toDateString() === now.toDateString(); }
