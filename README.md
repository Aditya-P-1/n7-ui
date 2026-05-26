# N7 UI

A modern, responsive banking landing page built with Next.js. The project presents N7 Banking as a digital banking and cloud core banking platform, with animated sections for solutions, product highlights, case studies, fintech insights, and calls to action.

## Features

- Responsive landing page for a banking/fintech product
- Hero section with animated UI cards and trusted-by logos
- Solution cards for core banking, digital banking, open banking, and loan systems
- Cloud banking and digital banking product showcase sections
- Interactive case studies carousel
- Fintech insights section and footer CTA
- Smooth entrance animations with Framer Motion
- Tailwind CSS 4 styling with reusable layout and UI components

## Tech Stack

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
- ESLint

## Getting Started

### Prerequisites

Install Node.js 20 or newer. This project uses `npm` and includes a `package-lock.json`.

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production build locally. Run `npm run build` first.

```bash
npm run lint
```

Runs ESLint checks.

## Project Structure

```text
.
├── public/
│   └── images/              # Landing page images and mockup assets
├── src/
│   ├── app/                 # Next.js app router files
│   └── components/
│       ├── common/          # Shared layout primitives and buttons
│       ├── layout/          # Navbar and footer
│       ├── sections/        # Page sections
│       └── ui/              # Reusable UI-specific components
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Deployment

The easiest deployment path is Vercel:

1. Push this repository to GitHub.
2. Import the GitHub repository in Vercel.
3. Keep the default Next.js build settings.
4. Deploy.

For other hosting providers, build the app with:

```bash
npm run build
```

Then start it with:

```bash
npm run start
```

## Notes

- Main page composition lives in `src/app/page.tsx`.
- Global styling lives in `src/app/globals.css`.
- Page metadata can be updated in `src/app/layout.tsx`.
- Static images are stored in `public/images`.
