# Uzair — Portfolio

Personal portfolio site for **Uzair**, a Full Stack Web Developer based in Lahore, Pakistan, moving toward AI application engineering.

Single-page site built on the `index-16` demo of the [GSAP_Portfolio](https://github.com/Talhaahmd/GSAP_Portfolio) template — all GSAP animations, scroll behavior, and visual design are preserved; only the content was replaced.

## Stack

- **Vite 6** + **React 19** + **TypeScript**
- **GSAP** (ScrollTrigger, ScrollSmoother, SplitText via `gsap-trial`) — dynamically imported
- **React Router** v6 (SPA), Swiper, Bootstrap utilities
- No backend; static site deployable anywhere

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # vite build → dist/
npm run preview  # serve the production build
```

## Project layout

```
src/
├── config/site.ts              ← ALL personal info lives here (edit me first)
├── App.tsx                     ← routes: /, /index-16, /index-dark, 404
├── layouts/MainLayout.tsx      ← Header1 + Topbar + Footer1 + SideBar + PopupSearch
├── pages/
│   ├── Home16Page.tsx          ← the single page (composes the sections below)
│   └── NotFoundPage.tsx
└── shared/
    ├── sections/index-4/       ← hero (S1), skills (S2), experience (S3),
    │                             projects+about (S4) — edit section copy here
    ├── header/, footer/, sidebar/, MainMenu.tsx, PopupSearch.tsx
    ├── effects/                ← GlobalEffects mounts all GSAP animation hooks
    └── utils/scrollTo.ts       ← anchorClickHandler (ScrollSmoother-aware anchors)

public/assets/                  ← images, fonts, css, dynamically-loaded scripts
```

## Content map

| Section | File | Content |
|---|---|---|
| Hero | `src/shared/sections/index-4/Section1.tsx` | name, role, headline, CTA tags |
| Skills | `src/shared/sections/index-4/Section2.tsx` | 4 skill-domain cards |
| Experience | `src/shared/sections/index-4/Section3.tsx` | 3 jobs + education |
| Projects + About | `src/shared/sections/index-4/Section4.tsx` | project cards + bio |
| Contact/footer | `src/shared/footer/Footer1.tsx` | email + socials (id="contact") |
| Nav | `src/shared/MainMenu.tsx` | anchor links (#about, #skills, …) |

## Placeholders to fill in

All in **`src/config/site.ts`** unless noted:

- [ ] `email` — currently `YOUR_EMAIL`
- [ ] `linkedin` — currently `YOUR_LINKEDIN_URL`
- [ ] `github` — currently `YOUR_GITHUB_URL`
- [ ] `public/assets/imgs/placeholder/avatar.svg` — replace with a real photo
- [ ] `project-card.svg` / `project-wide.svg` / `hero-card.svg` — replace with real project shots, or keep
- [ ] `public/assets/favicon.svg` — initials favicon; swap for a custom one if desired
- [ ] Project "Case study" links in `Section4.tsx` — currently `#`

## Deployment (Vercel)

1. Push the repo to GitHub.
2. In Vercel: **Add New → Project → Import** the repo. Framework preset **Vite** is auto-detected; build `npm run build`, output `dist/`.
3. `vercel.json` already rewrites all paths to `/index.html` for the SPA — no extra config needed.

## Attribution

Built on the [GSAP_Portfolio](https://github.com/Talhaahmd/GSAP_Portfolio) template by Talhaahmd (the "Orisa/Klarus" demos). Original design, layout, and animation work belong to the template author; content has been fully replaced.
