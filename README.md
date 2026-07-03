# DevBlog CMS + AI Prompt Workspace

A full-stack blog and AI prompt management app built with **Next.js 15** (App Router), **TypeScript**, **PostgreSQL**, **Prisma ORM**, **Tailwind CSS**, and **Server Actions**.

## Features

### Blog CMS
- Public blog with home, posts, categories, search, and pagination
- Admin dashboard with post and category CRUD
- Protected admin login (cookie-based auth + middleware)
- SEO metadata on every page
- Responsive Tailwind UI

### AI Prompt Workspace
- Create prompts optimized for a chosen AI platform: **ChatGPT**, **Claude**, **GitHub Copilot**, or **Cursor**
- Large, selectable platform cards with per-platform helper messages
- Prompt library with platform badges and filters
- Prompt detail page with one-click **Copy Prompt**
- Structured for future per-platform API integration (env keys, no API calls yet)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Styling | Tailwind CSS |
| Validation | Zod |
| Mutations | Server Actions |

## Project Structure

```
app/                 # Routes (blog, categories, prompts, workspace, admin)
components/          # Reusable UI components
actions/            # Server Actions (post, category, prompt, auth)
lib/                # Queries, validations, platform config, auth helpers
prisma/             # Schema, migrations, seed
data/               # Seed source data
types/              # Shared TypeScript types
```

## Prerequisites

- Node.js 18+ (developed on Node 24)
- PostgreSQL (local install or hosted)

## Setup

```bash
npm install
cp .env.example .env   # then edit values
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

See `.env.example`:

```
DATABASE_URL           # PostgreSQL connection string
ADMIN_EMAIL            # Admin login email
ADMIN_PASSWORD         # Admin login password
NEXT_PUBLIC_SITE_URL   # Public site URL (for SEO/canonical)

# AI platform API keys (optional, for future integration)
OPENAI_API_KEY
ANTHROPIC_API_KEY
GITHUB_COPILOT_API_KEY
CURSOR_API_KEY
```

## Admin Login

- URL: `/admin/login`
- Email: `admin@devblog.com` (default)
- Password: `admin@123` (default)

## Routes

| Route | Description |
|-------|-------------|
| `/` | Home — latest posts and categories |
| `/blog`, `/blog/[slug]` | Blog list and detail |
| `/categories`, `/categories/[slug]` | Categories |
| `/workspace` | Create a new AI prompt |
| `/prompts`, `/prompts/[slug]` | Prompt library and detail |
| `/admin/*` | Protected admin dashboard |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run db:migrate` | Run migrations |
| `npm run db:seed` | Seed database |
| `npm run db:studio` | Open Prisma Studio |

## Database Models

- **Category** — title, slug, description
- **Post** — title, slug, description, content, image, published, categoryId
- **Prompt** — title, slug, description, content, platform (`AIPlatform` enum), tags, categoryId

Seed data: 5 categories, 20 blog posts, 4 sample prompts.
