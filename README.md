# NextFolio — 3D Animated Shopify Developer Portfolio

A modern, responsive, **3D animated personal portfolio** for **Abhishek Gautam**, an end-to-end **Shopify Developer & Analytics Specialist** building high-converting custom storefronts, performance optimizations, GA4 tracking, Shopify Customer Events, and Web Pixels.

![Next.js](https://img.shields.io/badge/Next.js-15.2-000000?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL_3D-000000?style=flat-square&logo=three.js)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat-square&logo=framer&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

---

## ✨ Key Features

- **Interactive WebGL 3D Hero (`HeroScene3D`)** — Real-time Three.js scene with a faceted icosahedron core, wireframe shell, counter-rotating gyroscope rings, floating geometric primitives, and a parallax particle field that adapts live to light/dark themes, mouse movement, and scroll depth.
- **3D Orbital Portrait Stage (`ProfileOrbit3D`)** — Cursor-tilted 3D portrait frame with orbital rings and floating specialty badges on desktop, gracefully adapting into a compact, zero-overflow 2×2 badge layout on mobile.
- **Global Motion-Graphics Chrome (`MotionGraphicsShell`)** — Top spring-smoothed scroll progress bar and subtle desktop cursor-following ambient spotlight.
- **Physics-Smoothed 3D Tilt Cards (`TiltCard3D`)** — Perspective tilt with radial specular glare on hover-capable desktop devices, automatically switching to lightweight press feedback on touch devices for smooth 60fps scrolling.
- **Scroll-Spy Navigation** — Sticky glassmorphic navbar with animated active-section pill tracking (`layoutId`) and mobile slide-over drawer.
- **Full-Service Shopify Positioning** — Dedicated sections showcasing end-to-end capabilities including custom Liquid themes, Figma-to-Shopify builds, app replacements, speed optimization, **GA4 & GTM analytics**, **Shopify Customer Events & Web Pixels API**, integrations, SEO/CRO, and ongoing support.
- **Kinetic Tech Marquee** — Infinite horizontal specialty ticker that pauses on hover.
- **Animated Career Timeline** — Scroll-drawn glowing timeline rail displaying experience newest-first with a pulsing **Current** badge.
- **Interactive Portfolio Showcase** — Responsive project grid with hover previews and detailed modal popups linking to live Shopify storefronts.
- **Dual Light & Dark Themes** — Warm earthy terracotta/cream light mode paired with a sleek purple/pink/orange dark mode, powered by `next-themes`.
- **Client-Friendly Contact UX** — One-click copy buttons for email and phone with toast feedback, plus direct LinkedIn and WhatsApp links.
- **SEO & Social Ready** — Configured with OpenGraph, Twitter Card metadata, targeted keywords, theme colors, modern `AVIF`/`WebP` image formats, and JSON-LD `Person` schema.
- **Mobile-First & Accessible** — Overflow-safe (`overflow-x: clip`) layouts, mobile-safe vertical reveal animations, capped mobile WebGL DPR/particle count, `IntersectionObserver` offscreen pause, and full `prefers-reduced-motion` support.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js 15.2 (App Router, Turbopack), React 18, TypeScript 5 |
| **3D & Animation** | Three.js, Framer Motion 11 |
| **Styling & UI** | Tailwind CSS 3.4, shadcn/ui (Radix UI), Lucide Icons, `next-themes` |
| **Forms & Utilities** | React Hook Form, Zod, `clsx`, `tailwind-merge` |

---

## 📁 Project Structure

```text
NextFolio/
├── public/
│   ├── portfolio-images/       # Storefront showcase screenshots
│   └── Profile/                # Profile imagery
├── src/
│   ├── app/
│   │   ├── about/              # Redirects to /#about
│   │   ├── contact/            # Redirects to /#contact
│   │   ├── portfolio/          # Redirects to /#portfolio
│   │   ├── globals.css         # Theme tokens, motion utilities & keyframes
│   │   ├── layout.tsx          # Root layout, SEO metadata, JSON-LD & shell
│   │   └── page.tsx            # Single-page portfolio composition
│   ├── components/
│   │   ├── layout/             # Navbar, Footer, ThemeToggleButton
│   │   ├── motion/             # MotionGraphicsShell, ProfileOrbit3D, TechMarquee, TiltCard3D
│   │   ├── portfolio/          # PortfolioCard, PortfolioGrid, ProjectPopup
│   │   ├── sections/           # Hero, About, Services, Experience, Contact
│   │   ├── three/              # HeroScene3D (Three.js WebGL scene)
│   │   ├── ui/                 # Reusable shadcn/ui primitives
│   │   ├── AnimatedWrapper.tsx # Responsive scroll-reveal animation wrapper
│   │   └── ThemeProvider.tsx   # Light/dark theme provider
│   ├── hooks/                  # Custom hooks (use-mobile, use-toast)
│   └── lib/
│       ├── constants.ts        # Centralized portfolio content, skills & experience
│       └── utils.ts            # Classname merge helper
├── next.config.ts              # Next.js configuration (AVIF/WebP images)
├── tailwind.config.ts          # Tailwind design tokens & animations
└── tsconfig.json               # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 18` (tested on Node `22`)
- **npm** `>= 9`

### Installation

```bash
# Clone the repository (staging-dev branch for active development)
git clone -b staging-dev https://github.com/AbhishekGautam0/NextFolio.git
cd NextFolio

# Install dependencies
npm install
```

### Local Development

```bash
npm run dev
```

The development server runs on **http://localhost:9002** (`next dev --turbopack -p 9002`).

> To preview on another port: `npm run dev -- -p 9003`

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Turbopack dev server on port `9002` |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

---

## 🎨 Customization

All portfolio content is centralized in **`src/lib/constants.ts`**:

- `NAV_ITEMS` — Header/footer navigation links
- `PROJECTS_DATA` — Featured Shopify projects, tech tags, descriptions, screenshots, and live URLs
- `SKILLS_DATA` — Technical skills grid (including GA4, Customer Events & Web Pixels)
- `EXPERIENCE_DATA` — Career timeline entries *(automatically rendered newest-first with a `Current` badge on entries containing `Present`)*
- `CONTACT_INFO` & `SOCIAL_LINKS` — Email, phone, location, LinkedIn, and WhatsApp
- `SITE_TITLE` & `SITE_DESCRIPTION` — SEO and metadata defaults

Service offerings can be updated inside **`src/components/sections/ServicesSection.tsx`**.

---

## 🌿 Git Workflow

- **`staging-dev`** — Active development and preview branch
- **`master`** — Production branch (merged from `staging-dev` once verified)

---

## 📬 Connect

- **LinkedIn:** [linkedin.com/in/abhishek-gautam-dev25](https://linkedin.com/in/abhishek-gautam-dev25)
- **Email:** [aabhishek.gautamm@gmail.com](mailto:aabhishek.gautamm@gmail.com)
- **Location:** Indore, Madhya Pradesh, India

---

## 📄 License

This project is open for viewing as a personal portfolio. Please reach out before reusing personal assets, branding, or project screenshots.
