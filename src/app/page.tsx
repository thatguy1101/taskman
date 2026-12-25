"use client";
import { useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  CheckSquare,
  ChevronDown,
  CircleHelp,
  FolderKanban,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  Users,
  Boxes,
  MoreHorizontal,
  Clock3,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { seedTasks, projects, members, Task } from "@/lib/data";
const nav = [
  ["Overview", LayoutDashboard],
  ["My tasks", CheckSquare],
  ["Projects", FolderKanban],
  ["Resources", Boxes],
  ["Team", Users],
  ["Analytics", BarChart3],
  ["Activity", Activity],
  ["Settings", Settings],
] as const;
const chartData = [
  { day: "Mon", done: 12, created: 8 },
  { day: "Tue", done: 18, created: 13 },
  { day: "Wed", done: 15, created: 10 },
  { day: "Thu", done: 24, created: 16 },
  { day: "Fri", done: 21, created: 12 },
  { day: "Sat", done: 28, created: 18 },
  { day: "Sun", done: 25, created: 15 },
];
export default function Home() {
  const [page, setPage] = useState("Overview");
  const [tasks, setTasks] = useState<Task[]>(seedTasks);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [toast, setToast] = useState("");
  const filtered = useMemo(
    () =>
      tasks.filter(
        (t) =>
          (t.title.toLowerCase().includes(query.toLowerCase()) ||
            t.project.toLowerCase().includes(query.toLowerCase())) &&
          (filter === "All" || t.status === filter),
      ),
    [tasks, query, filter],
  );
  const changeStatus = (id: number, status: Task["status"]) =>
    setTasks((old) => old.map((t) => (t.id === id ? { ...t, status } : t)));
  const addTask = () => {
    if (!newTitle.trim()) return;
    setTasks((old) => [
      {
        id: Math.max(...old.map((t) => t.id)) + 1,
        title: newTitle,
        project: "Operations",
        status: "Todo",
        priority: "Medium",
        due: "2027-01-05",
        assignee: "Alex Morgan",
      },
      ...old,
    ]);
    setNewTitle("");
    setShowAdd(false);
    setToast("Task created successfully");
    setTimeout(() => setToast(""), 2400);
  };
  const count = (s: string) => tasks.filter((t) => t.status === s).length;
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          task<span>man.</span>
        </div>
        <div>
          <div className="side-label">WORKSPACE</div>
          <div className="nav">
            {nav.map(([label, Icon]) => (
              <button
                key={label}
                className={page === label ? "active" : ""}
                onClick={() => setPage(label)}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "auto" }} className="panel">
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div className="avatar">AM</div>
            <div>
              <div style={{ fontSize: 12 }}>Alex Morgan</div>
              <div className="muted" style={{ fontSize: 10 }}>
                Workspace admin
              </div>
            </div>
            <ChevronDown size={14} style={{ marginLeft: "auto" }} />
          </div>
        </div>
      </aside>
      <main className="main">
        <div className="topbar">
          <div>
            <div className="eyebrow">WORKSPACE / {page.toUpperCase()}</div>
            <div className="h1">{page}</div>
            <div className="muted" style={{ fontSize: 12 }}>
              Welcome back. Here's what's happening across your workspace.
            </div>
          </div>
          <div className="toolbar">
            <button
              className="btn"
              onClick={() => setToast("You are all caught up")}
            >
              <Bell size={14} />
            </button>
            <button className="btn primary" onClick={() => setShowAdd(true)}>
              <Plus size={14} /> New task
            </button>
          </div>
        </div>
        {page === "Overview" && (
          <>
            <div className="stats">
              {[
                {
                  label: "Total tasks",
                  value: tasks.length,
                  foot: "+12.8% from last month",
                  icon: CheckSquare,
                },
                {
                  label: "In progress",
                  value: count("In progress"),
                  foot: "Across 3 projects",
                  icon: Clock3,
                },
                {
                  label: "Completed",
                  value: count("Done"),
                  foot: "+8.2% this week",
                  icon: Activity,
                },
                {
                  label: "Team members",
                  value: members.length,
                  foot: "All members active",
                  icon: Users,
                },
              ].map((s, i) => (
                <div className="panel" key={s.label}>
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span className="stat-label">{s.label}</span>
                    <s.icon size={16} color="#a78bfa" />
                  </div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-foot">{s.foot}</div>
                </div>
              ))}
            </div>
            <div className="content-grid">
              <section className="panel">
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    <div className="section-title">Task activity</div>
                    <div className="muted" style={{ fontSize: 11 }}>
                      Tasks completed vs created
                    </div>
                  </div>
                  <button className="btn">
                    This week <ChevronDown size={12} />
                  </button>
                </div>
                <div className="chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="done" x1="0" y1="0" x2="0" y2="1">
                          <stop
                            offset="0%"
                            stopColor="#8b5cf6"
                            stopOpacity={0.35}
                          />
                          <stop
                            offset="100%"
                            stopColor="#8b5cf6"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#282833" vertical={false} />
                      <XAxis
                        dataKey="day"
                        stroke="#777"
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis stroke="#777" tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          background: "#171720",
                          border: "1px solid #333",
                          borderRadius: 8,
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="done"
                        stroke="#a78bfa"
                        fill="url(#done)"
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="created"
                        stroke="#60a5fa"
                        fill="transparent"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>
              <section className="panel">
                <div className="section-title">Project progress</div>
                {projects.map((p) => (
                  <div key={p.name} style={{ marginBottom: 22 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 12,
                        marginBottom: 9,
                      }}
                    >
                      <span>{p.name}</span>
                      <span className="muted">{p.progress}%</span>
                    </div>
                    <div
                      style={{
                        height: 6,
                        background: "#292936",
                        borderRadius: 9,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: p.progress + "%",
                          background: p.color,
                          borderRadius: 9,
                        }}
                      />
                    </div>
                    <div
                      className="muted"
                      style={{ fontSize: 10, marginTop: 6 }}
                    >
                      {p.tasks} active tasks
                    </div>
                  </div>
                ))}
              </section>
            </div>
            <section className="panel" style={{ marginTop: 16 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <div className="section-title" style={{ margin: 0 }}>
                  Recent tasks
                </div>
                <button className="btn" onClick={() => setPage("My tasks")}>
                  View all <ArrowUpRight size={13} />
                </button>
              </div>
              <TaskTable
                tasks={tasks.slice(0, 5)}
                changeStatus={changeStatus}
              />
            </section>
          </>
        )}
        {page === "My tasks" && (
          <section className="panel">
            <div className="toolbar" style={{ marginBottom: 17 }}>
              <div style={{ position: "relative", flex: 1 }}>
                <Search
                  size={14}
                  style={{
                    position: "absolute",
                    left: 10,
                    top: 11,
                    color: "#888",
                  }}
                />
                <input
                  className="input"
                  style={{ paddingLeft: 32 }}
                  placeholder="Search tasks or projects..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <select
                className="input"
                style={{ width: 150 }}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option>All</option>
                {["Todo", "In progress", "Review", "Done"].map((s) => (
                  <option>{s}</option>
                ))}
              </select>
            </div>
            {filtered.length === 0 ? (
              <div className="empty-state">
                <strong>No tasks found</strong>
                <p>
                  Try another search or clear the status filter to see more
                  tasks.
                </p>
                <button
                  className="btn"
                  onClick={() => {
                    setQuery("");
                    setFilter("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <TaskTable tasks={filtered} changeStatus={changeStatus} />
            )}
          </section>
        )}
        {page === "Projects" && (
          <div className="content-grid">
            {projects.map((p) => (
              <section className="panel project-card" key={p.name}>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div className="section-title">{p.name}</div>
                  <MoreHorizontal size={17} />
                </div>
                <div className="stat-value">{p.tasks}</div>
                <div className="muted" style={{ fontSize: 11 }}>
                  Tasks in this project
                </div>
                <div
                  style={{
                    height: 6,
                    background: "#292936",
                    borderRadius: 9,
                    marginTop: 18,
                  }}
                >
                  <div
                    style={{
                      height: 6,
                      width: p.progress + "%",
                      background: p.color,
                      borderRadius: 9,
                    }}
                  />
                </div>
                <div className="muted" style={{ fontSize: 11, marginTop: 8 }}>
                  {p.progress}% complete
                </div>
              </section>
            ))}
          </div>
        )}
        {page === "Team" && (
          <section className="panel team-panel">
            <div className="section-title">Workspace members</div>
            <table className="table">
              <thead>
                <tr>
                  <th>MEMBER</th>
                  <th>ROLE</th>
                  <th>OPEN TASKS</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr>
                    <td>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <div className="avatar">{m.initials}</div>
                        {m.name}
                      </div>
                    </td>
                    <td>{m.role}</td>
                    <td>{m.tasks}</td>
                    <td>
                      <span className="pill">Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        {page === "Analytics" && (
          <section className="panel">
            <div className="section-title">Workspace analytics</div>
            <div className="chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <CartesianGrid stroke="#282833" />
                  <XAxis dataKey="day" stroke="#777" />
                  <YAxis stroke="#777" />
                  <Tooltip />
                  <Area dataKey="done" stroke="#a78bfa" fill="#8b5cf633" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}
        {["Resources", "Activity", "Settings"].includes(page) && (
          <section className="panel">
            <div className="section-title">{page}</div>
            <p className="muted" style={{ fontSize: 13 }}>
              This module is scaffolded but not fully implemented yet. It is
              part of the Taskman development backlog.
            </p>
            <button
              className="btn"
              onClick={() => setToast("Module request recorded")}
            >
              Request module improvement
            </button>
          </section>
        )}
        {showAdd && (
          <div
            className="modal-backdrop"
            style={{
              position: "fixed",
              inset: 0,
              background: "#0009",
              display: "grid",
              placeItems: "center",
              zIndex: 10,
            }}
          >
            <div
              className="panel"
              modal-card
              style={{
                width: "min(420px,90vw)",
                boxShadow: "0 20px 80px #000",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 18,
                }}
              >
                <b>Create task</b>
                <button className="btn" onClick={() => setShowAdd(false)}>
                  ✕
                </button>
              </div>
              <label className="muted" style={{ fontSize: 11 }}>
                TASK TITLE
              </label>
              <input
                className="input"
                style={{ margin: "8px 0 18px" }}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Review release checklist"
              />
              <div className="toolbar" style={{ justifyContent: "flex-end" }}>
                <button className="btn" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button className="btn primary" onClick={addTask}>
                  Create task
                </button>
              </div>
            </div>
          </div>
        )}
        {toast && (
          <div
            style={{
              position: "fixed",
              bottom: 22,
              right: 22,
              background: "#241c32",
              border: "1px solid #6546a0",
              padding: "12px 17px",
              borderRadius: 9,
              fontSize: 12,
            }}
          >
            {toast}
          </div>
        )}
      </main>
    </div>
  );
}
function TaskTable({
  tasks,
  changeStatus,
}: {
  tasks: Task[];
  changeStatus: (id: number, status: Task["status"]) => void;
}) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>TASK</th>
          <th>PROJECT</th>
          <th>PRIORITY</th>
          <th>STATUS</th>
          <th>ASSIGNEE</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((t) => (
          <tr key={t.id}>
            <td>
              <div className="task-name">{t.title}</div>
              <div className="task-meta">Due {t.due}</div>
            </td>
            <td>{t.project}</td>
            <td>
              <span
                style={{
                  color:
                    t.priority === "High"
                      ? "#fda4af"
                      : t.priority === "Medium"
                        ? "#fcd34d"
                        : "#86efac",
                }}
              >
                {t.priority}
              </span>
            </td>
            <td>
              <select
                className="input"
                style={{ padding: "6px 8px", fontSize: 11, width: 118 }}
                value={t.status}
                onChange={(e) =>
                  changeStatus(t.id, e.target.value as Task["status"])
                }
              >
                {["Todo", "In progress", "Review", "Done"].map((s) => (
                  <option>{s}</option>
                ))}
              </select>
            </td>
            <td>{t.assignee}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
