BHASKAR PORTFOLIO — NEXT.JS APP ROUTER

1) Local development
   npm install
   npm run dev
   Open http://localhost:3000

2) Production build
   npm run build
   npm run start

3) Canonical URL & Google Search Console verification (no custom domain required)
   - On Vercel, VERCEL_PROJECT_PRODUCTION_URL is automatically used for canonical URLs,
     Open Graph URLs, JSON-LD, robots.txt, and sitemap.xml.
   - Optionally set NEXT_PUBLIC_SITE_URL in Vercel Environment Variables (for example
     https://your-site.vercel.app).
   - For Google Search Console verification:
     1. Open https://search.google.com/search-console and add your URL prefix
        (https://your-site.vercel.app).
     2. Choose the "HTML tag" verification method and copy the content token.
     3. Add NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<your-token> in Vercel Environment Variables
        and redeploy, then click Verify in Google Search Console.
     4. Submit your sitemap URL: https://your-site.vercel.app/sitemap.xml
     5. Use URL Inspection -> Request Indexing for your homepage.

4) Structure
   - src/app/           Next.js App Router layout, metadata, robots, sitemap, globals.css, page.tsx
   - src/components/    Modular interactive sections (Hero, CinemaShowcase, Projects, ParticleField, etc.)
   - src/data/          Structured portfolio content (portfolio.ts)
   - src/lib/site.ts    Canonical URL resolver for Vercel deployments
   - public/assets/     Portraits, project previews, favicon, og.jpg, and clip.mp4
