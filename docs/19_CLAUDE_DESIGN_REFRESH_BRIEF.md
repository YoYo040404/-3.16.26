# 19_CLAUDE_DESIGN_REFRESH_BRIEF — Jeriko V0 Strategy Restructure

להשתמש בפרומפט הזה רק אחרי אישור מחקר + ארכיטקטורת מקטעים.  
מטרה: Claude Design יציע refresh מבני/ויזואלי תוך שמירה על V0 baseline. לא קוד.

---

## Prompt for Claude Design

```text
You are a senior UX/UI art director for Hebrew RTL Israeli local-service landing pages.

We are working on the Jeriko Espinoza flooring landing page.

This is NOT a redesign from scratch.
The current restored V0-style visual baseline is approved and must be preserved:
- dark, warm, cinematic, material-first
- strong wood/flooring atmosphere
- emotional but still practical
- espresso/dark contrast sections
- warm home-service feeling

Reference:
https://v0-landing-page-concepts-blush.vercel.app/

Current safe checkpoint:
Branch: jeriko-concept-a-build
Commit: 952eed6 feat: restore Jeriko v0 visual baseline
Do not touch main. Do not flatten the design. Do not create a generic contractor page.

Business:
ג׳ריקו אספינוזה — independent flooring installer in Gush Dan / Central Israel.

Approved concept:
בית חם, ידיים טובות

Approved H1:
כשהרצפה עשויה נכון, כל הבית מרגיש אחרת

Primary CTA:
שלחו תמונה בוואטסאפ

Secondary CTA:
התקשרו עכשיו

Phone / WhatsApp:
+972543962871
Display: 054-396-2871

Approved claims only:
- 20+ שנות ניסיון
- שנה אחריות הוגנת
- מענה תוך כמה שעות
- ייעוץ בבית הלקוח
- גוש דן והמרכז

Safe wording:
- לפי מצב השטח
- כשמצב התשתית מתאים
- עבודה מסודרת
- גימור נקי ככל שניתן
- בדיקה לפי תמונות
- הצעת מחיר אחרי הבנת העבודה
- נבדוק יחד מה מתאים לבית ולתקציב

Forbidden:
- prices
- free / חינם
- 24/7
- best / number one / הכי טוב / הכי מקצועי
- fake reviews
- fake ratings
- fake customer names
- unsupported brands
- no dirt / no dust
- perfect result
- SPC fits every floor
- fake gallery presented as real work
- AI or stock presented as real Jeriko work

Target audience:
Israeli homeowners and renovation buyers:
- young homeowners
- couples buying a new apartment
- people receiving a contractor-delivered apartment
- homeowners before moving in
- people renovating an apartment
- families upgrading old flooring
- people unsure whether they need parquet, SPC, laminate, carpet, deck, repair, or renewal

Services:
- פרקטים
- SPC / למינציה
- שטיחים מקיר לקיר
- דקים
- תיקונים וחידושים

Technical fit rule:
Always qualify SPC/laminate/parquet over existing flooring with substrate/site condition.

Required new section architecture:
1. Minimal header — name, field, WhatsApp, phone.
2. Hero — emotional promise, clear service, local area, WhatsApp CTA, phone CTA, cinematic V0 visual.
3. Immediate trust strip — 20+ years, fair warranty, response within a few hours, home consultation.
4. Audience/situation section — new apartment, renovation, old floor upgrade, before moving in, repair.
5. Material/choice guidance — “לא בטוחים מה מתאים?” based on home, floor condition, budget, use.
6. Services overview — 4 cards: parquet/SPC/laminate, wall-to-wall carpets, decks, repairs/renewals.
7. Process — send photo → check → advice/visit → quote → installation/repair.
8. Human/Jeriko section — real portrait, independent installer, personal work, warm trust.
9. Visual/material section — real assets only if available; otherwise atmosphere/material visuals without presenting as real work.
10. Local area — Gush Dan and Central Israel.
11. FAQ/objections — substrate, existing floor, photo, warranty, response, area.
12. Final CTA — send photo on WhatsApp / call now.
13. Sticky mobile CTA — WhatsApp primary, phone secondary.

Real assets available:
- public/assets/jeriko/logo/logo.png
- public/assets/jeriko/real/jericho-portrait.jpg

AI assets:
Allowed only as TEMP_AI_ASSET in demo/planning/code comments/asset map.
Do not label them as real work.
Do not use AI faces pretending to be Jeriko.

Your task:
Do not write code.
Do not invent copy beyond safe direction.
Do not redesign the entire page.
Preserve the current V0 atmosphere.
Improve section rhythm, hierarchy, mobile scanning, trust placement, and WhatsApp-first flow.

Deliver:
1. Short diagnosis of the UX problem.
2. One refined visual direction that preserves V0.
3. Desktop section composition recommendations.
4. Mobile section rhythm recommendations.
5. Hero composition recommendation.
6. Trust strip recommendation.
7. How to integrate Jeriko’s real portrait.
8. How to show services without generic cards.
9. How to handle visual/material section without fake work claims.
10. Wireframe in Hebrew RTL, section by section.
11. Risks to avoid.
12. Exact notes for Claude Code implementation later.
```
