export function getTaskTitleWordCount(title: string): number { return title.trim().split(/\s+/).filter(Boolean).length; }
