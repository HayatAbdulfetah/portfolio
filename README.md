# Hayat Abdulfetah — Personal Developer Portfolio

A modern personal developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Editorial & Developer-Focused Design**: Jewel Teal, Terracotta Coral & Warm Sand design system with alternating tinted section surfaces and custom light and dark themes, persisted in `localStorage` and synced with system preferences without theme flash on load.
- **Typed Content Architecture**: Portfolio profile, featured and secondary projects, technical skills, experience timeline, and achievements are cleanly separated under `src/data/`.
- **Interactive Project Showcase**: Featured project previews, an accessible project detail modal, and dedicated static project routes (`/projects/[slug]`).
- **Printable Resume View**: Clean `/resume` route built from verified portfolio data with print-to-PDF support.
- **Accessible & Responsive**: Semantic HTML, keyboard navigation, reduced-motion support, and responsive layouts across mobile, tablet, and desktop.

## Repository Structure

```text
portfolio/
├── public/
│   ├── images/              # Portrait and visual assets
│   ├── projects/            # Optional project screenshots
│   └── certificates/        # Optional certificate assets
├── src/
│   ├── app/
│   │   ├── projects/[slug]/ # Dedicated project detail pages
│   │   ├── resume/          # Printable resume route
│   │   ├── globals.css      # Design tokens & Tailwind theme
│   │   ├── icon.svg         # Site favicon
│   │   ├── layout.tsx       # Root layout, fonts, theme init, SEO metadata
│   │   └── page.tsx         # Main single-page portfolio
│   ├── components/
│   │   ├── layout/          # Navbar & Footer
│   │   ├── projects/        # Featured cards, modal, architecture previews
│   │   ├── resume/          # Print button control
│   │   ├── sections/        # Hero, About, Skills, Projects, Experience, Achievements, Contact
│   │   └── ui/              # ThemeProvider, ThemeToggle, Reveal, Badge, SectionHeading
│   ├── data/                # Strongly typed portfolio content
│   ├── hooks/               # IntersectionObserver active section hook
│   ├── lib/                 # Utility helpers
│   └── types/               # TypeScript interfaces
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm start
```

## Deploying

This project is ready for deployment on **Vercel** (zero-config Next.js App Router support) or any Node.js hosting provider supporting `next build` and `next start`.
