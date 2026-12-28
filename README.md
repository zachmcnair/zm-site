# Zach McNair

Zach McNair's personal site is built with Next.js and deployed on Vercel at [zachmcnair.com](https://zachmcnair.com).

## Local setup

1. Install dependencies with `pnpm install`.
2. Copy the environment file with `cp .env.example .env.local`.
3. Get a [Last.fm API key](https://www.last.fm/api/account/create) and set `LASTFM_API_KEY` in `.env.local`.
4. Run `pnpm dev` to start the development server.

To show your own listening history, change the username in `app/api/lastfm/route.ts`.
