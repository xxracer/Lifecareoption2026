# Lifecare Options Home Health Services

Premium, Medicare-certified home health care website for Lifecare Options, serving Katy, TX and surrounding communities.

View the live app in AI Studio: https://ai.studio/apps/60b0f62e-feeb-4f77-ab1c-1dbb0a77575a

## Design System

- **Primary Background:** Off-White/Cream `#fffef8`
- **Primary Typography:** Dark Navy Blue `#06273a`
- **Action/Accent Color:** Elegant Plum/Burgundy `#78175c`
- **Soft Accents:** Light Blue `#589be3`

**Typography:**
- Headings: Cormorant Garamond (Light/Semibold)
- Body Text: Raleway
- UI / Sans: Manrope

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Motion (animations)
- Material Symbols (icons)

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Set `GEMINI_API_KEY` in `.env.local` if using AI features.

3. Run the app:
   ```bash
   npm run dev
   ```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # TypeScript type check
```

## AI & SEO Package

Resources for search engines, AI crawlers, and LLMs:

- `/llms.txt` — Concise site overview for AI systems
- `/llms-full.txt` — Detailed structured overview for AI citation
- `/seo/keywords-all.txt` — Complete unified keyword list (primary, secondary, long-tail, local, brand, entities)
- `/seo/semantic-entities.txt` — Named entities for AI/LLM recognition
- `/seo/ai-optimized-content.txt` — Content brief optimized for AI-generated answers
- `/seo/search-intent-map.txt` — Content mapping by search intent
- `/seo/content-brief.txt` — Ongoing content creation strategy
- `/seo/sitemap.txt` — Recommended URL architecture
- `/seo/faq-seo.txt` — Expanded FAQ content for featured snippets
- `/seo/google-business-profile-optimization.txt` — GBP optimization guide
- `/seo/internal-linking-strategy.txt` — Link architecture recommendations
- `/seo/robots.txt` — Search crawler directives

## Structured Data

The site injects JSON-LD schema for:
- FAQPage
- MedicalBusiness / LocalBusiness / Organization
- Service

## Accessibility

- High-contrast text ratios
- Focus-visible indicators
- Semantic HTML
- Large tap targets
- Responsive design for desktop, tablet, and mobile

## License

SPDX-License-Identifier: Apache-2.0
