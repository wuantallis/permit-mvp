# Zero-Kickback Permit MVP

A production-ready Next.js 14 + TypeScript + Tailwind + Supabase starter designed for DIY homeowners, handymen, and small contractors to assemble city-ready permit packages with first-pass success.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript + Tailwind CSS
- Supabase (Auth, Postgres, Storage)
- Mock adapters for email delivery, AI parsing, and comment mapping

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
   Populate with your Supabase project keys or keep the defaults for local mocks.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) to access the app.

## Supabase Setup
- Create a Supabase project and run the SQL migrations in `/db/migrations`.
- Optionally seed with `/db/seed/seed.sql` to load three Arizona jurisdictions (Flagstaff, Phoenix, Sedona) and sample requirements.
- The app uses Row Level Security policies (see migrations) to scope data by organization membership. Storage uploads should use signed URLs; mocks return deterministic URLs.

## Importing into Lovable
Lovable accepts either a Git repository URL or a ZIP archive. Use whichever path matches how you're working locally.

### Option A – Import via Git (copy/paste these commands)
```bash
# 1. Initialize a fresh repo that only contains this project
cd /path/to/permit-mvp
git init
git add .
git commit -m "Initial import"

# 2. Push to a remote (replace with your Git provider details)
git remote add origin https://github.com/your-user/zero-kickback-permit.git
git branch -M main
git push -u origin main

# 3. In Lovable, choose "Import from Git" and paste the remote URL above.
```

### Option B – Import via ZIP upload
```bash
# 1. From the project root, create a ZIP that includes package.json and the /app directory
cd /path/to/permit-mvp
zip -r zero-kickback-permit.zip . -x "*.git*"

# 2. In Lovable, choose "Upload ZIP" and select zero-kickback-permit.zip
```

### Lovable environment setup (same for both options)
- Add the variables from `.env.local.example` in Lovable → Settings → Environment.
- Install dependencies with `npm install` (Lovable's default install step works).
- Run `npm run dev` for previews or `npm run build && npm start` for a production-like view.

## Feature Flags & Adapters
- Email delivery defaults to a mock provider (`EMAIL_PROVIDER=mock`). Implement a real provider by extending `lib/adapters/email.ts` and updating the env variable.
- AI parsing and comment mapping use mocks in `app/api/artifacts/parse-validate` and `lib/adapters/llm.ts`. Swap with real services while preserving the interfaces.
- pgvector hooks are stubbed in `lib/rules.ts` should you add semantic checks later.

## Testing Flows
The mocks let you exercise core acceptance paths without external dependencies:
- **Kitchen remodel** – Upload without scale to see checklist blocks, then re-upload to pass and publish via email.
- **Service upgrade** – Ensure single-line diagram requirement is satisfied before publishing.
- **Scope change** – Creating a new project with a different scope loads new requirements automatically.
- **Corrections loop** – Paste “Need stamped site plan” in the Comments panel to reopen the matching checklist item.

## Scripts
- `npm run dev` – Start the development server
- `npm run build` – Build for production
- `npm run start` – Run the production build
- `npm run lint` – Lint the project using Next.js defaults

## Project Structure
- `/app` – App Router pages and API routes
- `/components` – Reusable UI building blocks (wizard, checklist, uploader, publishing, tracker, comments, toast)
- `/lib` – Supabase clients, mock database, rule engine, adapters, PDF stubs, and security helpers
- `/db/migrations` – SQL migrations for database schema and RLS
- `/db/seed` – Seed data for jurisdictions and requirements
- `/types` – Shared domain types

## Deployment
1. Configure environment variables for Supabase, email provider, and app URL.
2. Run migrations against your Supabase database.
3. Deploy to Vercel or your preferred Next.js host.
4. Attach storage policies and adapt email/LLM integrations as needed.
