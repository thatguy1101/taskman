export type Task = {
  id: number;
  title: string;
  project: string;
  status: "Todo" | "In progress" | "Review" | "Done";
  priority: "Low" | "Medium" | "High";
  due: string;
  assignee: string;
};
export const seedTasks: Task[] = [
  {
    id: 1,
    title: "Rework onboarding flow",
    project: "Platform refresh",
    status: "In progress",
    priority: "High",
    due: "2026-12-27",
    assignee: "Alex Morgan",
  },
  {
    id: 2,
    title: "Audit API response times",
    project: "Infrastructure",
    status: "Todo",
    priority: "High",
    due: "2026-12-29",
    assignee: "Jamie Chen",
  },
  {
    id: 3,
    title: "Update component library",
    project: "Platform refresh",
    status: "Review",
    priority: "Medium",
    due: "2026-12-26",
    assignee: "Sam Rivera",
  },
  {
    id: 4,
    title: "Prepare Q1 capacity report",
    project: "Operations",
    status: "Todo",
    priority: "Medium",
    due: "2027-01-04",
    assignee: "Alex Morgan",
  },
  {
    id: 5,
    title: "Fix notification preferences",
    project: "Platform refresh",
    status: "Done",
    priority: "Low",
    due: "2026-12-22",
    assignee: "Taylor Reed",
  },
  {
    id: 6,
    title: "Document deployment process",
    project: "Infrastructure",
    status: "In progress",
    priority: "Low",
    due: "2026-12-30",
    assignee: "Jamie Chen",
  },
  {
    id: 7,
    title: "Review vendor access",
    project: "Operations",
    status: "Todo",
    priority: "High",
    due: "2026-12-25",
    assignee: "Sam Rivera",
  },
  {
    id: 8,
    title: "Build usage analytics",
    project: "Infrastructure",
    status: "Review",
    priority: "Medium",
    due: "2027-01-02",
    assignee: "Taylor Reed",
  },
];
export const projects = [
  { name: "Platform refresh", tasks: 3, progress: 68, color: "#a78bfa" },
  { name: "Infrastructure", tasks: 3, progress: 42, color: "#60a5fa" },
  { name: "Operations", tasks: 2, progress: 81, color: "#34d399" },
];
export const members = [
  { name: "Alex Morgan", role: "Administrator", tasks: 2, initials: "AM" },
  { name: "Jamie Chen", role: "Developer", tasks: 2, initials: "JC" },
  { name: "Sam Rivera", role: "Designer", tasks: 2, initials: "SR" },
  { name: "Taylor Reed", role: "Analyst", tasks: 2, initials: "TR" },
];
