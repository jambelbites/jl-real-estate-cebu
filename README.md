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

- Edit `data/properties.ts` to add or change property listings. Replace each sample image and placeholder detail with verified information. Set `isPlaceholder` to `false` only when the listing is ready to publish, and use `status: "sold"` only for a verified sale. The sold filter is intentionally empty until a verified sale is added.
- Add genuine, permission-approved reviews to `data/testimonials.ts`; until then the About section displays a labeled placeholder.
- Edit `data/site.ts` to configure phone, email, Facebook, Messenger, and WhatsApp links. Use a phone number for `phone`, an email address for `email`, and full `https://` URLs for social links. Empty values are intentionally presented as not configured.
- Replace the portrait placeholder at `public/images/agent-portrait-placeholder.png` with an approved portrait before launch.
- The inquiry form validates in the browser and opens a prepared email draft only when `contact.email` is configured. It does not send or store submissions; connect a form service or backend if direct submission is required.

All current property cards and imagery are explicitly marked as placeholders. They are not real listings, prices, client reviews, or recorded sales.

## Deploy

### Vercel

Import this project folder into Vercel. The Next.js framework, build command, and output are detected automatically. Use `npm run build` as the production build command. Set `NEXT_PUBLIC_SITE_URL` to the deployed canonical URL when using a custom domain; preview deployments use Vercel's deployment URL.

### GitHub

The project is ready to commit and push to GitHub. Keep the generated `.next` output and `node_modules` untracked (the project `.gitignore` already excludes build output and dependencies).

The original static HTML assets remain in `assets/` for reference; the Next.js application is the deployable site.
