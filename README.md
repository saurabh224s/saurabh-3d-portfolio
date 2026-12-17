# Saurabh Ingale — 3D Developer Portfolio

A dark, cinematic portfolio built with Next.js 14, TypeScript, React Three Fiber, Three.js, Framer Motion, GSAP-ready architecture, and Tailwind CSS. The visual language uses original procedural 3D geometry, CSS-generated project artwork, electric blue/purple light, and restrained editorial typography.

## Run locally

- Node.js 18.17+
- `npm install`
- Copy `.env.example` to `.env.local` and configure Resend to enable email delivery.
- `npm run dev`

## Contact delivery

The form posts to `/api/contact`, validates input with Zod, and sends through Resend. Configure `RESEND_API_KEY`, `CONTACT_EMAIL`, and a verified `RESEND_FROM_EMAIL`. Without these values, the endpoint returns a clear configuration message and the page provides a direct email fallback.

## Personalize before launch

- Review `lib/content.ts` and add verified education details and any formal employment/internship history. No unverified qualifications are presented as facts.
- Replace the project descriptions or add screenshots/demos as desired.
- Update the canonical URL in `app/layout.tsx` if your final domain differs.

## Checks & deployment

`npm run typecheck` and `npm run build` are the local verification commands. Import this repository into Vercel; framework preset: Next.js. Add the three Resend environment variables in Project Settings → Environment Variables before enabling contact email. The app is designed for Vercel Node.js runtime and requires no custom server.

## Project sources

- [SpaceApp](https://github.com/saurabh224s/spaceapp)
- [HELPDESK.AI](https://github.com/saurabh224s/HELPDESK.AI)
- [SearchBrief AI](https://github.com/saurabh224s/searchbrief-ai)
- [AgentOrchestration](https://github.com/saurabh224s/AgentOrchestration)
- [DevConnect](https://github.com/saurabh224s/devconnect)

© Saurabh Ingale
