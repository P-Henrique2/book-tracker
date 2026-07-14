# BookTrack

Track books you want to read, books you're currently reading, and books you've
finished — with optional public sharing per book and per review.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** — custom design tokens, light/dark mode
- **PostgreSQL** + **Prisma**
- **Auth.js (NextAuth v5)** — email/password (credentials) + Google + GitHub OAuth
- **Google Books API** for book search, with manual entry as a fallback
- Deployed on **Vercel**

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Fill in:
   - `DATABASE_URL` — a Postgres connection string. [Neon](https://neon.tech) or
     [Supabase](https://supabase.com) (using only their Postgres instance, not their
     Auth/BaaS layer) both have generous free tiers.
   - `AUTH_SECRET` — generate with `npx auth secret`.
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — from the
     [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
     Set the OAuth redirect URI to `http://localhost:3000/api/auth/callback/google`
     for local dev.
   - `GITHUB_ID` / `GITHUB_SECRET` — from
     [GitHub OAuth Apps](https://github.com/settings/developers). Callback URL:
     `http://localhost:3000/api/auth/callback/github`.
   - `GOOGLE_BOOKS_API_KEY` — optional, raises the search rate limit. The app
     works without it for light use.

3. **Set up the database**

   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

4. **Run the dev server**

   ```bash
   npm run dev
   ```

   Visit `http://localhost:3000`.

## Architecture notes

- **Book vs. BookEntry vs. Review**: `Book` is shared, deduplicated metadata
  (title, author, cover). `BookEntry` is a user's personal relationship to a
  book — their status (want to read / reading / read) and whether it's public.
  `Review` is optional, attached 1:1 to a `BookEntry`, and **inherits that
  entry's visibility** rather than having its own toggle (see decision log
  below).
- **Route groups**: `(public)` holds the landing page and public profile
  pages (`/u/[username]`, `/u/[username]/list`, `/u/[username]/review/[id]`) —
  viewable without an account. `(auth)` holds login/register. `(dashboard)`
  is gated by a server-side session check in its layout and redirects to
  `/login` if unauthenticated.
- **Server actions** (`app/actions/`) handle all writes — adding books,
  changing status, toggling visibility, saving reviews, deleting entries,
  and account deletion. The one exception is book *search*, which is a real
  API route (`/api/books/search`) because it's called from a client
  component via `fetch`, and keeping the Google Books key server-side matters.

## Decisions baked into this build

These were explicit product decisions made before writing any code, not
default assumptions — noting them here so they're not mistaken for oversights:

- Reviews don't have an independent public/private toggle; they inherit
  their `BookEntry`'s visibility.
- No data export on account deletion — deletion is immediate and permanent.
- No automated test suite in v1.
- A private profile shows an explicit "This profile is private" state
  rather than a 404.

## Known environment caveat

This repo was scaffolded in a sandboxed container without access to
`binaries.prisma.sh`, so `npx prisma generate` could not be run here and the
Prisma Client types were not verified end-to-end in this environment. Run
`npx prisma generate` (and `prisma migrate dev`) as your first step locally —
standard local/CI/Vercel environments have no such restriction. Everything
else (ESLint, all non-Prisma-dependent TypeScript) has been checked clean.

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it into Vercel.
3. Add the same environment variables from `.env.local` in the Vercel
   project settings.
4. Update OAuth redirect URIs in Google/GitHub to your production domain.
5. Vercel runs `prisma generate && next build` automatically (see
   `package.json`'s `build` script) — no extra build config needed.
