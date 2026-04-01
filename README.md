# OutingsPro - Events/Outings Platform

Production-minded full-stack app with role-based workflows for organizers, participants, and admins.

## Stack
- Next.js 15 + TypeScript + Tailwind
- Prisma + PostgreSQL
- NextAuth (Credentials)
- Zod + React Hook Form
- Stripe webhook support + local mock fallback
- Docker support

## Key Workflows
- Organizer creates draft events and edits them.
- Organizer pays publication fee (Stripe-ready, mock fallback when keys are missing).
- Event moves to `pending_admin` after successful payment.
- Admin approves/rejects events with notes.
- Only published events are publicly listed.
- Participants request joins; organizer manually accepts/rejects.
- Capacity enforcement prevents over-acceptance.

## Project Structure
- `app/`: Next.js app router pages and API routes.
- `components/`: UI, layout, and form components.
- `lib/`: auth, Prisma client, validation, permissions, helpers.
- `prisma/`: schema, migration SQL, and seed script.
- `public/uploads`: uploaded images.

## Setup (Local)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Setup env:
   ```bash
   cp .env.example .env
   ```
3. Start PostgreSQL (example):
   ```bash
   docker compose up -d db
   ```
4. Run migrations:
   ```bash
   npx prisma migrate dev
   ```
5. Seed DB:
   ```bash
   npm run prisma:seed
   ```
6. Start app:
   ```bash
   npm run dev
   ```

## Test Accounts
- Admin: `admin@example.com` / `admin123`
- Organizer: `organizer@example.com` / `organizer123`
- Participant: `participant@example.com` / `participant123`

## Stripe Notes
- If Stripe keys are configured, webhook route is available at `/api/stripe/webhook`.
- If keys are absent, organizer dashboard uses a safe local mock payment action.

## Deployment
- Build: `npm run build`
- Start: `npm run start`
