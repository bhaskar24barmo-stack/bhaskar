BHASKAR PORTFOLIO — NEXT.JS APP ROUTER

1) Local development
   npm install
   npm run dev
   Open http://localhost:3000

2) Production build
   npm run build
   npm run start

3) Domain & Google Search Console (https://bhaskar-reddy.in)
   - metadataBase, canonical URLs, Open Graph, JSON-LD, robots.txt, and sitemap.xml
     are configured for https://bhaskar-reddy.in.
   - Google Search Console HTML tag verification code is set in src/app/layout.tsx.
   - Sitemap URL: https://bhaskar-reddy.in/sitemap.xml

4) Structure
   - src/app/           Next.js App Router layout, metadata, robots, sitemap, globals.css, page.tsx
   - src/components/    Portfolio sections (PageBackdrop, ScrollChrome, HeroSection, AboutSection, ProjectsSection, ContactSection)
   - src/data/          Structured portfolio content (portfolio.ts)
   - public/assets/     Portraits, project previews, favicon, og.jpg
