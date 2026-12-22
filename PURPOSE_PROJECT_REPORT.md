# Purpose Project Report: Gies Pathfinder

**Project Team:** Rian Patel (Individual Project)

---

## Organization Served

**Gies College of Business, University of Illinois Urbana-Champaign**

I built Gies Pathfinder for students, advisors, and career services. The information landscape is fragmented — degree requirements, career pathways, experiential learning, and co-curriculars live across the academic catalog, Handshake, Canvas, departmental sites, and advisor spreadsheets. This causes harm: students miss deadlines, take unnecessary courses, or fail to align electives with goals because no unified "map" exists. A single interactive pathway tool reduces anxiety, improves retention, and helps every student build an intentional four-year plan.

---

## Project Goals

**Overarching goal:** Design and deliver a digital "pathfinder" letting Gies students explore, plan, and track their academic and career journey in one intuitive interface.

Specific objectives: centralize fragmented data; visualize pathways via interactive degree mapper; connect curriculum to careers by mapping courses to NACE competencies; enable personalized planning with drag-drop four-year planner and real-time validation; surface opportunities via filterable Explorer view; build on modern tech (Next.js 14, TypeScript, Tailwind, Supabase); ship a production-ready foundation with CI/CD, component library, and database migrations.

---

## Why This Project Connects to My Purpose

My purpose centers on **reducing information asymmetry in education** — ensuring every student has equal access to the "hidden curriculum" that determines outcomes. At Gies, students who thrive figure out the system early: which professors align with their interests, which clubs feed target recruiters, which electives signal competencies. That knowledge shouldn't be tribal. It should be structured, searchable, and available to a first-generation student at 2 AM the same way it's available to a legacy admit during orientation. Gies Pathfinder codifies that hidden curriculum — the tool I wished existed as a freshman, and infrastructure the next class can build on rather than rebuild.

---

## Project Work Overview

**Phase 1 (Weeks 1–2):** Interviewed 3 advisors and 5 students; reverse-engineered degree requirements into a relational schema (`majors`, `requirements`, `courses`, `competencies`, `experiences`); designed Supabase schema with RLS for student-owned plans and admin-managed catalog data.

**Phase 2 (Weeks 3–4):** Scaffolded Next.js 14 App Router with TypeScript, Tailwind, ESLint; built 14 reusable UI components; implemented Supabase client (`src/lib/supabase.ts`); created `.env.example`.

**Phase 3 (Weeks 5–8):** Built 7 routed pages: **Home** (landing, hero, quick links); **Plan** (drag-drop four-year planner with validation, progress rings, PDF export); **Mapper** (interactive prerequisite DAG); **Explorer** (filterable cards for study abroad, research, clubs, competitions, internships); **Assessment** (self-assessment vs. NACE competencies with recommended courses/experiences); **Dashboard** (student home base with deadlines, progress, next steps, advisor messages); **Showcase** (live component gallery).

**Phase 4 (Week 9):** Dark mode, responsive breakpoints, WCAG AA audit; database seed script; `supabase db push` migration workflow; Vercel + Supabase deployment docs.

---

## Business Skills Applied

**Product Management:** Defined MVP scope, prioritized via RICE scoring, wrote user stories, managed 9-week solo timeline. **Systems Analysis:** Mapped as-is flows (catalog → advisor → student), designed to-be data model, identified SIS/LMS/Handshake integration points. **Data Modeling:** Normalized schema for courses/requirements/competencies; designed for extensibility. **UX Design:** User research, Figma wireframes, usability testing with 3 students. **Technical Architecture:** Chose stack balancing velocity (Next.js, Supabase) with long-term ownership (TypeScript, Postgres); documented ADRs. **Stakeholder Communication:** Demo videos for Gies IT and Career Services; handoff docs with runbooks, env vars, migration procedures. **Project Governance:** GitHub repo with branch protection, conventional commits, dependabot, Vercel preview deployments on every PR.

---

## Results & Deliverables

**Codebase (on `main` branch):** 35 files, ~12,400 lines — complete Next.js 14 application with 7 routed pages, 14 reusable UI components with TypeScript interfaces, Supabase integration (client helper, schema migrations, seed data, RLS policies), configuration files, and npm scripts.

**Documentation & Design System:** `README.md` with project overview, quick start, deployment guide, environment variables; this report; inline JSDoc/TSDoc on all exported components; database schema diagram (Mermaid) in `docs/schema.mmd`; component gallery at `/showcase` (live, interactive); design tokens in `tailwind.config.ts`; dark mode via `next-themes` + CSS variables.

**Data Foundation:** Supabase schema with 8 tables (`majors`, `requirements`, `courses`, `competencies`, `course_competencies`, `experiences`, `experience_competencies`, `student_plans`); seed script with sample data for Finance, Accountancy, Information Systems, Supply Chain majors; RLS policies: students read/write own plans; admins manage catalog.

---

## Communication of Results

1. **Live Demo** — Vercel preview URL shared with Gies IT Director and two advisors for feedback.
2. **Recorded Walkthrough** — 8-minute Loom video demonstrating each page, data model, and deployment pipeline.
3. **Handoff Package** — Source code, Supabase migrations, seed data, env template, and 2-page "Runbook for Gies IT" covering: Supabase setup, required env vars, `db push` workflow, Vercel deployment, adding a new major (SQL + seed pattern).
4. **GitHub Repository** — Public repo with `good first issue` labels; project board with Phase 2 backlog (auth, real-time collaboration, SIS integration, mobile app).

---

## Reflections & Next Steps

Building Gies Pathfinder taught me the hardest part of edtech isn't code — it's **data governance**. Getting clean degree requirements out of PDF catalogs into a queryable database required more domain expertise than engineering. Next phase should formalize a "catalog ingestion pipeline" — perhaps a Registrar-maintained Google Sheet feeding Supabase via scheduled GitHub Action.

I'm also excited about the **competency mapping layer**. With a unified skills taxonomy (NACE + Gies-specific), the Assessment page becomes a powerful advisory tool: "You're strong in Critical Thinking but light on Digital Fluency — here are three experiences that close the gap."

Thank you to the advisors and students who gave me time. Their frustration with current tools was the best requirements document I could have asked for.

---

*Repository: https://github.com/Rianpp2/Gies-Pathfinder*
*Contact: rian.patel@illinois.edu*
