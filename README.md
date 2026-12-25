# Taskman

Taskman is an intentionally imperfect operations and project-management dashboard. It is designed as a realistic maintenance/debugging exercise, not a polished tutorial project.

## Run locally
1. Install Node.js 20+
2. `npm install`
3. `npm run dev`
4. Open http://localhost:3000

The initial UI uses in-memory seed data; refreshing resets changes. PostgreSQL/Prisma schema is included for the backend implementation exercise.

## Current modules
- Overview dashboard with activity chart and project progress
- Task list with search, status filtering and inline status updates
- Create-task modal
- Project overview
- Team directory
- Analytics scaffold
- Resources, Activity and Settings placeholders

## Deliberate technical debt
This repository intentionally contains bugs and incomplete implementation. Treat it as a bug-bash target. Do not assume every odd behaviour is intentional; reproduce, document, test, then fix.

### Starter defect register
| ID | Area | Issue |
|---|---|---|
| TM-001 | Data | Task updates are lost on refresh |
| TM-002 | Tasks | Search and status filter state can become confusing when switching modules |
| TM-003 | Tasks | Empty task titles are silently ignored without feedback |
| TM-004 | Tasks | New tasks use a hard-coded project, assignee and due date |
| TM-005 | Tasks | No duplicate-submit protection |
| TM-006 | UX | Toast timeout is not cleaned up on unmount |
| TM-007 | Dashboard | Project metrics are static and drift from task data |
| TM-008 | Dashboard | Activity chart uses hard-coded sample data |
| TM-009 | Accessibility | Modal has no focus trap, Escape handling or dialog semantics |
| TM-010 | Accessibility | Icon-only buttons have no accessible names |
| TM-011 | UI | Mobile sidebar labels disappear without accessible alternatives |
| TM-012 | Team | Team task counts are hard-coded |
| TM-013 | Projects | Project cards are not navigable |
| TM-014 | API | No API layer exists yet |
| TM-015 | Validation | No shared schema validation |
| TM-016 | Testing | No unit, integration or end-to-end tests |
| TM-017 | Architecture | Dashboard page owns navigation, state, modal and every module |
| TM-018 | Reliability | `Math.max(...[])` fails for an empty task collection |
| TM-019 | UX | Status changes have no optimistic/error state distinction |
| TM-020 | Data | No audit history for task changes |

## Suggested engineering workflow
- Create a reproduction for each defect before changing code.
- Add tests around fixed behaviour.
- Keep the defect register updated.
- Avoid cosmetic-only fixes when the underlying data flow is wrong.

## Stack
Next.js 15, React 19, TypeScript, Tailwind CSS 4, Prisma, PostgreSQL, Zustand, Zod, Recharts.
