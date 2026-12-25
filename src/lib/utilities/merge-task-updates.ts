export function mergeTaskUpdates<T extends object>(task: T, updates: Partial<T>): T { return { ...task, ...updates }; }
