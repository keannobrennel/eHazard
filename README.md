# eHazard

Flag Hazards. Drive Action. — powered entirely by eGOVPH's EGov, eVerify, and eMessage APIs.

Built for the EGovPH x DICT Hackathon 2026 by Team Neo Culture Technology.

## Stack

- Next.js 14 (App Router), JavaScript
- Tailwind CSS
- Prisma ORM + Postgres (via Supabase)
- NextAuth (wrapping the EGov sign-in flow)
- Local dev only — no deployment needed, submission is a video demo

## Integrations

- **EGov** — authentication / sign-in (`src/lib/egov.js`, `/api/auth/egov/callback`)
- **eVerify** — eKYC identity verification, gates report submission (`src/lib/everify.js`, `/api/verify`)
- **eMessage** — SMS + in-app status notifications, fired when a Responder updates a report (`src/lib/emessage.js`, `/api/notify`)

All three clients are currently stubbed with placeholder URLs/payloads in `src/lib/` — swap in real values once EGovPH sandbox credentials/docs arrive.

## Local setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up Supabase (database)**
   - Create a free project at https://supabase.com
   - Go to Project Settings → Database → Connection string → URI, copy it
   - Copy `.env.example` to `.env` and paste it into `DATABASE_URL` (fill in your password)

3. **Generate a NextAuth secret**
   ```bash
   openssl rand -base64 32
   ```
   Paste the output into `NEXTAUTH_SECRET` in `.env`.

4. **Push the Prisma schema to your database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the app**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000

## Data model

- `User` — linked to an EGov identity (`egovId`), with a `verified` flag set once eVerify succeeds, and a `role` (CITIZEN / RESPONDER / ADMIN)
- `Report` — a citizen's hazard report; no AI severity scoring, just a `status` enum (RECEIVED / UNDER_REVIEW / RESOLVED / REJECTED) that a Responder updates manually
- `Notification` — a log of every eMessage send, tied to a report status change

## Roles

- **Citizen** — signs in via EGov, verifies identity via eVerify, submits reports, gets notified via eMessage
- **Responder** — reviews reports on `/dashboard`, updates status (this update is what triggers the eMessage notification)
- **Admin** — manages accounts and roles

## Notes

- No map, no AI photo validation, no Firebase — all removed from the earlier PinPoint iteration this project is based on.
- API credentials for EGov/eVerify/eMessage are still pending from organizers; everything is stubbed until then.
