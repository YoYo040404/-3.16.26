# NEXT_ROADMAP — תוכנית עבודה

## סטטוס נוכחי — V0 Strategy Restructure

הקונספט המאושר:

**בית חם, ידיים טובות**

ה-Hero המוביל:

**כשהרצפה עשויה נכון, כל הבית מרגיש אחרת**

**נקודת פתיחה נעולה:**
- ברנ׳ בטוח: `jeriko-concept-a-build`
- קומיט בטוח: `952eed6 feat: restore Jeriko v0 visual baseline`
- ברנ׳ עבודה: `jeriko-v0-strategy-restructure`
- לא לגעת ב-main. לא למזג. לא לפרוס.
- לא לעשות redesign from scratch.

---

## שלב א׳ — מחקר + סנכרון מסמכים ✅ הושלם

- מחקר שוק ישראלי ב-`17_ISRAELI_MARKET_RESEARCH.md`.
- ארכיטקטורת מקטעים ב-`18_SECTION_ARCHITECTURE_PLAN.md`.
- פרומפט Claude Design ב-`19_CLAUDE_DESIGN_REFRESH_BRIEF.md`.
- טיוטת Claude Code ב-`20_CLAUDE_CODE_IMPLEMENTATION_PROMPT_DRAFT.md`.
- כל המסמכים הישנים סונכרנו עם האסטרטגיה החדשה.

---

## שלב ב׳ — Claude Design Refresh ← **הצעד הבא**

להפעיל את הפרומפט מ-`19_CLAUDE_DESIGN_REFRESH_BRIEF.md`.

מטרה: לקבל המלצות UX/UI לריתמוס מקטעים, היררכיה, מובייל, hero composition ו-trust placement — תוך שמירה מוחלטת על V0 baseline.

Claude Design לא כותב קוד. הוא מאבחן ומציע. לא מריצים Claude Code לפני שיש אישור על הכיוון.

---

## שלב ג׳ — Claude Code Implementation

להפעיל את הפרומפט מ-`20_CLAUDE_CODE_IMPLEMENTATION_PROMPT_DRAFT.md` לאחר אישור Claude Design.

לעבוד על ברנ׳ `jeriko-v0-strategy-restructure`.

חובה לקרוא את כל המסמכים לפי הרשימה ב-`20_CLAUDE_CODE_IMPLEMENTATION_PROMPT_DRAFT.md` לפני כל שינוי קוד.

---

## שלב ד׳ — Playwright Visual QA

- דסקטופ 1280px
- מובייל 390px
- RTL
- קישורי וואטסאפ וטלפון
- אין גלילה אופקית
- Sticky mobile CTA לא מסתיר תוכן
- אין claims אסורים
- אין fake gallery / fake proof

---

## שלב ה׳ — Build Check

```bash
npm run build
git status --short
```

---

## שלב ו׳ — User Review

לדווח:
- קבצים שהשתנו
- מה השתנה מבנית
- סטטוס build
- סטטוס QA
- סיכונים/TODO שנותרו

לא לבצע commit, push, merge או deploy בלי אישור מפורש.

---

## לא עכשיו

- לא לשנות את כיוון הויז׳ואל V0.
- לא לעשות redesign from scratch.
- לא להמציא הוכחות, ביקורות, גלריה של עבודות ללא אישור.
- לא לכתוב ש-SPC מתאים מעל כל ריצוף.
- לא להשתמש בסטוק או AI כעבודה אמיתית.
- לא לפרסם לפני QA ואישור משתמש.
