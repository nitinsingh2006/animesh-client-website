# 🎸 ROAN — Multi-Branch Organization Website

> **Production-grade full-stack website** built with Next.js 16, React Three Fiber, TypeScript, Tailwind CSS v4, Prisma, and Auth.js.  
> Cinematic 3D-enhanced UI with 5 role-based portals, complete RBAC, and PostgreSQL database.

---

## 📋 Project Overview

ROAN is a multi-branch organization with 4 verticals:

| Branch | Status | Description |
|--------|--------|-------------|
| **ROAN Guitar Academy** | ✅ **Fully functional** | 5 role-based portals, course management, exams, certificates |
| **Sufiaana Rasoi** | 🚧 Placeholder | "Coming Soon" teaser page (warm/culinary theme) |
| **Infy-X** | 🚧 Placeholder | "Coming Soon" teaser page (gaming/neon theme) |
| **Xplore Trails** | 🚧 Placeholder | "Coming Soon" teaser page (adventure/earthy theme) |

---

## 🚀 Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4, CSS custom properties |
| **3D Engine** | React Three Fiber + drei + Three.js |
| **Animations** | Framer Motion, GSAP + ScrollTrigger, Lenis |
| **Auth** | Auth.js v5 (NextAuth) — Credentials provider, JWT sessions |
| **Database** | PostgreSQL via Prisma v7 ORM |
| **UI Components** | Custom shadcn-style (glassmorphism, neumorphic accents) |
| **Forms** | React Hook Form + Zod |
| **PDF Generation** | @react-pdf/renderer |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Notifications** | Sonner |
| **State** | Zustand |

---

## 📁 Project Structure

```
animesh/
├── prisma/
│   ├── schema.prisma          # 25+ models (User, Student, Course, Exam, etc.)
│   ├── seed.ts                # Demo data seeder
│   └── migrations/            # Auto-generated migrations
├── src/
│   ├── app/
│   │   ├── (main)/            # ROAN Main Site (route group)
│   │   │   ├── page.tsx       # Cinematic landing hub
│   │   │   ├── about/         # About ROAN
│   │   │   └── contact/       # Contact form
│   │   ├── guitar-classes/    # Guitar Academy Sub-Website
│   │   │   ├── page.tsx       # Guitar Academy home
│   │   │   ├── about/         # About Guitar Academy
│   │   │   ├── courses/       # Filterable course catalog
│   │   │   ├── calendar/      # Academic calendar
│   │   │   ├── notifications/ # Public notices
│   │   │   ├── contact/       # Contact form
│   │   │   ├── register/      # Student self-registration
│   │   │   ├── login/         # Auth login
│   │   │   └── portal/        # 5 Role-Based Portals
│   │   │       ├── student/   # 9 pages — Dashboard, Profile, Courses, Exams, Docs, Status, Admit, Results, Certs
│   │   │       ├── faculty/   # 5 pages — Students, Assessments, Attendance, Practical, Reports
│   │   │       ├── institute/ # 4 pages — Verify, Fees, Exam Mode, Forward
│   │   │       ├── university/# 2 pages — Review, Approve Results
│   │   │       └── admin/     # 4 pages — Users, Analytics, Audit, Backups
│   │   ├── sufiaana-rasoi/    # Placeholder — culinary theme
│   │   ├── infy-x/            # Placeholder — gaming theme
│   │   └── xplore-trails/     # Placeholder — adventure theme
│   ├── components/
│   │   ├── 3d/                # Three.js components (HeroScene, Particles)
│   │   ├── layout/            # Navbar, Footer, PortalLayout
│   │   ├── portal/            # PortalLayout with sidebar
│   │   └── ui/                # Reusable UI primitives
│   ├── lib/
│   │   ├── prisma.ts          # Prisma client (singleton + adapter)
│   │   ├── auth.ts            # Auth.js config (JWT, credentials)
│   │   ├── auth.config.ts     # Auth config for proxy/middleware
│   │   └── utils.ts           # cn(), formatDate(), helpers
│   ├── proxy.ts               # Next.js 16 proxy (was middleware)
│   ├── types/                 # next-auth.d.ts type extensions
│   └── store/                 # Zustand stores
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── .env
```

---

## 🎨 Design System

### Brand Colors

| Token | Value | Usage |
|-------|-------|-------|
| `roan-gold` | `#C8A84E` | Primary accent, CTAs |
| `roan-gold-light` | `#E0C878` | Hover states |
| `roan-gold-dark` | `#A8882E` | Dark accents |
| `roan-navy` | `#0A1628` | Background |
| `roan-charcoal` | `#1A1A2E` | Card/section backgrounds |
| `roan-cream` | `#F5F0E8` | Primary text |
| `roan-slate` | `#8892B0` | Secondary/muted text |

### Typography

- **Headings:** Playfair Display (serif, expressive/editorial)
- **Body:** Inter (sans-serif, clean)

### Visual Effects

- Glassmorphism cards (`backdrop-filter: blur(20px)`)
- Gold gradient text (`text-gradient`)
- 3D tilt cards (Framer Motion + mouse tracking)
- Floating particle animations (Three.js)
- Smooth scroll (Lenis)
- Staggered reveal animations on scroll
- Hover magnetic effects
- Grid pattern overlay

---

## 🔐 Role-Based Access Control (RBAC)

5 roles with strict route protection via `proxy.ts`:

| Role | Access | Features |
|------|--------|----------|
| **STUDENT** | Self-registered | Profile, courses, exams, documents, results, certificates |
| **FACULTY** | Created by Admin | Student list, assessments, attendance, practical eval, reports |
| **INSTITUTE** | Ms. Komal Kriti | Verify students, fees, exam mode, forward to university |
| **UNIVERSITY** | Rohit | Review applications, approve results |
| **SUPER_ADMIN** | You only | User management, analytics, audit logs, backups |

**Security:** Role stored in JWT (server-side), proxy.ts checks routes on every request, unauthorized users redirected to login.

---

## 🗄️ Database Schema (Prisma)

25+ models covering:

- **Users & Auth** — User, Account, Session, VerificationToken
- **Academics** — AcademicSession, Course, Semester, Subject
- **Enrollments** — Enrollment, Student, Faculty
- **Exams** — ExamSetting, ExamApplication, Exam, Result
- **Attendance & Assessment** — Attendance, Assessment, PracticalEvaluation
- **Documents & Certificates** — Document, Certificate
- **Finance** — Fee
- **Institution** — InstituteProfile, UniversityProfile
- **Verification Pipeline** — InstituteVerification, InstituteRemark, ExamModeRecommendation, UniversityApproval, ResultApproval, CertificateApproval
- **System** — Notification, AcademicEvent, AuditLog

---

## 🖥️ How to Run

### Prerequisites

- Node.js 20+ (v24.14.1 used in development)
- PostgreSQL database (local or cloud — Neon, Railway, etc.)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
# Edit .env with your PostgreSQL connection string:
# DATABASE_URL="postgresql://user:password@localhost:5432/roan?schema=public"

# 3. Push schema to database
npx prisma db push

# 4. Seed with demo accounts
npm run prisma:seed

# 5. Start development server
npm run dev
```

The app will be available at **http://localhost:3000**

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| 🛡️ Super Admin | `admin@roan.com` | `password123` |
| 🏛️ Institute (Ms. Komal Kriti) | `institute@roan.com` | `password123` |
| 🎓 University (Rohit) | `university@roan.com` | `password123` |
| 👨‍🏫 Faculty | `faculty@roan.com` | `password123` |
| 🧑‍🎓 Student | `student@roan.com` | `password123` |

---

## 📦 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run prisma:generate` | Regenerate Prisma client |
| `npm run prisma:push` | Push schema to database |
| `npm run prisma:migrate` | Run database migrations |
| `npm run prisma:seed` | Seed database with demo data |

---

## 🧭 Route Map (48 pages)

### Public Routes
- `/` — ROAN Landing Page (3D hero, branches, about, testimonials, contact)
- `/about` — About ROAN
- `/contact` — Contact form
- `/guitar-classes` — Guitar Academy home
- `/guitar-classes/about` — Academy story
- `/guitar-classes/courses` — Course catalog with filters
- `/guitar-classes/calendar` — Academic calendar
- `/guitar-classes/notifications` — Public announcements
- `/guitar-classes/contact` — Academy contact
- `/guitar-classes/register` — Student registration
- `/guitar-classes/login` — Sign in
- `/sufiaana-rasoi` — Coming Soon (culinary)
- `/infy-x` — Coming Soon (gaming)
- `/xplore-trails` — Coming Soon (adventure)

### Student Portal (requires login)
- `/guitar-classes/portal/student` — Dashboard
- `/guitar-classes/portal/student/profile` — Personal info
- `/guitar-classes/portal/student/courses` — Course enrollment
- `/guitar-classes/portal/student/exams` — Exam form submission
- `/guitar-classes/portal/student/documents` — Upload documents
- `/guitar-classes/portal/student/status` — Exam status tracker
- `/guitar-classes/portal/student/admit` — Download admit card
- `/guitar-classes/portal/student/results` — Semester results
- `/guitar-classes/portal/student/certificates` — Download certificates
- `/guitar-classes/portal/student/notifications` — Personalized notices

### Faculty Portal (restricted)
- `/guitar-classes/portal/faculty` — Dashboard
- `/guitar-classes/portal/faculty/students` — Student list
- `/guitar-classes/portal/faculty/assessments` — Mark entry
- `/guitar-classes/portal/faculty/attendance` — Mark attendance
- `/guitar-classes/portal/faculty/practical` — Practical scoring
- `/guitar-classes/portal/faculty/reports` — Export reports

### Institute Portal (restricted)
- `/guitar-classes/portal/institute` — Dashboard
- `/guitar-classes/portal/institute/verify` — Verify students
- `/guitar-classes/portal/institute/fees` — Fee verification
- `/guitar-classes/portal/institute/exam-mode` — Online/Offline toggle
- `/guitar-classes/portal/institute/forward` — Forward to University

### University Portal (restricted)
- `/guitar-classes/portal/university` — Dashboard
- `/guitar-classes/portal/university/review` — Review applications
- `/guitar-classes/portal/university/results` — Approve results

### Super Admin Portal (restricted)
- `/guitar-classes/portal/admin` — Dashboard
- `/guitar-classes/portal/admin/users` — User CRUD
- `/guitar-classes/portal/admin/analytics` — Analytics dashboard
- `/guitar-classes/portal/admin/audit` — Audit logs
- `/guitar-classes/portal/admin/backups` — Backup management

---

## 🎯 Master Prompt Used to Build This

```
MASTER PROMPT FOR CLAUDE CODE — ROAN Multi-Branch Website

Build a premium, next-generation, all-in-one website for ROAN — a multi-branch organization.
This is not a template website. This should feel like a flagship digital product: cinematic,
modern, 3D-enhanced, and built with production-grade architecture.

ROAN has 4 branches:
  - Guitar Classes (ROAN Guitar Academy) — FULLY FUNCTIONAL with 5 role-based portals
  - Sufiaana Rasoi — placeholder
  - Infy-X — placeholder
  - Xplore Trails — placeholder

Tech: Next.js 15 (App Router) + TypeScript + Tailwind CSS + React Three Fiber + drei +
Framer Motion + GSAP + Lenis + shadcn/ui + Prisma + PostgreSQL + Auth.js

Design: Dark-mode-first, warm gold/deep-navy ROAN brand palette, glassmorphism,
cinematic hero with 3D elements, smooth scroll, staggered animations.

5 portals: Student (self-registration) → Faculty → Institute → University → Super Admin
Full RBAC with middleware-based route protection.

Build the full schema with PostgreSQL via Prisma ORM — design schema for Users, Roles,
Students, Courses, Semesters, Exams, Attendance, Documents, Certificates, AuditLogs.
Include seed data/demo accounts for each role.
```

---

## 🔧 Troubleshooting

### "Detected multiple lockfiles" warning

Delete stray `package-lock.json` and `node_modules` from parent directories, and add to `next.config.ts`:

```ts
turbopack: {
  root: __dirname,
}
```

### PrismaClient initialization error (Prisma v7)

Prisma v7 requires an adapter. The project uses `@prisma/adapter-pg`:

```ts
import { PrismaPg } from "@prisma/adapter-pg"
const adapter = new PrismaPg(process.env.DATABASE_URL!)
const prisma = new PrismaClient({ adapter })
```

### Prisma schema validation errors

Make sure all relation fields have matching opposite fields. Run `npx prisma format` to auto-fix.

### Portal routes not accessible

Check that `proxy.ts` has the correct matcher and the user is logged in with the right role.
Each portal checks the JWT role claim and redirects unauthorized users.

---

## 📄 License

Private — ROAN Organization Internal Use

# Client Website

This project is a custom website developed based on a client's specific requirements.

## Features

- Responsive Design
- Modern UI
- Fast Performance
- Client-specific Customizations

## Tech Stack

- HTML/CSS/JavaScript (or update with your stack)
- React
- Node.js
- Express
- Prisma
- PostgreSQL

## Note

This repository showcases a website built for a client according to their requested functionality and design. Any sensitive client information has been removed before publishing.
