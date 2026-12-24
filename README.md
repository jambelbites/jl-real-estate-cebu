# John Loyd Cañete — Real Estate

A personal real estate landing page for John Loyd Cañete, affiliated with Filipino Homes in Cebu, Philippines. Built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

Use Node.js 20.9 or newer and npm:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To create and run a production build:

```bash
npm run lint
npm run build
npm run start
```

## Update the site content

- Edit `data/properties.ts` to add or change property listings and `public/images/` to update their photos. The three current listings use details supplied by the agent; reconfirm pricing and availability before publishing. Use `status: "sold"` only for a verified sale. The sold filter is intentionally empty until a verified sale is added.
- Add genuine, permission-approved reviews to `data/testimonials.ts`; until then the About section displays a labeled placeholder.
- Edit `data/site.ts` to configure phone, email, Facebook, Messenger, and WhatsApp links. Use a phone number for `phone`, an email address for `email`, and full `https://` URLs for social links. Empty values are intentionally presented as not configured.
- The About section portrait is served from `public/images/agent-portrait.jpg`. Replace it with the approved agent portrait as needed.
- The inquiry form sends validated submissions to `jl.realestate.cebu@gmail.com` through Gmail SMTP using Nodemailer. For local development, copy `.env.example` to `.env.local`, set `GMAIL_USER` to the sending Gmail account and `GMAIL_APP_PASSWORD` to its Google App Password, then restart the dev server. Create the app password in the Google Account's Security settings after enabling 2-Step Verification. Never commit `.env.local` or share the app password. The form only shows a success message after Gmail accepts the message; delivery failures are reported to the visitor.

Current listings are presented from details supplied by the agent. Pricing, availability, and specifications may change and should be confirmed directly. No sold properties or client reviews are claimed.

## Deploy

### Vercel

Import this project folder into Vercel. The Next.js framework, build command, and output are detected automatically. Use `npm run build` as the production build command. Add `GMAIL_USER` and `GMAIL_APP_PASSWORD` under Project Settings → Environment Variables. Set `NEXT_PUBLIC_SITE_URL` to the deployed canonical URL when using a custom domain; preview deployments use Vercel's deployment URL.

### GitHub

The project is ready to commit and push to GitHub. Keep the generated `.next` output and `node_modules` untracked (the project `.gitignore` already excludes build output and dependencies).

The original static HTML assets remain in `assets/` for reference; the Next.js application is the deployable site.
