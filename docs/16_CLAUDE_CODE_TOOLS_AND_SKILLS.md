# 16_CLAUDE_CODE_TOOLS_AND_SKILLS — עדכון Claims + Visual Reference

## עדכון מאושר

המשתמש אישר להשתמש בטענות הבאות בפרויקט ג׳ריקו:

- 20+ שנות ניסיון
- שנה אחריות הוגנת
- מענה תוך כמה שעות
- ייעוץ בבית הלקוח

הטענות האלה אינן נחשבות forbidden claims בפרויקט הזה. אסור להרחיב מעבר לניסוח המאושר בלי אישור נוסף.

## רפרנס ויזואלי מאושר להשראה

- `https://v0-landing-page-concepts-blush.vercel.app/`
- `https://github.com/YoYo040404/-3.16.26`

להשתמש כרפרנס ויזואלי/layout בלבד: hero חומרי, רצפה/עץ, קונטרסט כהה/בהיר, עומק, גלריה חזקה. לא להעתיק claims לא מאושרים.

---

# 16_CLAUDE_CODE_TOOLS_AND_SKILLS — ג׳ריקו אספינוזה

## מטרת הקובץ

להגדיר איך Claude Code צריך להשתמש בכלים, MCPs ו-skills בפרויקט ג׳ריקו אספינוזה.

הפרויקט הוא דף נחיתה עברי RTL, מובייל-פירסט, עבור התקנות, שדרוגים, חידושים ותיקונים של פרקטים, SPC/למינציה, שטיחים מקיר לקיר ודקים.

---

## מקור אמת — V0 Strategy Restructure

לפני כל עבודת בנייה משמעותית, לקרוא:

- `00_READ_ME_FIRST.md`
- `01_PROJECT_CONTEXT.md`
- `02_CLAIM_SAFETY.md`
- `03_HEBREW_COPY_VOC_SYSTEM.md`
- `04_COMPETITOR_RESEARCH_STARTER.md`
- `05_LANDING_PAGE_MASTER_DIRECTION.md`
- `09_NEXT_ROADMAP.md`
- `11_SEO_LOCAL_STRUCTURE.md`
- `12_QA_CHECKLIST.md`
- `13_CLAUDE_DESIGN_WORKFLOW.md`
- `15_AUTOMATED_PROJECT_WORKFLOW.md`
- `16_CLAUDE_CODE_TOOLS_AND_SKILLS.md`
- `COPY_FINAL_V3.md`
- `17_ISRAELI_MARKET_RESEARCH.md`
- `18_SECTION_ARCHITECTURE_PLAN.md`
- `19_CLAUDE_DESIGN_REFRESH_BRIEF.md`

---

## אסטרטגיית V3

הדף לא מתמקד רק בתיקונים.

המסר המרכזי:

**כשהרצפה עשויה נכון, כל הבית מרגיש אחרת**

הדף צריך למכור:

- התקנות חדשות
- שדרוג רצפה קיימת
- SPC/למינציה על ריצוף קיים, רק כשהתשתית מתאימה
- שטיחים מקיר לקיר
- דקים
- חידושים ותיקונים

---

## MCPs מחוברים

### Vercel MCP

להשתמש עבור:

- בדיקת deployment
- חיבור לפרויקט Vercel אם צריך
- בדיקת מצב פריסה

לא לפרוס בלי אישור משתמש.

### Playwright MCP

להשתמש עבור:

- בדיקת מובייל 390px
- בדיקת דסקטופ
- screenshots
- בדיקת RTL
- בדיקת כפתורי וואטסאפ וטלפון
- בדיקת שאין גלילה אופקית
- בדיקת חוויית גלילה ואפקטים

חובה להשתמש לפני דיווח שהדף מוכן לבדיקה.

### Magic / 21st.dev MCP

להשתמש בזהירות עבור:

- השראה לרכיבי UI
- hero visual treatment
- cards
- motion / section transitions
- CTA polish

לא להעתיק סגנון. לא ליצור מראה יוקרתי מדי, SaaS, AI template או אפקטים מוגזמים.

### Vercel MCP

להשתמש **לבדיקת מצב בלבד**: readiness, deployment status.

**לא לפרוס בלי אישור מפורש של המשתמש.**

### Magic / 21st.dev MCP

להשתמש **רק אחרי שהאסטרטגיה נעולה** — לא לפני. מיועד להשראה ל-UI: hero treatment, cards, sticky CTA, subtle motion.

לא להעתיק סגנון. לא ליצור מראה SaaS / יוקרתי / AI template.

### Google Drive / Gmail / Calendar / Spotify / Shopify

**לא להשתמש בפרויקט הזה** אלא אם המשתמש מבקש במפורש.

Gmail, Calendar, Spotify ו-Shopify — לא רלוונטיים לדף נחיתה זה.

---

## Plugins / Skills פעילים

להשתמש לפי צורך:

- `superpowers` — תכנון, ביצוע, verification לפני סיום.
- `frontend-design` — UI ו-frontend.
- `ui-design` — היררכיה, צבעים, כרטיסים, layout.
- `ui-ux-pro-max` — UX/CRO, מובייל, CTA.
- `ux-strategy` — מבנה דף והמרה.
- `visual-critique` — ביקורת חזותית לפני סיום.
- `design-systems` — tokens, spacing, components.
- `design-ops` — QA עיצובי ושמירה על עקביות.
- `interaction-design` — motion עדין, scroll feel, hover, sticky CTA.
- `playwright` — בדיקות browser.
- `claude-md-management` — קריאה ועדכון מסמכי מקור אם צריך.

---

## כללי עיצוב ואפקטים

מותר:

- hero עם תמונה / וידאו לופ עדין
- scroll חלק
- reveal עדין למקטעים
- hover עדין לכרטיסים
- CTA sticky במובייל
- micro-motion לכפתורי וואטסאפ/טלפון
- אווירה חמה, ביתית, ישראלית, mid-range

אסור:

- אפקטים נוצצים מדי
- אתר שנראה כמו SaaS
- אתר שנראה יוקרתי מדי
- אתר שנראה כמו template AI
- פרלקס כבד
- טקסט באנגלית גלוי
- animations שמפריעות לקריאה
- וידאו כבד שמאט את הדף

---

## Claim Safety

אסור להמציא:

- מחיר
- אחריות
- שנות ניסיון
- ביקורות
- מותגים
- הגעה מהירה
- “חינם”
- “הכי טוב”
- “ללא לכלוך”
- “תוצאה מושלמת”
- “SPC מתאים מעל כל ריצוף”

חובה להשתמש בניסוחים בטוחים:

- “לפי מצב השטח”
- “כשמצב התשתית מתאים”
- “גימור נקי ככל שניתן”
- “ייעוץ בבית הלקוח”

---

## AI Assets

מותר להשתמש ב-AI assets זמניים בדמו.

חובה:

- לסמן פנימית `TEMP_AI_ASSET`
- לא להציג כעבודות אמיתיות
- לא לכתוב “עבודות שלנו” על AI
- לא להשתמש בפנים AI של ג׳ריקו
- לא לשבור build אם קבצי מדיה עדיין חסרים

---

## Completion Checklist

לפני סיום משימת בנייה:

1. להריץ build.
2. להציג changed files.
3. להציג git status.
4. לבדוק RTL.
5. לבדוק מובייל.
6. לבדוק וואטסאפ וטלפון.
7. לבדוק שאין claims אסורים.
8. לבדוק שאין AI מוצג כעבודה אמיתית.
9. להריץ Playwright screenshots אם UI השתנה.
10. לא לבצע commit או push בלי אישור משתמש.
