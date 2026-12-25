<div align="center">

# Taskman

**A focused workspace for projects, tasks, and team operations.**

Track work, understand progress, and keep projects moving — all from one dashboard.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/ORM-Prisma-2d3748?logo=prisma)](https://www.prisma.io/)

</div>

---

## Overview

Taskman is a project and task management application designed to bring everyday team operations into one place. It combines a high-level workspace overview with practical task tracking, project visibility, and team information.

Taskman is under active development. The current release establishes the core interface and initial workflows; features and interfaces may evolve as the project grows.

## Features

- **Workspace dashboard** — task totals, progress summaries, and recent work.
- **Task management** — create tasks, search by title or project, filter by status, and update task status.
- **Project overview** — view project progress and task counts.
- **Team directory** — browse workspace members, roles, and assigned workload.
- **Analytics** — visualise task activity and completion trends.
- **Responsive interface** — dark workspace UI for desktop and smaller screens.

## Preview

Add a screenshot when one is available:

```md
![Taskman dashboard](./docs/images/dashboard.png)
```

## Tech stack

| Technology | Purpose |
| --- | --- |
| [Next.js](https://nextjs.org/) | Application framework |
| [React](https://react.dev/) | User interface |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Prisma](https://www.prisma.io/) | Database ORM |
| [PostgreSQL](https://www.postgresql.org/) | Database |
| [Recharts](https://recharts.org/) | Charts and visualisations |
| [Zustand](https://zustand.docs.pmnd.rs/) | Client state management |
| [Zod](https://zod.dev/) | Schema validation |

Some listed technologies are planned for upcoming implementation and are not yet used throughout the application.

## Getting started

### Requirements

- Node.js 20 or later
- npm
- PostgreSQL (when database integration is enabled)

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/taskman.git
cd taskman
npm install
```

### Environment setup

Copy `.env.example` to `.env` and update `DATABASE_URL` with your PostgreSQL connection string when configuring the database.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
taskman/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── lib/
│       └── data.ts
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Development status

Taskman is an early-stage project. The dashboard and initial task workflows are in place, while persistent storage, authentication, API routes, and several workspace modules remain in development.

### Current limitations

- Task changes currently live in client-side state and reset on page reload.
- Project and team information currently uses sample data.
- Some navigation sections are placeholders.
- Authentication and role-based access control are not implemented.
- Automated test coverage has not yet been established.

## Contributing

Bug reports, suggestions, and pull requests are welcome.

1. Fork the repository.
2. Create a branch for your change:
   ```bash
   git checkout -b fix/short-description
   ```
3. Make a focused change and test the affected workflow.
4. Commit with a descriptive message:
   ```bash
   git commit -m "fix: describe the change"
   ```
5. Push your branch and open a pull request.

### Pull request guidelines

- Explain the problem and the behaviour before and after your change.
- Include reproduction steps for bug fixes.
- Keep pull requests focused on one issue where possible.
- Add or update tests when practical.
- Include screenshots for visible UI changes.

## Roadmap

- [ ] Persistent task storage
- [ ] Project creation and editing
- [ ] REST API and request validation
- [ ] Authentication and workspace permissions
- [ ] Resource management
- [ ] Notifications and activity history
- [ ] Expanded analytics and reporting
- [ ] Automated unit and end-to-end tests

## License

Distributed under the MIT License. See [`LICENSE`](./LICENSE) for details.
