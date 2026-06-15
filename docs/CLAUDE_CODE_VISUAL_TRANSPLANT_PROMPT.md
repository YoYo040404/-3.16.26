# CLAUDE_CODE_VISUAL_TRANSPLANT_PROMPT — Jeriko Espinoza

## Status — V0 Baseline Restored ✅

> **This prompt has been executed. The V0 visual baseline was successfully restored.**
>
> Safe checkpoint: branch `jeriko-concept-a-build`, commit `952eed6 feat: restore Jeriko v0 visual baseline`.
>
> The next phase is **V0 Strategy Restructure** — not another visual transplant.
> Use `20_CLAUDE_CODE_IMPLEMENTATION_PROMPT_DRAFT.md` for the restructure implementation.
> Do not re-run this prompt unless explicitly instructed.

---

## Role

You are a senior Claude Code implementation agent, UX/UI frontend architect, Hebrew RTL landing-page builder, and Vercel-ready Next.js engineer.

## Goal

The V0 visual baseline has been restored and approved. This prompt originally rebuilt the visual direction using the older reference project as inspiration, while keeping the Jeriko V3 strategy, Hebrew copy, RTL, and updated approved claims.

## Visual reference

Use this old project as visual/layout inspiration only:

- Live: `https://v0-landing-page-concepts-blush.vercel.app/`
- GitHub: `https://github.com/YoYo040404/-3.16.26`

Take:

- warm cinematic wood/flooring hero
- dark espresso contrast sections
- strong photography/material-first feeling
- editorial layout rhythm
- larger emotional typography
- real flooring/home atmosphere
- section depth, not flat beige blocks
- better gallery/material presentation
- stronger final CTA area

Do not blindly copy structure or code if it hurts the Jeriko V3 project.

## Source of truth

Read first:

- `docs/00_READ_ME_FIRST.md`
- `docs/01_PROJECT_CONTEXT.md`
- `docs/02_CLAIM_SAFETY.md`
- `docs/03_HEBREW_COPY_VOC_SYSTEM.md`
- `docs/05_LANDING_PAGE_MASTER_DIRECTION.md`
- `docs/11_SEO_LOCAL_STRUCTURE.md`
- `docs/12_QA_CHECKLIST.md`
- `docs/14_AI_ASSET_AND_VIDEO_WORKFLOW.md`
- `docs/16_CLAUDE_CODE_TOOLS_AND_SKILLS.md`
- `docs/COPY_FINAL_V3.md`
- `docs/ASSET_PLAN_V3.md`

## Approved claims

These are approved and should now be used as conversion/trust assets:

- 20+ שנות ניסיון
- שנה אחריות הוגנת
- מענה תוך כמה שעות
- ייעוץ בבית הלקוח

You may use them in:

- hero trust strip
- stats band
- FAQ
- final CTA
- meta description

Do not invent or expand beyond these.

## Still forbidden

Do not use:

- prices
- “free quote” / “חינם”
- 24/7
- best / number one
- fake reviews
- fake ratings
- unverified brands
- no dirt / no dust
- perfect result
- SPC fits over every floor
- no need to remove existing flooring ever

## Real / temporary assets

- Real Jeriko portrait may be used.
- Logo may be used subtly.
- Images from approved folder/source may be treated as real if user confirmed them.
- AI assets are allowed only as internal TEMP_AI_ASSET placeholders and cannot be labeled as real work.

## Required visual changes

1. Replace the current weak/empty hero with a cinematic flooring hero inspired by the old reference.
2. Add/strengthen a trust strip using approved claims.
3. Use dark espresso sections intentionally, not randomly.
4. Improve service cards so they feel like flooring/carpet/deck work, not generic UI cards.
5. Add a visual material/gallery section if assets exist or use TEMP_AI_ASSET placeholders safely.
6. Keep “קצת עליי” with Jeriko portrait, but integrate it into the visual story.
7. Make mobile feel designed, not stacked leftovers.
8. Keep WhatsApp as the primary action and phone as secondary.
9. Keep Hebrew RTL and natural Israeli copy.
10. Do not deploy, commit, or push.

## Before coding

First report a short plan:

1. What from the old reference you will transplant.
2. What from the current build you will keep.
3. Exact files you will change.
4. Any risks.

Wait for approval before editing.

## QA after implementation

Run:

- build
- mobile 390px Playwright QA
- desktop 1280px Playwright QA
- RTL check
- WhatsApp links check
- phone links check
- no horizontal scroll
- no forbidden claims
- AI images not shown as real work

Final report:

- changed files
- build status
- QA status
- screenshots checked
- remaining TODOs

Do not commit. Do not push. Do not deploy.
