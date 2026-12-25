export type TaskPriorityValue = "Low" | "Medium" | "High"; export function isValidTaskPriority(value: string): value is TaskPriorityValue { return ["Low", "Medium", "High"].includes(value); }
