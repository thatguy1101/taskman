export function getTaskPriorityRank(priority: "Low" | "Medium" | "High"): number { return ({ Low: 1, Medium: 2, High: 3 })[priority]; }
