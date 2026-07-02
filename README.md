# Career Companion

AI career companion for college students. **Phase 1: static UI only** — mock data, no AI, no database, no backend.

## Tech
- Next.js 14 (App Router) + React
- TypeScript
- Tailwind CSS

## Screens (all static, mock data)
1. Quick Start — `/`
2. Profile Analysis — `/profile-analysis`
3. Dashboard — `/dashboard`
4. Opportunity Finder — `/opportunities`
5. Opportunity Detail / Fit — `/opportunities/[id]`
6. ATS Resume Builder — `/resume`
7. Course Generator — `/course`
8. Mock Interview — `/interview`
9. Progress — `/progress`

## Run locally / in Replit
```bash
npm install
npm run dev
```
Open the web preview (Replit auto-forwards port 3000).

## Mock data
All screen content lives in [`src/lib/mock-data.ts`](src/lib/mock-data.ts).

## Not included yet (future phases)
Profile form, database, AI analysis, resume/course/interview generation, auth.
