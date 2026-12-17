# Saurabh Ingale — 3D Developer Portfolio

A dark, cinematic portfolio built with Next.js 16, React 19, TypeScript, React Three Fiber 9, Three.js, Framer Motion, GSAP, and Tailwind CSS. Original procedural 3D geometry and CSS-built project artwork create an electric blue/purple visual identity.

## Run locally

- Node.js 20.9+
- `npm install`
- `npm run dev`

## Contact delivery

The form posts to `/api/contact`, validates input with Zod, and sends through Resend. Copy `.env.example` to `.env.local` and configure `RESEND_API_KEY`, `CONTACT_EMAIL`, and a verified `RESEND_FROM_EMAIL`. Without these values, the endpoint returns a clear configuration message and the page provides a direct email fallback.

## Verification

- `npm run typecheck`
- `npm run build`
- `npm audit`

A GitHub Actions workflow runs type-checking and a production build on pushes and pull requests to `main`.

## Personalize before launch

- Review `lib/content.ts` and add verified education details and formal employment/internship history. No unverified qualifications are presented as facts.
- Replace project descriptions or add screenshots/demos as desired.
- Update the canonical URL in `app/layout.tsx` if your final domain differs.

## Vercel

Import the repository into Vercel with the Next.js framework preset. The root directory is the repository root. Add the three Resend environment variables to Vercel's Production, Preview, and Development environments before enabling contact email.

## Project sources

- [SpaceApp](https://github.com/saurabh224s/spaceapp)
- [HELPDESK.AI](https://github.com/saurabh224s/HELPDESK.AI)
- [SearchBrief AI](https://github.com/saurabh224s/searchbrief-ai)
- [AgentOrchestration](https://github.com/saurabh224s/AgentOrchestration)
- [DevConnect](https://github.com/saurabh224s/devconnect)

© Saurabh Ingale
