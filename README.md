# Valentino Hose — Portfolio

Official Next.js 16 portfolio of **Valentino Hose** (Informatics Engineering Undergraduate, Full-Stack Web Developer & Data Analyst).

## Project Structure & Asset Organization

All media and structured data are self-contained inside this project directory so it can be deployed directly without external file dependencies:

- `public/images/` — Portrait photos (`Foto-Diri-Hose.jpg`, `Foto-Diri-Hose-2.jpg`)
- `public/images/credentials/` — Event photos and verified certificates
- `public/videos/projects/` — Compressed MP4 project demo videos
- `public/robots.txt` — Search engine crawler policy
- `src/app/fonts/` — Self-hosted `Inter` and `JetBrains Mono` variable `.woff2` fonts (offline-safe builds)
- `src/data/profile.ts` — Profile bio, metrics, experience timeline, certifications, and education
- `src/data/projects.ts` — Project showcase data and Lift Pintar DFSA simulation data
- `src/data/translations.ts` — Bilingual UI copy (`en` and `id`)

> **Note:** Keep raw archives/large source files (such as `../datadirihose/`) outside this repository so deployments stay fast and within free hosting limits.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build Commands

- **Standard Next.js production build** (for Vercel, Netlify, Node.js):
  ```bash
  npm run build
  ```
- **Static HTML export build** (generates `out/` for Cloudflare Pages, GitHub Pages, cPanel):
  ```bash
  npm run build:static
  ```

## Deployment Guide

### Option 1: Vercel (Recommended for Next.js)
1. Push this `valentino-portfolio` folder to a GitHub repository.
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Add environment variable `NEXT_PUBLIC_SITE_URL=https://your-custom-domain.com` (see `.env.example`).
4. Deploy and attach your custom domain in **Project Settings → Domains**.

### Option 2: Cloudflare Pages (Unlimited Bandwidth Static Hosting)
1. Push this `valentino-portfolio` folder to GitHub.
2. Create a Pages project in Cloudflare Dashboard connected to your repo.
3. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variables:**
     - `NEXT_STATIC_EXPORT=true`
     - `NEXT_PUBLIC_SITE_URL=https://your-custom-domain.com`
4. Attach your custom domain under **Custom domains** for free automatic HTTPS.
