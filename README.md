# YouText AI

Premium dark-luxury SaaS landing + secure API scaffold on **Next.js 14 App Router**, **TypeScript**, and **Tailwind CSS**.

## Requirements
- Node.js 18.18+
- npm 9+

## Quick start
1. Copy environment file:
   ```bash
   cp .env.example .env.local
   ```
2. Set your key in `.env.local`:
   ```env
   OPENAI_API_KEY=...
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run development server:
   ```bash
   npm run dev
   ```
5. Production build:
   ```bash
   npm run build
   npm run start
   ```

## Scripts
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript check

## Deployment

### Vercel
1. Import repository in Vercel.
2. Set environment variable:
   - `OPENAI_API_KEY`
3. Build command: `npm run build`
4. Output handled automatically by Next.js.

### Railway
1. Create a new project from this repo.
2. Add variable in Railway service:
   - `OPENAI_API_KEY`
3. Use default build/start commands:
   - Build: `npm run build`
   - Start: `npm run start`
4. Ensure Node runtime is 18.18+.

## Security notes
- API key is read only from `process.env.OPENAI_API_KEY`.
- Input for `/api/analyze` is validated with `zod`.
- API route enforces method handling and request timeout.
- `poweredByHeader` is disabled in Next config.
