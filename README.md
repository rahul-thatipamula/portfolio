# Portfolio — Rahul Thatipamula

Personal portfolio of **Rahul Thatipamula**, software engineer and founder of [Axivion](https://axivion.in).
It tells the story of three products built end to end and live on Google Play:
**CAX**, **Smart Expense** and **Business Game**.

## Highlights

- Apple-inspired design with alternating dark and light product chapters
- Scroll-driven motion: reveal-on-scroll, count-up stats, parallax aurora, cursor spotlight tiles, skills marquee
- Honours `prefers-reduced-motion`
- Responsive from phone to desktop, with no horizontal scroll

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · lucide-react

All content lives in one file: [`src/components/Portfolio.tsx`](src/components/Portfolio.tsx).
Design tokens and animations are in [`src/index.css`](src/index.css).

## Develop

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # production build in dist/
```

## Structure

```
src/components/Portfolio.tsx   page content and sections
src/index.css                  design tokens, chapters, animations
src/assets/                    profile photo and app icons
public/resume.pdf              résumé
```

## License

© Rahul Thatipamula. All rights reserved.
