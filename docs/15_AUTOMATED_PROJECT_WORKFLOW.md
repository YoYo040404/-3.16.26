# 15_AUTOMATED_PROJECT_WORKFLOW — תהליך עבודה אוטומטי כמעט מלא

## מטרת הקובץ

להגדיר איך מריצים את הפרויקט מתחילת רעיון ועד דף נחיתה עובד, עם מינימום בלבול ומינימום חזרה אחורה.

הפרויקט צריך להיות אוטומטי ככל האפשר, אבל לא עיוור. יש checkpoints קצרים שבהם המשתמש מאשר כיוון לפני שמתקדמים.

## מקור אמת — V0 Strategy Restructure

קונספט:

**בית חם, ידיים טובות**

Hero:

**כשהרצפה עשויה נכון, כל הבית מרגיש אחרת**

אסטרטגיה:

הדף מוכר התקנות חדשות, שדרוג רצפה קיימת, SPC/למינציה, שטיחים ודקים — וגם תיקונים וחידושים. לא למקד את הדף רק בתקלות.

**נקודת פתיחה נעולה:**
- ברנ׳ בטוח: `jeriko-concept-a-build`
- קומיט בטוח: `952eed6 feat: restore Jeriko v0 visual baseline`
- ברנ׳ עבודה: `jeriko-v0-strategy-restructure`
- ה-V0 visual baseline מאושר: dark, warm, cinematic, material-first.
- לא לשנות כיוון ויז׳ואלי. לא לעשות redesign from scratch.

## תהליך עבודה עדכני — V0 Strategy Restructure

```
Research + MD sync
→ Section architecture (18_SECTION_ARCHITECTURE_PLAN.md)
→ Claude Design refresh (19_CLAUDE_DESIGN_REFRESH_BRIEF.md)
→ Claude Code implementation (20_CLAUDE_CODE_IMPLEMENTATION_PROMPT_DRAFT.md)
→ Playwright visual QA (desktop 1280px + mobile 390px)
→ Build check (npm run build)
→ User review
```

המשתמש מאשר החלטות גדולות:

1. כיוון עיצוב / Claude Design output.
2. ארכיטקטורת מקטעים.
3. גרסה מוכנה לבדיקה אחרי QA.

**לא להמשיך לשלב הבא בלי אישור מפורש.**

## שלב 1 — Research Agent ✅ הושלם

תוצאה: `17_ISRAELI_MARKET_RESEARCH.md`

ממצאים עיקריים:
- שלושה כיוונים חלשים שחוזרים אצל מתחרים ישראלים (מחיר, SEO כבד, קטלוג).
- ההזדמנות של ג׳ריקו: דף קצר, חם, אישי, WhatsApp-first, עם CTA "שלחו תמונה".
- 6 דברים שישראלים מחפשים לפני בחירת מתקין — כולל ריצוף קיים, תשתית, מי מגיע.
- דפוסים טובים ורעים לאמץ / להימנע.

## שלב 2 — Strategy Agent ✅ הושלם

תוצאה: `18_SECTION_ARCHITECTURE_PLAN.md`

13 מקטעים בסדר CRO-driven:
Header → Hero → Trust strip → Audience/situation → Material guidance → Services (4) → Process → Human/Jeriko → Visual/material → Local area → FAQ → Final CTA → Sticky mobile CTA.

## שלב 3 — Claude Design Refresh ← **הצעד הבא**

תפקיד:
לשמר V0 baseline ולשפר ריתמוס, היררכיה, trust placement ו-WhatsApp-first flow.

**לא עיצוב מחדש. לא redesign from scratch.**

פרומפט מוכן: `19_CLAUDE_DESIGN_REFRESH_BRIEF.md`

לא לכתוב קוד עדיין.

תוצאה צפויה:
- אבחון UX קצר.
- כיוון ויז׳ואלי מעודכן שמשמר V0.
- המלצות hero, trust strip, services, visual section.
- wireframe בעברית RTL, מקטע אחרי מקטע.
- הערות מדויקות לשלב Claude Code.

## שלב 4 — AI Asset Agent

תפקיד:
ליצור תמונות ווידאו זמניים.

חובה:

- להשתמש בקובץ `14_AI_ASSET_AND_VIDEO_WORKFLOW.md`.
- ליצור asset list.
- ליצור prompts.
- לשמור שמות קבצים מסודרים.
- לסמן כל תמונה כ-TEMP_AI_ASSET.
- לא להציג AI כעבודות אמיתיות.

תוצאה:

- image prompts.
- video prompts.
- asset map.
- תמונות זמניות.
- וידאו זמני אם אפשר.

## שלב 5 — Copy Agent

תפקיד:
לכתוב קופי עברי קצר, ברור וממיר.

חובה:

- לא גנרי.
- לא “איכות ללא פשרות”.
- לא claims בלי הוכחה.
- לא עברית מתורגמת מאנגלית.
- CTA חזק: התקשרו / שלחו תמונה בוואטסאפ.
- לא למקד הכול בתיקונים.
- להוביל עם שדרוג בית, התקנות חדשות ורצפה שמרגישה נכון.

תוצאה:

- hero copy.
- services copy.
- process copy.
- trust copy.
- FAQ.
- WhatsApp message templates.

## שלב 6 — Build Agent

תפקיד:
לבנות דף נחיתה.

חובה:

- RTL.
- mobile-first.
- וואטסאפ + טלפון sticky.
- מהיר.
- נגיש.
- לא template.
- להשתמש בתמונות AI זמניות כ-placeholder בלבד.
- להכין את הקוד להחלפה עתידית לתמונות אמיתיות.
- לא לשנות את האסטרטגיה בזמן בנייה.

## שלב 7 — QA Agent

בדיקות:

- מובייל 390px.
- דסקטופ.
- RTL.
- וואטסאפ עובד.
- טלפון עובד.
- טקסטים לא נשברים.
- תמונות נטענות.
- אין claims מומצאים.
- אין תחושת AI / stock template.
- הדף משקף התקנות ושדרוגים, לא רק תיקונים.
- Lighthouse / performance בסיסי.

## פרומפט ראשי להרצת הפרויקט

```text
You are starting a Hebrew RTL landing page project for Jeriko Espinoza, a flooring, parquet, carpet, and deck installation/repair professional in Gush Dan / Central Israel.

Approved concept:
בית חם, ידיים טובות

Approved hero direction:
כשהרצפה עשויה נכון, כל הבית מרגיש אחרת

Business:
Jeriko Espinoza.
Phone / WhatsApp:
+972543962871

Services:
parquet installation, parquet repair, wood parquet, laminate, SPC/PVC, SPC/laminate over existing flooring when the subfloor condition allows it, herringbone, three-layer parquet, wall-to-wall carpets, carpet gluing, carpet stretching using American/Dutch method, stairs, dismantling and installation, home consultation, deck renewal and installation.

Main conversion:
phone calls and WhatsApp.

Strategic correction:
Do not frame the page as repairs only. Many target jobs are new installations and home upgrades: new parquet, SPC/laminate over existing tile when suitable, wall-to-wall carpet, deck installation, and floor renovation. Repairs are important but should not dominate the whole story.

Temporary media strategy:
Use high-quality AI-generated images and AI-generated video placeholders now. Mark them internally as TEMP_AI_ASSET. Later they will be replaced with real Jeriko work photos and videos. Do not present AI as real work.

Language:
All public website copy must be Hebrew.

Layout:
RTL, mobile-first, local Israeli service business.

Tone:
warm, practical, trustworthy, clean, direct, non-generic, non-AI-looking.

Do not invent claims: price, warranty, fast arrival, free quote, years of experience, reviews, brands, best/number one.
```

## החלטת workflow

לא “לחכות לתמונות אמיתיות”. כן לבנות עכשיו עם AI assets זמניים.

לא “אוטומציה עיוורת”. כן אוטומציה עם checkpoints קצרים.

היעד:
להגיע מהר לדף נחיתה עובד, נראה אמיתי, בעברית, עם CTA ברור, ואז להחליף assets כשג׳ריקו יספק תמונות אמיתיות.
