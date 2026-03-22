<div align="center">
<img width="1200" height="475" alt="ARPIO Architects project cover" src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80" />
</div>

# ARPIO Architects — Portfolio Website Case Study

Modern, editorial-style architecture portfolio built to communicate premium brand positioning, project credibility, and clear conversion paths.

**Type:** Digital brand and lead-generation platform  
**Role:** Strategy, UX/UI direction, frontend implementation, deployment hardening  
**Status:** Production-ready (CI + Vercel-ready)

---

## 1) Executive Summary

This project turns a traditional “brochure” architecture website into a conversion-aware digital portfolio that:

- Elevates perceived brand value with a premium, editorial presentation
- Improves buyer confidence through consistent trust cues and cleaner information design
- Increases portfolio engagement with clearer project-to-project navigation
- Reduces operational risk through deployment-safe engineering defaults

**Client value:** stronger first impressions, clearer service credibility, and a more reliable path from visitor to inquiry.

---

## 2) Problem Context

The original direction had strong visuals but typical portfolio risks:

- Inconsistent brand language across pages
- Weak cross-page content consistency (contact details and legacy claims)
- Project-browsing drop-off at detail-page boundaries
- Deployment pitfalls for SPA routing and environment handling

These issues impact conversion quality, trust, and delivery confidence.

---

## 3) Solution Overview

I approached this as a product and engineering problem, not just a UI polish task:

- **Narrative UX:** structured pages to guide users from credibility → work → inquiry
- **Design System Consistency:** aligned visual rhythm and color behavior across key pages
- **Navigation Depth:** upgraded project-detail handoff with a richer “Next Project” section
- **Operational Readiness:** added CI, deployment rewrites, and safer config defaults

This balance ensures the site is both **client-facing premium** and **operationally dependable**.

---

## 4) Project Overview

**ARPIO Architects** is a multi-page React web experience for an architecture studio based in Casablanca.  
The site is designed to:

- Present high-end projects with strong visual storytelling
- Build trust through expertise, awards, and process narratives
- Convert visitors into inbound leads via focused CTAs and contact flow

Core routes:

- Home
- About
- Projects (with filtering)
- Project Detail (dynamic route)
- Strategic Consulting
- Awards
- Contact
- 404 Not Found

---

## 5) Product Goals

### Business Goals
- Position the studio as premium and credible
- Showcase work quality and domain depth
- Drive consultation/contact requests
- Improve trust at every decision point (about, awards, case studies, contact)

### User Goals
- Quickly understand who ARPIO is and what they do
- Explore selected projects by category
- Read project context (challenge, approach, outcomes)
- Contact the team with minimal friction

### Delivery Goals
- Ensure production reliability with CI and deployment-safe routing
- Keep content governance maintainable through centralized metadata

---

## 6) My Approach

### Information Architecture
- Built a clean top-level navigation with clear service-oriented labels
- Structured project browsing in two levels: list view + deep detail page
- Added persistent trust signals across pages (awards, partners, studio positioning)

### Visual Direction
- Adopted a minimalist black/white/slate palette with restrained accent usage
- Used strong typographic hierarchy and whitespace to create an editorial tone
- Balanced motion and readability with subtle transition patterns

### Conversion Strategy
- Repeated high-intent CTA placements in key sections
- Improved “Next Project” to encourage deeper portfolio exploration
- Made contact interaction practical and credible (consistent contact data + submit feedback)

---

## 7) Key UX / Engineering Decisions

### Routing & Navigation
- React Router with animated route transitions
- Scroll reset on route change for consistent reading flow
- SPA fallback support for production deployment

### Project Browsing Experience
- Category filtering on the Projects page
- Dynamic project pages via route params (`/projects/:id`)
- Enhanced “Next Project” section with image preview + metadata for better navigation momentum

### Content Consistency
- Centralized studio metadata (`src/data/site.ts`) for reusable contact and brand details
- Reduced hardcoded contact inconsistencies across footer/contact/consulting sections
- Replaced stale static legacy-year claims with computed values

### Deployment Safety
- Added `vercel.json` SPA rewrites
- Removed risky client-side secret injection from Vite build config
- Added GitHub Actions CI for type-check + build on push/PR

---

## 8) Implementation Highlights

### Content & Trust System
- Centralized reusable studio metadata in `src/data/site.ts`
- Unified contact data usage across footer/contact/consulting contexts
- Converted static “years of legacy” copy to computed values

**Why this matters for clients:** consistent details increase credibility and reduce friction during lead qualification.

### Interaction Quality
- Improved “Next Project” block on project detail with richer preview, metadata, and CTA hierarchy
- Preserved smooth route transitions and scroll reset behavior for editorial reading flow

**Why this matters for clients:** stronger content continuity keeps users engaged longer with high-value project proof.

### Deployment Engineering
- Added SPA rewrite support via `vercel.json`
- Added CI pipeline in `.github/workflows/ci.yml` for `lint` + `build`
- Ensured local and production build parity with Vite static output (`dist`)

**Why this matters for clients:** lowers go-live risk and supports predictable delivery timelines.

---

## 9) Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Routing:** React Router
- **Styling:** Tailwind CSS v4
- **Motion:** Motion (`motion/react`)
- **Icons:** Lucide React
- **CI:** GitHub Actions
- **Hosting target:** Vercel

---

## 10) Outcomes

### Business Outcomes (Qualitative)
- Stronger perceived brand cohesion across the full journey
- Clearer project-to-project exploration path
- Higher implementation credibility for stakeholders (not just visuals)
- Improved trust posture through consistent contact and authority signals

### Delivery Outcomes
- Build reliability with CI coverage on pushes/PRs
- Safer deployment defaults for SPA hosting
- Cleaner handoff path from local dev to hosted production
- Reduced regression risk during future content and page updates

---

## 11) Why Clients Can Trust This Delivery

- Business-aware product thinking (not just visual execution)
- Consistent brand and trust communication across key buyer journeys
- Production-minded engineering decisions that reduce deployment risk
- End-to-end ownership from strategy to implementation to go-live readiness

---

## 12) Future Enhancements

- Connect contact form to backend/email service (e.g., serverless function + provider)
- Add CMS integration for project content management
- Add SEO metadata per route (Open Graph, structured data)
- Add performance/image optimization pipeline for large media assets

---

## 13) Run Locally

**Prerequisites:** Node.js 20+

1. Install dependencies:
   `npm install`
2. (Optional) Configure local environment variables in `.env.local`
3. Start dev server:
   `npm run dev`

---

## 14) Publish to GitHub

1. Create a new empty repository on GitHub.
2. In this project folder, run:
   - `git init`
   - `git add .`
   - `git commit -m "Initial commit"`
   - `git branch -M main`
   - `git remote add origin <YOUR_GITHUB_REPO_URL>`
   - `git push -u origin main`
3. Verify CI passes in the **Actions** tab.

This repo includes `.github/workflows/ci.yml` to run:
- `npm run lint`
- `npm run build`

---

## 15) Deploy to Vercel

1. Import the repository in Vercel.
2. Use:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Add required environment variables in Vercel Project Settings.

`vercel.json` is included to ensure SPA routes (like `/projects/villa-zevaco`) resolve correctly on refresh.

---

## 16) Deployment Checklist

- `npm run build` passes locally
- `.env.local` is not committed
- Required environment variables are set in hosting platform
- Main branch CI status is green
