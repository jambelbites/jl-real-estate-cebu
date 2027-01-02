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

- Edit `data/properties.ts` to add or change property listings and `public/images/` to update their photos. `locationArea` supplies the city or area used by the location filter. `listedAt` records when a listing was first added to this site (not necessarily when its original advertisement was posted); listings are sorted newest-first, with pinned listings remaining prioritized. The listings initially show six matches, with an option to expand or collapse the full result set. Listing details are supplied by the agent; reconfirm pricing and availability before publishing.
- Add genuine, permission-approved reviews to `data/testimonials.ts`; until then the About section displays a labeled placeholder.
- Edit `data/site.ts` to configure phone, email, Facebook, Messenger, and WhatsApp links. Use a phone number for `phone`, an email address for `email`, and full `https://` URLs for social links. Empty values are intentionally presented as not configured.
- The About section portrait is served from `public/images/agent-portrait.jpg`. Replace it with the approved agent portrait as needed.
- The inquiry form validates its fields, then opens an email draft addressed to `jl.realestate.cebu@gmail.com` in the visitor's email app. The visitor must review and send the draft; no Gmail App Password or server email configuration is needed, and the website does not claim the email has been sent.

Current listings are presented from details supplied by the agent. Pricing, availability, and specifications may change and should be confirmed directly. Client reviews remain placeholders until genuine, permission-approved reviews are supplied.

## Deploy

### Vercel

Import this project folder into Vercel. The Next.js framework, build command, and output are detected automatically. Use `npm run build` as the production build command. No email credentials or environment variables are required. Set `NEXT_PUBLIC_SITE_URL` to the deployed canonical URL when using a custom domain; preview deployments use Vercel's deployment URL.

### GitHub

The project is ready to commit and push to GitHub. Keep the generated `.next` output and `node_modules` untracked (the project `.gitignore` already excludes build output and dependencies).

The original static HTML assets remain in `assets/` for reference; the Next.js application is the deployable site.
