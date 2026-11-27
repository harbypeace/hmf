# Design Document: SEO Enhancement, Custom Illustrations & Vercel Deployment

**Date:** 2026-11-16  
**Project:** Harbi Al-Muntasir Foundation Portal (HMF)  
**Target Domain:** `https://hmf-yem.com`  
**Status:** Pending Approval  

---

## 1. Intent & Purpose
The goal is to prepare the Harbi Al-Muntasir Foundation for Information Technology & Artificial Intelligence (HMF) portal for public production release by:
1. Implementing a comprehensive, high-standard SEO suite tailored to `https://hmf-yem.com` with full bilingual indexing support (Arabic and English).
2. Creating bespoke modern vector illustrations and elevated iconography that give the site a cutting-edge technological and institutional appearance.
3. Establishing production-ready Vercel deployment configuration and deploying the site live.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **SEO & Discoverability:**
  - Create `public/robots.txt` and `public/sitemap.xml` pointing to `https://hmf-yem.com`.
  - Implement standard Open Graph, Twitter Card (`summary_large_image`), canonical link, favicon tags, and bilingual alternate tags in `index.html`.
  - Add schema.org JSON-LD structured data (`Organization`, `WebSite`, `ProfessionalService`) with bilingual details, founder info, phone (`+967 774 295 971`), and address in Yemen.
  - Add dynamic document `<title>` and `<meta name="description">` sync in React when switching language (AR / EN).
- **Illustrations & Iconography:**
  - Create responsive, high-tech SVG illustrations for key areas:
    - **Hero Tech Visual:** An intricate AI and cloud network topology illustration with animated ambient glow.
    - **Tender Platform Architecture Visual:** An interactive/clear visual depicting electronic bidding, audit trail, and institutional procurement flow.
    - **E-Commerce & Automation Engine Visual:** Visual representation of automated store syncing, inventory, and payment channels.
  - Enhance capability cards, process badges, and tech stack items with glowing accent frames and crisp dual-tone vector icons.
- **Vercel Deployment:**
  - Create `vercel.json` with single-page application routing rules (`rewrites`) and caching headers for static assets.
  - Install dependencies (`npm install`) and verify clean TypeScript and Vite production builds.
  - Deploy to Vercel and verify live availability.

### Non-Goals
- Migrating framework to Next.js or Astro (unnecessary overhead for a high-performing landing portal).
- Modifying backend server logic or external API integrations outside the portal scope.

### Anti-Goals
- Adding heavy uncompressed raster images that degrade Core Web Vitals (LCP, FID, CLS).
- Breaking existing layout responsiveness, RTL support, or motion animations.

---

## 3. Approaches Considered

1. **Approach 1: High-Performance SPA SEO + Native Responsive SVG Tech Illustrations (Selected)**
   - *Description:* Retain the Vite + React 19 architecture; embed comprehensive static meta, JSON-LD, sitemap, and robots for search engine crawlers; craft inline SVG vector illustrations for instant rendering; configure Vercel SPA routing.
   - *Trade-offs:* Rapid execution, zero performance penalty, crisp vector graphics on all screen densities, fully indexable by modern crawlers.
2. **Approach 2: Full Static Site Generation (SSG) Migration (Astro / Next.js) (Rejected)**
   - *Description:* Rewrite the portal into a multi-page framework to generate separate HTML pages per route/locale.
   - *Trade-offs:* High migration cost, risk of breaking complex UI components and animations, unnecessary for single-page corporate portal.

---

## 4. Key Decisions & Specifications

- **Domain:** `https://hmf-yem.com` (Cloudflare-managed).
- **Favicon & Web App Manifest:** Clean link tags and web app manifest in `public/site.webmanifest` with theme color `#0B1933`.
- **JSON-LD Schema Details:**
  - `@type`: `ProfessionalService`, `Organization`, `WebSite`
  - Name: `Harbi Al-Muntasir Foundation for Information Technology & Artificial Intelligence` / `مؤسسة حربي المنتصر لتقنية المعلومات والذكاء الاصطناعي`
  - URL: `https://hmf-yem.com`
  - Telephone: `+967 774 295 971`
  - Contact: `halmontaser1@gmail.com`
  - Area Served: `Republic of Yemen` / `الجمهورية اليمنية`
- **Illustrations:** Modern dark-tech blueprint/cybernetic aesthetic in SVG utilizing palette colors (`#0B1933`, `#0284c7`, `#38bdf8`, `#6366f1`).
