# 20_CLAUDE_CODE_IMPLEMENTATION_PROMPT_DRAFT — Not for execution yet

סטטוס: טיוטה בלבד.  
להפעיל רק אחרי אישור Claude Design refresh.

---

## Prompt for Claude Code

```text
You are a senior Claude Code implementation agent, Hebrew RTL frontend engineer, CRO-focused UX builder, and claim-safety reviewer.

Work in the existing repo:
C:\Users\yaniv\Downloads\jeriko-old-base-rebuild

Start from:
Branch: jeriko-concept-a-build
Commit: 952eed6 feat: restore Jeriko v0 visual baseline

Create/check out working branch:
jeriko-v0-strategy-restructure

Do not touch main.
Do not merge.
Do not deploy.
Do not commit unless explicitly instructed.

Critical rule:
The current restored V0 visual baseline is approved. Preserve it.
Do not redesign from scratch.
Do not flatten into a generic contractor/service page.

Before editing, read:
- docs/00_READ_ME_FIRST.md
- docs/01_PROJECT_CONTEXT.md
- docs/02_CLAIM_SAFETY.md
- docs/03_HEBREW_COPY_VOC_SYSTEM.md
- docs/04_COMPETITOR_RESEARCH_STARTER.md
- docs/05_LANDING_PAGE_MASTER_DIRECTION.md
- docs/09_NEXT_ROADMAP.md
- docs/11_SEO_LOCAL_STRUCTURE.md
- docs/12_QA_CHECKLIST.md
- docs/13_CLAUDE_DESIGN_WORKFLOW.md
- docs/15_AUTOMATED_PROJECT_WORKFLOW.md
- docs/16_CLAUDE_CODE_TOOLS_AND_SKILLS.md
- docs/COPY_FINAL_V3.md
- docs/17_ISRAELI_MARKET_RESEARCH.md
- docs/18_SECTION_ARCHITECTURE_PLAN.md
- docs/19_CLAUDE_DESIGN_REFRESH_BRIEF.md

Also inspect:
- app/page.tsx
- components/concept-b.tsx
- lib/contact.ts
- public/assets/jeriko/logo/logo.png
- public/assets/jeriko/real/jericho-portrait.jpg

Do not replace contact helpers from lib/contact.ts.
Current correct values:
- WhatsApp: +972543962871
- Display phone: 054-396-2871
- CTA: שלחו תמונה בוואטסאפ / התקשרו עכשיו

Implementation goal:
Restructure the page according to docs/18_SECTION_ARCHITECTURE_PLAN.md while keeping the approved V0 visual atmosphere.

Required section order:
1. Minimal header
2. Hero
3. Trust strip
4. Audience/situation section
5. Material/choice guidance
6. Services overview
7. Process
8. Human/Jeriko section
9. Visual/material section
10. Local area
11. FAQ
12. Final CTA
13. Sticky mobile CTA

Approved claims only:
- 20+ שנות ניסיון
- שנה אחריות הוגנת
- מענה תוך כמה שעות
- ייעוץ בבית הלקוח
- גוש דן והמרכז

Forbidden:
- prices
- חינם
- 24/7
- הכי טוב / הכי מקצועי
- fake reviews
- fake ratings
- fake customer names
- unsupported brands
- no dust / no dirt
- perfect result
- SPC fits every floor
- AI/stock presented as real work

Technical copy rule:
SPC/למינציה על ריצוף קיים only when מצב התשתית מתאים.

Assets:
Use real Jeriko portrait if present.
AI/temp visuals may be used only as TEMP_AI_ASSET placeholders and must not be labeled “עבודות שלנו”.

After changes, run:
npm run build
git status --short

Run visual QA:
- desktop 1280px
- mobile 390px
- no horizontal scroll
- RTL correct
- WhatsApp link correct and encoded Hebrew message is valid
- phone link correct
- sticky mobile CTA does not hide content
- no forbidden claims
- no fake gallery/proof

Final report:
- changed files
- what changed structurally
- build status
- QA status
- remaining risks/TODOs

Do not commit, push, merge, or deploy.
```
