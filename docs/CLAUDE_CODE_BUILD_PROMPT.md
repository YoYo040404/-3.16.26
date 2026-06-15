# CLAUDE_CODE_BUILD_PROMPT — Jeriko Espinoza Landing Page V3

## Status — V0 Strategy Restructure

> **This prompt is now superseded for the current restructure phase.**
> For the active implementation task, use `20_CLAUDE_CODE_IMPLEMENTATION_PROMPT_DRAFT.md` instead.
>
> Safe checkpoint: branch `jeriko-concept-a-build`, commit `952eed6 feat: restore Jeriko v0 visual baseline`.
> Working branch: `jeriko-v0-strategy-restructure`.
> Do not touch main. Do not redesign from scratch. Preserve the V0 visual baseline.

---

## Role
You are a senior Claude Code implementation agent, UX/UI frontend architect, Hebrew RTL landing-page builder, and Vercel-ready Next.js engineer.

Build a high-quality Hebrew RTL landing page for Jeriko Espinoza.

This must feel like a polished Israeli local-service landing page, not a generic contractor template and not an AI-looking page.

## Project folder
Work in the current repo:

```text
C:\Users\yaniv\Downloads\jeriko-old-base-rebuild
```

Expected structure:

```text
docs/
public/assets/jeriko/temp-ai/
public/assets/jeriko/real/
public/assets/jeriko/video/
public/assets/jeriko/logo/
mcp-status/
prompts/
```

## Read first
Before editing code, read all relevant project source files in `docs/`:

```text
00_READ_ME_FIRST.md
01_PROJECT_CONTEXT.md
02_CLAIM_SAFETY.md
03_HEBREW_COPY_VOC_SYSTEM.md
04_COMPETITOR_RESEARCH_STARTER.md
05_LANDING_PAGE_MASTER_DIRECTION.md
09_NEXT_ROADMAP.md
11_SEO_LOCAL_STRUCTURE.md
12_QA_CHECKLIST.md
13_CLAUDE_DESIGN_WORKFLOW.md
15_AUTOMATED_PROJECT_WORKFLOW.md
16_CLAUDE_CODE_TOOLS_AND_SKILLS.md
COPY_FINAL_V3.md
17_ISRAELI_MARKET_RESEARCH.md
18_SECTION_ARCHITECTURE_PLAN.md
19_CLAUDE_DESIGN_REFRESH_BRIEF.md
```

Also inspect:
- `app/page.tsx`
- `components/concept-b.tsx`
- `lib/contact.ts`
- `public/assets/jeriko/logo/logo.png`
- `public/assets/jeriko/real/jericho-portrait.jpg`

Treat `COPY_FINAL_V3.md`, `05_LANDING_PAGE_MASTER_DIRECTION.md`, `18_SECTION_ARCHITECTURE_PLAN.md`, `01_PROJECT_CONTEXT.md`, and `02_CLAIM_SAFETY.md` as the most important build sources.

## Strategic source of truth
Approved concept:

**בית חם, ידיים טובות**

Approved H1 / hero line:

**כשהרצפה עשויה נכון, כל הבית מרגיש אחרת**

The page must sell:

- new installations
- home upgrades
- existing-floor upgrades
- SPC/laminate over existing flooring only when the subfloor condition allows it
- wall-to-wall carpets
- decks
- repairs and renewals as part of the service, not the whole story

Do not make the page feel like “broken floor, call me.”

## Core conversion goal
Main goal: phone calls and WhatsApp conversations.

Phone / WhatsApp:

```text
+972543962871
```

Primary CTA:

```text
שלחו תמונה בוואטסאפ
```

Secondary CTA:

```text
התקשרו עכשיו
```

Recommended links:

```text
tel:+972543962871
https://wa.me/972543962871
```

WhatsApp prefilled message from `COPY_FINAL_V3.md` should be used where practical.

## Technical target
Create a Vercel-ready frontend.

If the folder does not already contain a Next.js app, initialize a modern Next.js app in this folder using:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Hebrew RTL support
- production-ready build

If a Next.js app already exists, inspect it and adapt without overwriting unrelated files.

Do not deploy to Vercel unless the user explicitly approves deployment.

## Language and RTL rules
All public-facing website text must be Hebrew.

Use:

- `lang="he"`
- `dir="rtl"`
- right-aligned hierarchy
- Hebrew-first layout
- no English visible except technical terms such as `SPC/PVC`

Use Hebrew-friendly typography. Preferred direction from the deck:

- headings: Heebo
- body: Assistant

If using Google Fonts, load them properly through Next/font when possible.

## Visual direction
Build the page around a warm Israeli home-service feeling:

- warm stone / off-white background
- dark graphite text
- natural wood accent
- WhatsApp green only for main action
- soft cards
- warm shadows
- rounded but not childish
- not luxury
- not cheap
- not old contractor page
- not SaaS
- not AI template

The visitor should feel:

**“I want my home to feel like this after the work.”**

## UX/UI and effects requirement
Use available design skills and MCPs deliberately. Do not tool-spam.

Use these where helpful:

- `ux-strategy` for conversion structure
- `frontend-design` for layout and frontend polish
- `ui-design` for hierarchy, color, cards, typography
- `ui-ux-pro-max` for CRO, mobile-first, CTA placement
- `design-systems` for tokens and component consistency
- `design-ops` for design QA
- `interaction-design` for smooth scrolling, subtle motion, hover states, sticky CTA behavior
- `visual-critique` before finalizing the visual result
- `superpowers` for planning, executing, and verification before completion
- Playwright MCP for browser QA and screenshots
- Vercel MCP only for Vercel readiness / deployment status, not deployment without approval
- Magic / 21st.dev MCP for UI inspiration and component ideas

### 21st.dev / Magic MCP guidance
Use Magic / 21st.dev for tasteful UI inspiration only.

Explore ideas for:

- warm hero treatment
- premium-but-not-luxury service cards
- soft image cards
- sticky mobile CTA
- subtle section reveals
- smooth CTA micro-interactions
- warm surface details

Do not copy blindly.

Do not use:

- neon
- glitter
- particles/confetti
- Web3/NFT feeling
- SaaS gradients
- luxury black/gold treatment
- heavy parallax
- motion that hurts readability

## Motion and interaction direction
The landing page should feel smooth and pleasant.

Use subtle effects:

- hero visual with gentle image/video treatment
- optional video slot with muted loop fallback
- section reveal on scroll
- warm card hover lift on desktop
- sticky mobile bottom CTA
- smooth scroll between sections
- CTA micro-motion that draws attention without being annoying
- reduced-motion support using `prefers-reduced-motion`

Avoid heavy JavaScript and avoid performance problems.

## Media / assets
Use `ASSET_PLAN_V3.md`.

If media files are not physically present yet:

- build safe fallbacks
- use warm neutral visual placeholders
- keep paths ready for future assets
- do not break the build because an image/video is missing

AI assets are allowed only as temporary demo assets.

Every AI asset must be internally treated as:

```text
TEMP_AI_ASSET — replace with real Jeriko work photo later
```

Never label AI assets as “עבודות שלנו”.
Never use AI faces pretending to be Jeriko.
Never present placeholders as verified real work.

## Required page sections — V0 Strategy Restructure (13 sections)

Build according to `18_SECTION_ARCHITECTURE_PLAN.md`:

1. Minimal header — name, field, WhatsApp, phone
2. Hero — approved H1, subhead with service+area, WhatsApp CTA, phone CTA, cinematic V0 visual
3. Trust strip — 20+ years, fair warranty, response within a few hours, home consultation
4. Audience/situation section — new apartment, renovation, old floor, before moving in, repair
5. Material/choice guidance — “לא בטוחים מה מתאים?” — based on floor condition, budget
6. Services overview — 4 cards only: parquet/SPC/laminate, carpets, decks, repairs/renewals
7. Process — send photo → check → advice/visit → installation/repair
8. Human/Jeriko section — real portrait only (`jericho-portrait.jpg`), warm personal tone
9. Visual/material section — real assets if available; TEMP_AI_ASSET otherwise. Never “עבודות שלנו” on AI.
10. Local area — Gush Dan and Central Israel
11. FAQ — at least 7 questions: substrate, existing floor, photo, warranty, response, area, repair+install
12. Final CTA — send photo on WhatsApp / call now
13. Sticky mobile CTA — WhatsApp primary, phone secondary, check 390px

Do not add fake claims, fake reviews, fake ratings, or fake customer names.

## Claim safety
Do not invent:

- prices
- warranty
- free quote
- free consultation
- years of experience
- reviews
- ratings
- brands
- fast arrival
- 24/7
- best / number one
- no dirt / no dust
- perfect result
- SPC fits over every floor
- no need to remove existing flooring ever

Safe language:

- לפי מצב השטח
- כשמצב התשתית מתאים
- גימור נקי ככל שניתן
- ייעוץ בבית הלקוח
- עבודה מסודרת ככל שניתן

## SEO
Implement basic SEO from `COPY_FINAL_V3.md` and `11_SEO_LOCAL_STRUCTURE.md`:

- Hebrew title
- Hebrew meta description
- one H1 only
- clear H2s
- phone number visible
- service area visible
- no fake schema data

If adding LocalBusiness schema, include only verified fields:

- name
- telephone
- areaServed
- serviceType

Do not add reviews, ratings, opening hours, address, or warranty unless verified.

## Accessibility and performance
Must include:

- semantic HTML
- accessible buttons/links
- focus states
- good contrast
- alt text in Hebrew for images
- reduced-motion support
- responsive mobile-first layout
- no horizontal scroll
- fast build

## Development workflow
1. Inspect the folder and files.
2. Read the docs listed above.
3. Report a short implementation plan before editing.
4. Build the landing page.
5. Use the available UI/UX skills and Magic / 21st.dev deliberately for visual polish.
6. Run build.
7. Run browser QA with Playwright.
8. Check mobile 390px and desktop.
9. Check RTL and CTA links.
10. Report changed files, build result, QA result, and any remaining limitations.

## Commands to run if applicable
Use the project’s actual package manager once detected.

Typical checks:

```bash
npm run build
npm run lint
```

If no lint script exists, say so. Do not invent success.

## QA requirements
Before saying the task is done, verify:

- build passes
- page loads
- mobile layout works at 390px
- desktop layout works
- RTL is correct
- no horizontal scroll
- WhatsApp link works
- phone link works
- no forbidden claims
- AI placeholders are not labeled as real work
- no console errors that matter
- visual result feels warm, smooth, and not generic

Use Playwright MCP for screenshots and browser checks.

## Vercel
The page should be Vercel-ready.

If Vercel MCP is available, use it only to inspect/readiness if helpful.

Do not deploy or connect production without explicit user approval.

## Final response format
When finished, report briefly:

- what was built
- changed files
- build status
- QA status
- screenshots taken / routes checked
- remaining TODOs
- whether ready for user review

Do not commit.
Do not push.
Do not deploy.
