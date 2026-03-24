# Boston Dynamics Clone – Premium Robotics Website

A production-ready React (Next.js) website that replicates the design, layout, animations, and UX of bostondynamics.com—dark, futuristic, cinematic, with smooth animations and video storytelling.

## Tech Stack

- **React** with **Next.js 16** (App Router)
- **Tailwind CSS** for styling
- **Framer Motion** for UI animations (fade, slide, stagger)
- **GSAP + ScrollTrigger** for scroll-based and parallax effects
- **Lenis** for smooth scrolling
- Fully responsive (mobile, tablet, desktop)

## Pages

| Page | Route |
|------|--------|
| Home | `/` |
| Products | `/products` |
| Product detail (Spot, Atlas, Stretch, Orbit) | `/products/[slug]` |
| Solutions | `/solutions` |
| Industries | `/industries` |
| Customers | `/customers` |
| Company / About | `/company` |
| Careers | `/careers` |
| Contact / Sales | `/contact` |

## Design System

- **Background:** `#0B0B0B` / `#111`
- **Text:** `#FFFFFF` / `#CCCCCC`
- **Accent:** subtle blue/gray
- Bold headings, minimal copy, clean sans-serif (Geist/Inter style)
- Full-width sections, large spacing, grid layouts, cinematic visuals

## Key Components

- **Navbar** – Transparent by default, solid on scroll; sticky; mega menu for Products
- **Footer** – Links to products, company, solutions
- **VideoHero** – Full-viewport video hero with overlay, title, subtitle, CTA
- **SectionWrapper** – Consistent section padding
- **ProductCard** – Product grid cards with hover
- **FeatureGrid** – Feature list with optional icons
- **CTASection** – Call-to-action block
- **AnimatedText** – Fade/slide text on scroll
- **ScrollReveal** – Scroll-triggered reveal (Framer Motion)
- **ParallaxSection** – Parallax depth (Framer Motion)
- **ScrollTriggerWrapper** – GSAP ScrollTrigger animations

## Running the Project

```bash
cd boston-dynamics-clone
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Assets

- **Videos:** Hero sections use sample URLs (e.g. Google sample videos). Replace with your own MP4/WebM in `src/data/products.json` and page-level `videoSrc` props.
- **Images:** Product and hero images use placeholder URLs. Replace with real assets and update `next.config.ts` `images.remotePatterns` if needed.
- **Product data:** Edit `src/data/products.json` for Spot, Atlas, Stretch, Orbit (copy, media, specs, use cases).

## Performance

- Lazy loading for images/videos where applicable
- Code splitting via Next.js
- Optimized fonts (Geist) via `next/font`
- Smooth scroll and scroll-driven animations (Lenis + GSAP) for a premium feel

## Notes

- No blog section (per requirements).
- Contact form is client-side only; wire to your backend or form service as needed.
- Replace placeholder video/image URLs and product copy for production.
