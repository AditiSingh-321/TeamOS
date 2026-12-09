<div align="center">

# TeamOS

### [Open the live application →](https://teamos-chi.vercel.app)

### Your projects, people, and project knowledge. One workspace.

Plan work, connect dependencies, understand blockers, and turn reviewed AI suggestions into clear next steps.

**Next.js 16 · React 19 · TypeScript · Supabase · Sarvam AI**

[Live app](https://teamos-chi.vercel.app) · [Explore the features](#features) · [See the screens](#screenshots) · [Run locally](#getting-started) · [Deployment](#deployment) · [Read the docs](#documentation)

</div>

---

[![TeamOS dashboard showing workspace totals, project progress, and task completion](docs/screenshots/dashboard.png)](docs/screenshots/dashboard.png)

<p align="center"><em>The Orbit Studio demo workspace: three projects, eleven tasks, and a clear view of delivery progress.</em></p>

## Overview

TeamOS brings project management and project intelligence into the same workflow. Teams can organize workspaces, track projects on a Kanban board, map task dependencies, and keep project documents and meeting decisions close to the work they support.

Sarvam AI helps draft plans, answer questions with source citations, analyze meeting notes, and classify relevant blocker evidence. Suggested task changes go through a human approval workflow before execution.

The interface uses light blue and lavender accents, white cards, status badges, and responsive navigation across desktop, tablet, and mobile.

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [How the workflow fits together](#how-the-workflow-fits-together)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Database and Realtime setup](#database-and-realtime-setup)
- [Authentication setup](#authentication-setup)
- [Workers and background processing](#workers-and-background-processing)
- [Pages and navigation](#pages-and-navigation)
- [Architecture](#architecture)
- [Permissions and security](#permissions-and-security)
- [Commands and verification](#commands-and-verification)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Current limits](#current-limits)
- [Documentation](#documentation)

## Features

| Area | What you can do |
| --- | --- |
| **Dashboard** | See active-workspace totals, project progress and health, upcoming assignments, pending approvals, and recent activity. |
| **Workspaces and teams** | Create and switch workspaces, view members, manage owner/admin/member roles, and accept or revoke invitations. |
| **Project management** | Create projects, set status and deadlines, follow progress, and open each project's activity feed. |
| **Tasks and Kanban** | Create and assign tasks, set priority and due dates, filter work, and move cards through To Do, In Progress, Review, and Done. |
| **Task conversations** | Open a task drawer, discuss work through comments, and explicitly select members to mention. |
| **Dependencies** | Connect prerequisite and dependent tasks, inspect prerequisite order, identify blockers, and highlight downstream delay impact. |
| **AI project planner** | Generate an editable plan from a brief, save drafts, review task dependencies, and approve an atomic task import. |
| **Project documents** | Upload PDF, DOCX, TXT, and Markdown files to private storage; follow indexing status, retry processing, and view or download sources. |
| **Grounded AI assistant** | Ask project-specific questions, use follow-ups, and inspect citations from documents and reviewed meeting knowledge. |
| **Risk Center** | Inspect blocker and schedule evidence, severity explanations, affected downstream tasks, and risk follow-up proposals. |
| **Meeting intelligence** | Paste or import notes, analyze summaries and decisions, review action items and blockers, and submit selected task proposals. |
| **Approval Center** | Review proposed changes and source evidence, edit proposals, approve or reject them, and inspect execution results and audit history. |
| **Realtime collaboration** | Refresh authorized views when data changes, see project presence, and reconcile missed changes after reconnecting. |
| **Notifications** | Follow assignments, mentions, reminders, risks, approvals, and reviewed meeting work; manage unread items and preferences. |
| **Authentication and security** | Use email/password authentication, optional Google sign-in, email confirmation, password recovery, and Account Security. |

### AI with a review step

The approval engine supports six task operations: **create a task, update status, update priority, update due date, assign a task, and add a comment**. It checks permissions, source revisions, and current field values before applying approved changes in a database transaction.

Project plan approval also validates the dependency graph and imports its tasks and edges together. Generated tasks begin in **To Do**, unassigned, without automatically scheduled due dates.

## Screenshots

Explore TeamOS through the **Orbit Studio** demo workspace. Select any image to open it at full resolution. These captures show the application at different points in the demo; AI suggestions and pending proposals still require human review.

### 1. Organize projects and teams

Keep project descriptions, deadlines, delivery status, and progress together. The project cards link directly to dependency planning and AI plan generation.

[![Three TeamOS project cards showing Planning, On track, and At risk statuses](docs/screenshots/projects.png)](docs/screenshots/projects.png)

<details>
<summary><strong>See workspace membership and invitations</strong></summary>

Create and switch workspaces, see each member's role, and manage invitations from one page.

[![Orbit Studio workspace with owner membership, workspace creation, and invitation controls](docs/screenshots/workspaces.png)](docs/screenshots/workspaces.png)

</details>

### 2. Follow work on the Kanban board

**To Do → In Progress → Review → Done.** Each card brings together its project, priority, due date, and assignee. Filter the board to focus on a status, priority, or person, then open a card for details and discussion.

[![Kanban board with eleven tasks distributed across To Do, In Progress, Review, and Done](docs/screenshots/kanban.png)](docs/screenshots/kanban.png)

### 3. Understand dependencies and delivery risks

Read the graph from **prerequisite to dependent task**. Highlighted paths show which unfinished tasks could be affected by a blocker; status labels and the legend explain what each color means.

[![Orbit Customer Portal dependency graph showing a credentials blocker and affected downstream work](docs/screenshots/dependencies.png)](docs/screenshots/dependencies.png)

<details>
<summary><strong>See project selection, presence, and risk review</strong></summary>

Select a project before exploring its task graph. Project presence shows connected members.

[![Dependency page with project selection, connected-member presence, and graph controls](docs/screenshots/dependency-projects.png)](docs/screenshots/dependency-projects.png)

Risk Center brings together severity totals, affected work, source-task links, and review controls. The capture includes a dismissed finding and an active credentials blocker, showing the role of human review.

[![Risk Center showing one active risk, five potentially affected tasks, and a dismissed finding](docs/screenshots/risks.png)](docs/screenshots/risks.png)

</details>

### 4. Keep project knowledge close to the work

Choose a project, upload its source documents, and use the assistant to explore requirements, architecture, and decisions. Answers can include source citations for inspection; the screen below shows the assistant's starting view and suggested questions.

[![AI Assistant starting view for Orbit Customer Portal, with suggested questions and a question composer](docs/screenshots/assistant.png)](docs/screenshots/assistant.png)

<details>
<summary><strong>See the private document-upload workspace</strong></summary>

Upload PDF, DOCX, TXT, or Markdown files, then wait for processing before asking questions. This capture shows the upload and empty-list view for Customer Onboarding Kit.

[![Document-upload page with supported formats, project selection, and an empty document list](docs/screenshots/documents.png)](docs/screenshots/documents.png)

</details>

### 5. Turn meeting notes into reviewed next steps

Capture the original notes, inspect the generated summary, and review extracted decisions, actions, blockers, and task suggestions. Saving a review confirms the selected knowledge; task changes continue through the Approval Center.

<details>
<summary><strong>See meeting creation and the analysis screen</strong></summary>

Start with a title, meeting date, participants, and pasted notes, or import a TXT/Markdown transcript.

[![Meeting creation form with title, date, participants, notes, and file import](docs/screenshots/meeting-create.png)](docs/screenshots/meeting-create.png)

The sprint-review capture shows the original notes, a completed processing queue, and the beginning of the AI-generated summary. Suggestions remain unapproved until reviewed.

[![Orbit sprint-review meeting with original notes and the beginning of its AI-generated summary](docs/screenshots/meetings.png)](docs/screenshots/meetings.png)

</details>

### 6. Review changes before execution

A proposal shows exactly what would change, who requested it, and the evidence behind it. The example below is **pending**: its title, deadline, priority, and assignee can be reviewed before approval.

[![Pending high-priority follow-up task proposal with due date, assignee, evidence section, and approval controls](docs/screenshots/approvals.png)](docs/screenshots/approvals.png)

<details>
<summary><strong>See how an action request starts</strong></summary>

Describe the intended change and optionally select a task or assignee. Generating proposals prepares review cards; it does not execute them.

[![Approval Center request composer with optional task and assignee selection](docs/screenshots/action-request.png)](docs/screenshots/action-request.png)

</details>

### 7. Stay informed without losing context

The notification inbox brings together unread risk alerts and due-date reminders. Dashboard health links connect overdue work and pending approvals with the underlying project activity.

<details>
<summary><strong>See notifications, project health, and activity</strong></summary>

[![Notification inbox with unread risk alerts and task due-date reminders](docs/screenshots/notifications.png)](docs/screenshots/notifications.png)

The activity feed records historical outcomes, including failed processing attempts and subsequent review actions; it is a history rather than a live queue-status indicator.

[![Dashboard upcoming-task list, project-health counts, and historical project activity](docs/screenshots/dashboard-activity.png)](docs/screenshots/dashboard-activity.png)

</details>

## How the workflow fits together

1. **Create a workspace** and invite the people who will work with you.
2. **Create a project**, then add tasks manually or review a draft from the AI planner.
3. **Assign work and connect dependencies** so ownership and blockers are visible.
4. **Add project documents and meeting notes** to build a searchable knowledge base.
5. **Review risk evidence and AI suggestions**, then approve the changes you want to apply.
6. **Follow progress together** through live updates, project activity, and in-app notifications.

Workspace invitations appear inside TeamOS for the matching verified email address and expire after seven days. Share the app address with invitees; workspace invitations do not send email.

## Technology stack

| Layer | Technology and purpose |
| --- | --- |
| Web application | Next.js **16.4.6**, React **19.3.1**, TypeScript **6**; App Router and server-side authentication. |
| Interface | Tailwind CSS **4**, Geist, Lucide icons, shared UI components. |
| Task interaction | `@dnd-kit/react` for drag and drop; `@xyflow/react` for dependency graphs. |
| Backend | Supabase PostgreSQL, Auth, private Storage, Realtime, and Row Level Security. |
| Production hosting | Vercel for Next.js and two background Daemons; web functions, workers, and Supabase database are located in Mumbai. |
| AI | Sarvam Responses API through the OpenAI-compatible JavaScript SDK; Zod validates structured output. |
| Retrieval | PostgreSQL full-text search by default; optional pgvector semantic retrieval with Sarvam embeddings. |
| Document processing | PDF.js, DOCX XML extraction, and token-aware text chunking. |
| Verification | Node.js test runner, PGlite/pgvector integration tests, ESLint, and TypeScript. |
| Local tooling | Node.js **24** and pnpm **11**; `package.json` pins pnpm **11.25.0**. |

**All AI requests use Sarvam.** The OpenAI SDK is a compatibility client; an OpenAI API key is not required.

## Getting started

### 1. Install prerequisites

You need Node.js 24, pnpm 11, and a Supabase project. AI workflows also need a Sarvam API key with available credits. Background processing needs the trusted worker credential described below.

### 2. Install dependencies

Open a terminal in the repository root:

```powershell
pnpm install --frozen-lockfile
```

### 3. Configure your environment

In PowerShell, copy the example only if you do not already have a local file:

```powershell
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

Fill in your own values using the [environment variable reference](#environment-variables). Keep `.env.local` private; it is ignored by Git.

### 4. Prepare Supabase

Apply the [database migrations](#database-and-realtime-setup), configure [authentication](#authentication-setup), and enable the required Realtime publication and private channels.

### 5. Start the web app

```powershell
pnpm dev
```

Open **[http://localhost:3000](http://localhost:3000)**, create an account, confirm your email, and create your first workspace.

### 6. Start background workers

For the complete experience, keep each command running in its own additional terminal:

```powershell
# Terminal 2: document extraction, indexing, and cleanup
pnpm worker:documents
```

```powershell
# Terminal 3: risks, meeting analysis, and due-date reminders
pnpm worker:intelligence
```

The web server alone supports the core interface, but queued background features need their workers.

## Environment variables

Use [.env.example](.env.example) as the template. The values below describe the configuration; they are not credentials.

| Variable | Purpose / default |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL copied from Supabase's **Connect** dialog. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser-safe project publishable key beginning with `sb_publishable_`. |
| `TEAMOS_SITE_URL` | Exact app origin; locally `http://localhost:3000`. Use HTTPS in production. |
| `TEAMOS_GOOGLE_AUTH_ENABLED` | `false` by default; enable only after configuring Google OAuth in Supabase. |
| `SARVAM_API_KEY` | Server-only Sarvam credential for AI workflows. |
| `SARVAM_MODEL` | Responses model; default configuration is `sarvam-105b`. |
| `SUPABASE_SERVICE_ROLE_KEY` | Trusted workers only. Bypasses RLS; never expose it to the browser. |
| `RAG_RETRIEVAL_MODE` | `fulltext` by default; optional `semantic` requires embedding access. |
| `SARVAM_EMBEDDING_MODEL` | `embeddinggemma-2` for semantic mode. |
| `RAG_CHUNK_TOKENS` | Chunk size, default `650`; supported range 100–800. |
| `RAG_CHUNK_OVERLAP` | Overlap, default `100`; must be smaller than chunk size. |
| `RAG_TOP_K` | Retrieved evidence setting, default `6`. |
| `NOTIFICATION_DUE_SOON_DAYS` | UTC calendar reminder window, default `1`; supported range 0–14. |
| `TEAMOS_RECOVERY_SECRET` | Server-only recovery signing secret of at least 32 random characters; use a separate value per deployment. |

Generate a recovery secret locally and copy the output into your private environment file:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Restart the app and relevant workers after changing environment values. Only the two `NEXT_PUBLIC_` settings belong in the browser bundle.

## Database and Realtime setup

Apply files from [supabase/migrations](supabase/migrations/) **in filename order**, using Supabase SQL Editor or your existing migration workflow. Apply each migration once; avoid replaying migrations already installed in the same database.

| Order | Migration | Adds |
| --- | --- | --- |
| 1 | `20261118000000_workspaces_and_projects.sql` | Workspaces, membership, invitations, and projects. |
| 2 | `20261118010000_task_management.sql` | Tasks, assignments, and comments. |
| 3 | `20261118020000_task_dependencies.sql` | Dependency graph and validation. |
| 4 | `20261118030000_ai_project_planner.sql` | Saved AI plans and atomic task import. |
| 5 | `20261118040000_project_knowledge.sql` | Private document storage, chunks, and durable ingestion jobs. |
| 6 | `20261118050000_sarvam_knowledge.sql` | Sarvam-compatible vectors and full-text retrieval. |
| 7 | `20261118060000_risk_intelligence.sql` | Risk evidence and intelligence jobs. |
| 8 | `20261118070000_meeting_intelligence.sql` | Meeting analysis, review, and indexed knowledge. |
| 9 | `20261118080000_action_approval_engine.sql` | Typed proposals, approval transactions, and execution audit. |
| 10 | `20261119000000_realtime_collaboration.sql` | Activity, notification preferences, reminders, and collaboration signals. |

For Realtime:

1. Confirm `public.collaboration_signals` belongs to the `supabase_realtime` publication. The migration adds it when that publication exists. Replication on all business tables is unnecessary.
2. Configure Realtime to require **private channels** by disabling **Allow public access**.
3. Keep the migration's scoped join and Presence policies. Review old permissive policies that could widen access.
4. Keep the `project-documents` Storage bucket **private**.
5. Restart the web app and intelligence worker after setup.

See the [engineering reference](docs/implementation-reference.md#required-supabase-activation) for activation details, SQL guidance, and two-account verification.

## Authentication setup

### Email and password

1. Enable Email sign-in and new-user signup in Supabase Auth; keep **Confirm email** enabled.
2. Set the Supabase **Site URL** to the same origin as `TEAMOS_SITE_URL`.
3. In **Confirm signup**, use this server-verifiable confirmation link when template editing is available:

```html
{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email
```

4. Configure custom SMTP for reliable delivery beyond the default provider's restrictions. If template editing requires SMTP, complete that setup first.
5. Add the exact local and deployed recovery callbacks to allowed redirect URLs, including `http://localhost:3000/auth/recovery`.

### Password recovery and Account Security

Users can request a reset link from **Forgot Password?**. Six-digit recovery code entry is available when Supabase's OTP settings and email template are configured for it. The default PKCE reset email works in the browser that requested it. Signed-in users can change their password through **Settings → Account Security**.

Follow [the recovery setup guide](docs/password-recovery.md) for the signing secret, OTP policy, callback configuration, SMTP, and the prepared [recovery email template](supabase/templates/recovery.html).

### Optional Google sign-in

Configure a Google Web OAuth client, put its credentials in Supabase's Google provider settings, and register Supabase's provider callback in Google Cloud. Allow the app callback `http://localhost:3000/auth/callback` in Supabase, add the exact deployed callback when applicable, then set `TEAMOS_GOOGLE_AUTH_ENABLED=true` and restart.

## Workers and background processing

| Process | Responsibility | Command |
| --- | --- | --- |
| Web app | Pages, authenticated requests, task workflows, chat, and review UI. | `pnpm dev` |
| Document worker | Private file extraction, chunking, indexing, retries, and cleanup. | `pnpm worker:documents` |
| Intelligence worker | Risk events, meeting analysis, overdue scans, and notification reminders. | `pnpm worker:intelligence` |

Both workers use persistent database jobs, leases, and retries rather than relying on an open browser. Each supports `--once` for bounded scheduler runs:

```powershell
pnpm worker:documents --once
pnpm worker:intelligence --once
```

Full-text document indexing does not call an embedding API. Semantic indexing requires Sarvam embedding access; set semantic mode, restart both processes, and re-index existing Ready documents. AI answers and analyses consume Sarvam credits.

## Pages and navigation

| Route | Purpose |
| --- | --- |
| `/` | Protected workspace dashboard. |
| `/workspaces` | Workspace selection, membership, and invitations. |
| `/projects` | Project list. |
| `/projects/new` | Create a project. |
| `/projects/[projectId]` | Project overview, activity, and presence. |
| `/projects/[projectId]/edit` | Edit project settings. |
| `/projects/[projectId]/plan` | AI planner, saved drafts, review, and import. |
| `/my-tasks` | Kanban, filters, task drawer, and comments. |
| `/dependencies?project=<id>` | Project dependency graph and delay impact. |
| `/documents` | Project file uploads and indexing state. |
| `/assistant` | Project questions, evidence citations, and explicit action proposals. |
| `/risks` | Risk evidence and follow-up workflow. |
| `/meetings`, `/meetings/[meetingId]` | Meeting notes, analysis, and review. |
| `/approvals` | Proposal review, execution results, and audit. |
| `/notifications` | Notification inbox and preferences. |
| `/settings/security` | Authenticated password and account security. |
| `/login`, `/signup` | Sign-in and account creation. |
| `/forgot-password`, `/verify-reset-code` | Request recovery and verify a configured recovery OTP. |
| `/reset-password`, `/reset-password/complete` | Authorized password reset and completion. |

Auth callbacks use `/auth/confirm`, `/auth/callback`, and `/auth/recovery`. API routes cover documents and chat, meetings, proposals, risk follow-ups, collaboration sessions, notifications, and project activity. See the [engineering reference](docs/implementation-reference.md) for endpoint-level details.

## Architecture

```mermaid
flowchart TD
    User[Team member] --> Web[Next.js application]
    Web --> Auth[Supabase Auth]
    Web --> DB[(PostgreSQL with RLS)]
    Web --> Files[Private Supabase Storage]
    DB --> Jobs[Persistent background jobs]
    Jobs --> Documents[Document worker]
    Jobs --> Intelligence[Intelligence worker]
    Documents --> Index[Project knowledge index]
    Intelligence --> Review[Risk and meeting review]
    Web --> AI[Sarvam AI]
    Intelligence --> AI
    Documents -. Optional embeddings .-> AI
    Index --> Chat[Grounded answers with citations]
    Review --> Proposals[Typed action proposals]
    Proposals --> Approval[Human approval]
    Approval --> Transaction[Validated database transaction]
    Transaction --> DB
    DB --> Signals[Scoped Realtime signals]
    Signals --> Refresh[Refetch authorized data]
    Refresh --> Web
```

The database remains authoritative. Realtime signals prompt a fresh authorized read; they do not execute task changes or AI analysis. The model produces structured suggestions, while fixed server/database handlers perform approved operations.

## Permissions and security

| Action | Member | Owner / Admin |
| --- | --- | --- |
| View authorized workspace projects and members | Yes | Yes |
| Create tasks and comments | Yes | Yes |
| Edit or delete tasks | Task creator; assignees can also change status | Yes |
| Upload documents and ask project questions | Yes | Yes |
| Retry or delete documents | Uploader | Yes |
| Create meetings | Yes; creators can manage their meetings | Yes |
| Request action proposals | Yes; edit own pending/failed proposals | Yes; review all |
| Generate, edit, and approve AI plans | No | Yes |
| Approve task proposals and manage risk decisions | No | Yes |
| Manage projects | No | Yes |
| Invite teammates | No | Admins invite members; owners invite members/admins |
| Change member/admin roles | No | Owner only |

Server checks and PostgreSQL RLS enforce workspace/project access. Private files use authorized, expiring access. Worker credentials stay server-side. Approval checks reject stale changes, and repeat approval returns an existing execution result instead of repeating the operation.

AI workflows send relevant project text, questions, retrieved excerpts, or meeting notes to Sarvam. Review source material and provider data policies before using confidential content. Quotes and citations help inspection but do not guarantee an interpretation is correct.

## Commands and verification

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the local Next.js development server. |
| `pnpm build` | Produce a production build. |
| `pnpm start` | Serve the completed production build. |
| `pnpm lint` | Run ESLint. |
| `pnpm typecheck` | Generate Next.js types and run TypeScript checks. |
| `pnpm test` | Run the automated Node/PGlite suite. |
| `pnpm eval:rag` | Run the reproducible retrieval/grounding evaluation. |
| `pnpm worker:documents` | Run document processing. |
| `pnpm worker:intelligence` | Run intelligence jobs and reminders. |

Recommended verification sequence:

```powershell
pnpm lint
pnpm typecheck
pnpm test
pnpm eval:rag
pnpm build
```

Automated AI calls are mocked. PGlite tests exercise PostgreSQL constraints, RLS, transactions, and retrieval without spending AI credits. The RAG evaluation checks fixture-based retrieval and grounding plumbing; it is not a live model quality benchmark.

Hosted mail delivery, Storage, WebSocket behavior, Google OAuth, and concurrent browser sessions require separate integration checks. The opt-in live Realtime test requires isolated test accounts and a disposable `TEST Realtime` project; its setup is documented in the [engineering reference](docs/implementation-reference.md#testing-with-two-accounts). Database verification scripts are in [supabase/tests](supabase/tests/).

## Project structure

```text
TeamOS/
├── src/
│   ├── app/                    # App Router pages, API routes, callbacks, theme
│   │   ├── (auth)/             # Login and signup
│   │   ├── (protected)/        # Workspace and project application pages
│   │   ├── (recovery)/         # Password recovery screens
│   │   └── api/                # Authorized HTTP endpoints
│   ├── components/             # Layout, shared UI, and feature components
│   ├── lib/
│   │   ├── auth/               # Authentication and recovery
│   │   ├── collaboration/      # Activity, presence, and notifications
│   │   ├── dependencies/       # Graph algorithms and authorized actions
│   │   ├── intelligence/       # Risks, meetings, and typed proposals
│   │   ├── knowledge/          # Extraction, indexing, retrieval, and citations
│   │   ├── planner/            # AI planning, validation, and persistence
│   │   ├── supabase/           # Browser/server clients and configuration
│   │   ├── tasks/              # Tasks, comments, and proposal execution
│   │   └── workspaces/         # Workspace and project operations
│   ├── types/                  # Shared application types
│   └── proxy.ts                # Authentication/session refresh
├── scripts/                    # Workers, RAG evaluation, runtime registration
├── supabase/
│   ├── migrations/             # Ordered database changes
│   ├── templates/              # Recovery email template
│   └── tests/                  # SQL permission/integration checks
├── tests/                      # Automated application and database tests
├── evaluation/                 # RAG fixture documents and questions
├── sample-documents/           # Example project document
├── docs/                       # Setup references and project screenshots
├── .env.example                # Safe configuration template
└── package.json                # Dependencies and runnable commands
```

## Deployment

### Live production environment

**[https://teamos-chi.vercel.app](https://teamos-chi.vercel.app)** is the production application. Sign in with your own account, or use **Sign up** and complete email confirmation. No shared demo credentials are published; the screenshots illustrate the Orbit Studio workspace.

| Component | Production configuration |
| --- | --- |
| Web application | Vercel project `teamos`; Node.js 24; Next.js App Router. |
| Function region | `bom1` — Mumbai, India. |
| Database and backend services | Supabase PostgreSQL, Auth, private Storage, and Realtime; database region `ap-south-1` — Mumbai. |
| Document processing | Vercel Daemon `documents`, one 1 GiB instance in `bom1`. |
| Intelligence processing | Vercel Daemon `intelligence`, one 1 GiB instance in `bom1`. |
| AI and retrieval | Sarvam `sarvam-105b`; PostgreSQL full-text retrieval. Google sign-in is disabled in this deployment. |

Production was verified on **9 December 2026**: the current deployment was Ready, both workers were Ready in Mumbai, login/signup/recovery pages returned HTTP 200, and the collaboration API correctly returned HTTP 401 for an unauthenticated request. These checks do not replace signed-in, two-account collaboration or email-delivery testing.

### Deploy or update on Vercel

The included `vercel.json` configures the Next.js web application and two Vercel Daemons for document and intelligence processing. Both daemons use `Dockerfile.workers`, run Node.js 24, receive environment variables from the hosting platform, and handle graceful shutdown. Web functions and both workers run in `bom1` (Mumbai), close to the Supabase database. Production deployments start one 1 GiB instance of each worker; preview deployments do not start daemons. Review the account's daemon quotas before continuous use.

For Vercel, configure the production environment values from `.env.example`, set `TEAMOS_SITE_URL` to the production HTTPS origin, and configure the matching Supabase Auth redirects. Keep real environment files out of source and deployment uploads. The service-role key is used only by the trusted workers; no `NEXT_PUBLIC_` worker secret is needed. The install and build commands use the pnpm version pinned in `package.json`.

The current production deployment was uploaded through **Vercel Drop**, rather than a connected Git deployment. Pushing to GitHub alone does not update that deployment until the repository is connected in Vercel. To update through Drop, upload an archive containing the application source, `scripts/`, package/lock files, Next.js and TypeScript configuration, `vercel.json`, and `Dockerfile.workers`; select **Deploy to an existing project** and choose `teamos`. Exclude `.env*`, `.git/`, `.next/`, and `node_modules/`. The repository includes `.vercelignore` and `.dockerignore` to keep deployment and container inputs scoped.

For a new Vercel project:

1. Import the GitHub repository or upload the source with Vercel Drop, selecting the Next.js framework and Node.js 24.
2. Set production variables from `.env.example` in Vercel. Keep `SARVAM_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `TEAMOS_RECOVERY_SECRET` secret and server-side. Set `ENABLE_EXPERIMENTAL_COREPACK=1` for the configured Corepack commands when required by the build environment.
3. Set **Settings → Functions → Function Region** to Mumbai (`bom1`), alongside the region in `vercel.json`. Redeploy after changing settings, then confirm the effective function region in the deployment's **Resources** view.
4. In Supabase Auth, set the Site URL to `https://teamos-chi.vercel.app` for this deployment, or your own production origin for a separate deployment. Allow these exact callbacks for that origin:

   ```text
   https://teamos-chi.vercel.app/auth/callback
   https://teamos-chi.vercel.app/auth/confirm
   https://teamos-chi.vercel.app/auth/recovery
   ```

5. Deploy, confirm the production domain points to the Ready deployment, and verify both Daemons are Ready. Test document indexing, meeting analysis, and a reviewed approval using disposable test data.

### Other hosting platforms

1. Apply the migrations to your target Supabase project and configure Auth, private Storage, and Realtime.
2. Inject environment values through your hosting platform. Use the deployed HTTPS origin and exact authentication callbacks.
3. Build and serve the Next.js app with `pnpm build` and `pnpm start`, or your platform's Next.js integration.
4. Run **both workers as separately supervised Node.js processes or containers**. A serverless web deployment alone does not process queued files or intelligence jobs.
5. The local worker scripts read `.env.local`. In managed environments, run the underlying Node commands from `package.json` without `--env-file=.env.local`, and inject values through the platform.
6. Verify email delivery, worker processing, authorization, notification refresh, and the approval workflow against disposable test data.

The planner allows up to 120 seconds where the deployment supports it. Check your host's execution limits for AI routes. Configure platform logs to redact auth codes, token hashes, and request bodies; keep recovery/security pages out of analytics.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Authentication is unavailable | Copy the exact Project URL and publishable key from Supabase; restart after editing `.env.local`. |
| `ENOTFOUND` or `NXDOMAIN` | Verify the project is active and its URL is correct. If public DNS resolves but Windows still fails, clear the local cache with `Clear-DnsClientCache`. |
| Signup works but no confirmation arrives | Check spam, Supabase Auth logs, SMTP configuration, sender restrictions, and rate limits. |
| Recovery email has a link but no code | Numeric OTP delivery needs the configured recovery template and six-digit provider setting; use the default same-browser link meanwhile. |
| Missing-table or setup error | Apply the required migrations in order to the Supabase project used by `.env.local`. |
| A document stays pending | Start the document worker; check its server credential, job errors, file limits, and retrieval configuration. |
| Meeting analysis or risks do not refresh | Start/restart the intelligence worker; inspect queued/failed jobs and Sarvam quota. |
| Semantic embeddings fail | Confirm provisioned embedding access, the embedding model, and retrieval mode; use `fulltext` if embeddings are unavailable. |
| Live updates or presence are unavailable | Check the collaboration migration, publication membership, private-channel policies, and network connectivity. |
| `Sync unavailable · retrying` remains visible | Refresh once after a deployment to load the latest client. Connection checks run every 15 seconds with a 20-second request timeout; transient failures schedule a retry after 5 seconds, and a successful check restores Live when the socket is subscribed. Check the session API and Realtime connection if retries continue. |
| Pages feel slow after deployment | Confirm Vercel functions and Supabase use nearby regions; production uses Mumbai for both. Inspect function durations and database requests. Navigation links avoid automatic background page prefetching to reduce competing authorized reads. |
| Approval reports stale data | Review current task values, save an updated proposal, and approve the reviewed revision. |
| Cookies or callbacks fail locally | Use the same origin throughout; `localhost` and `127.0.0.1` have separate cookies. |

## Current limits

- **Documents:** up to 3 MiB per file, 100 PDF pages, and 100 document records per project. Text-based PDF, DOCX, UTF-8 TXT, and Markdown are supported; OCR, scanned-only PDFs, legacy DOC, and encrypted PDFs are not supported.
- **Retrieval:** full-text search is the default. Optional semantic retrieval needs Sarvam embedding access. Search is project-scoped; assistant chat is kept in browser component memory and clears on refresh, project switch, or New chat.
- **Plans:** at most 30 generated tasks per plan. Effort estimates and suggested roles require review; deadlines do not create an automatic task schedule.
- **Meetings:** pasted notes or local TXT/Markdown import, 20–16,000 characters, at most 64 KB. Audio/video recording and transcription are not implemented.
- **Risks:** graph reachability and transparent scoring identify affected work; there is no duration/slack model or automatic delivery-date forecast.
- **Collaboration:** presence is advisory, workers are eventually consistent, and disconnected writes must be retried. There is no offline write queue.
- **Notifications:** in-app only; no external email, SMS, or push notification delivery. Authentication emails are handled separately by Supabase.
- **Actions:** the six fixed task operations require approval. External tools and autonomous execution are not implemented.
- **Search:** the header's general workspace search is marked Coming Soon; the project assistant and project knowledge retrieval are implemented.

See the [engineering reference](docs/implementation-reference.md) for detailed rate budgets, retry/lease behavior, citation validation, retention, and Presence revocation limits.

## Documentation

| Resource | What it contains |
| --- | --- |
| [Screenshot reference](docs/screenshots/README.md) | Image inventory, original capture filenames, and gallery maintenance notes. |
| [Engineering reference](docs/implementation-reference.md) | Detailed feature architecture, API endpoints, activation steps, limits, and historical verification notes. |
| [Password recovery guide](docs/password-recovery.md) | SMTP, OTP, recovery callback, security, and live-test instructions. |
| [Environment template](.env.example) | All supported local configuration entries. |
| [Database migrations](supabase/migrations/) | Schema, functions, security policies, Storage, and Realtime setup. |
| [SQL checks](supabase/tests/) | Database authorization and persistence checks. |
| [Evaluation fixtures](evaluation/) | Reproducible RAG inputs and questions. |
| [Sample project guide](sample-documents/orbit-project-guide.md) | A sample document for exploring the document workflow. |

---

<p align="center"><strong>TeamOS</strong><br />Plan clearly. Keep evidence close. Review before acting.</p>
