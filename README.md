# Chereta — Online Auction Marketplace

A minimalist, high-performance online auction marketplace built with Next.js 16 App Router, Tailwind CSS v4, and TypeScript. Inspired by the clean aesthetics of Vercel and Stripe.

## Features
- **Hyper-Minimalist Design**: Strict monochrome color palette relying on typographic hierarchy and stark contrast instead of gimmicks.
- **Responsive Layout**: Seamlessly adapts from mobile to desktop using Tailwind grid and flex utilities.
- **Mock Data Layer**: Designed with decoupled data structures (`data/types.ts`) to make backend integration (e.g., Supabase, PostgreSQL) trivial.
- **Accessible Components**: Semantic HTML, proper form `<label>` associations, and clear focus states.

## Tech Stack
- Framework: Next.js 16 (App Router)
- Styling: Tailwind CSS v4
- Language: TypeScript

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open the browser:**
   Navigate to [http://localhost:3000](http://localhost:3000).

## Customization

### Colors
The design system strictly uses native CSS variables defined in `src/app/globals.css`.
To change the primary accent color or background, update the root variables:
```css
:root {
  --background: #ffffff;
  --foreground: #171717;
  --primary: #000000;
  /* ... */
}
```

### Fonts
The project uses `Inter` from `next/font/google` defined in `src/app/layout.tsx`. To change the font, import a new font and replace the `className` variable in the `<body>` tag.

### Data/Branding
- Replace the "Chereta" text in `Navbar.tsx`, `Footer.tsx`, and `layout.tsx` metadata to rebrand.
- Update categories and items in `src/data/categories.ts` and `src/data/products.ts`.

## Deployment
This project is ready to be deployed to Vercel out-of-the-box:
```bash
npm run build
npm start
```
