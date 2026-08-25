# visualstorytelling — Sarah & Eric

This branch adds a premium, editorial-style responsive website template for Sarah & Eric — a boutique creative studio focused on Travel & Hospitality Visual Storytelling.

What's included
- index.html — landing page with immersive hero, four portfolio sections, grid preview and contact form
- styles/styles.css — editorial, minimal styles and subtle animations
- scripts/main.js — small JS for scroll-reveals, hover interactions and airplane parallax
- assets/ — placeholder directory for video and image assets (not included in this commit)

Design notes
- Typography: Playfair Display for headings, DM Sans for UI/body (Google Fonts included)
- Visual direction: sophisticated, warm, minimal, cinematic
- Core message: "we don't simply show a place — we create how it feels"

Next steps / how to use
1. Replace placeholder assets in `assets/`:
   - assets/hero.mp4 (or hero.jpg poster)
   - assets/travel1.jpg, adventure1.jpg, food1.jpg, romantic1.jpg
   - assets/adventure_clip.mp4
   - assets/grid1.jpg, grid2.jpg, grid3.jpg
2. Update contact email links in index.html to the studio's real address
3. Optionally wire the contact form to a backend endpoint or form provider
4. Tweak color palette and spacing in styles/styles.css to match brand

Notes & constraints
- This is intentionally minimal and editorial — avoid influencer/UCG UI patterns
- Animations respect prefers-reduced-motion

If you want, I can:
- Add a small CMS-ready template (Netlify/Contentful/Prismic) to manage projects
- Create optimized image variants and a build step (webpack/Vite) for production
- Add sample assets (compressed placeholder images/videos)

