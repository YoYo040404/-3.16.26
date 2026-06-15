# ASSET_PLAN_V3 — ג׳ריקו אספינוזה

## סטטוס

תוכנית נכסים לגרסת בנייה ראשונה.

הנכסים יכולים להיות AI זמניים בשלב הדמו/עבודה, בתנאי שהם מסומנים פנימית:

`TEMP_AI_ASSET — replace with real Jeriko work photo later`

אסור להציג AI או סטוק כאילו הם עבודות אמיתיות של ג׳ריקו.

---

## אסטרטגיית נכסים

הדף לא צריך להראות רק תיקונים.

הנכסים צריכים למכור תחושה של בית אחרי שדרוג או התקנה:

- סלון חם עם רצפה חדשה
- חדר עם פרקט / SPC / למינציה
- שטיח מקיר לקיר שמחמם את החלל
- דק במרפסת או בחצר
- ידיים / פרטי גימור שמראים עבודה מסודרת

התחושה: בית ישראלי אמיתי, נעים, mid-range, לא יוקרתי מדי, לא שואורום, לא AI נוצץ.

---

## מבנה תיקיות מומלץ

```text
public/assets/jeriko/temp-ai/
public/assets/jeriko/real/
public/assets/jeriko/video/
public/assets/jeriko/logo/
```

---

## נכסי Hero

### 1. Hero image desktop

File: `hero-ai-warm-flooring-home-01.webp`

Path: `public/assets/jeriko/temp-ai/hero-ai-warm-flooring-home-01.webp`

Status: `TEMP_AI_ASSET`

Purpose: תחושת בית אחרי התקנת פרקט / SPC / למינציה.

Prompt:

```text
Photorealistic warm Israeli apartment living room after a new parquet or SPC flooring installation, natural oak tone, cozy mid-range home, soft Mediterranean daylight, realistic proportions, clean but lived-in, not luxury, no people, no text, no logos, editorial interior photography, natural light, realistic shadows
```

Replace later with: תמונה אמיתית של בית / סלון / חדר אחרי עבודה של ג׳ריקו.

---

### 2. Hero image mobile

File: `hero-ai-warm-flooring-home-mobile-01.webp`

Path: `public/assets/jeriko/temp-ai/hero-ai-warm-flooring-home-mobile-01.webp`

Status: `TEMP_AI_ASSET`

Purpose: חיתוך מובייל ל-Hero.

Prompt:

```text
Photorealistic vertical mobile crop of a warm Israeli apartment room after new parquet or SPC flooring installation, cozy mid-range home, natural daylight, warm floor texture visible, clean but lived-in, not luxury, no people, no text, no logos
```

Replace later with: גרסת מובייל של תמונת עבודה אמיתית.

---

### 3. Optional hero video loop

File: `hero-ai-warm-flooring-home-loop-01.mp4`

Path: `public/assets/jeriko/video/hero-ai-warm-flooring-home-loop-01.mp4`

Status: `TEMP_AI_ASSET`

Purpose: וידאו לופ עדין ב-Hero או כרקע תומך.

Prompt:

```text
Short realistic 5-second video loop of a warm Israeli apartment living room after new parquet or SPC flooring installation, slow smooth camera glide across the floor, natural daylight, cozy home feeling, no people, no text, no logos, not luxury, realistic footage
```

Use carefully: וידאו שקט, muted, ללא טקסט, ללא פנים, ללא תנועה מוגזמת.

Replace later with: וידאו אמיתי של חלל אחרי עבודה / תהליך עבודה של ג׳ריקו.

---

## נכסי כרטיסי שירות

### 4. פרקטים ו־SPC/למינציה

File: `service-ai-parquet-spc-installation-01.webp`

Path: `public/assets/jeriko/temp-ai/service-ai-parquet-spc-installation-01.webp`

Status: `TEMP_AI_ASSET`

Purpose: כרטיס שירות פרקטים ו־SPC/למינציה.

Prompt:

```text
Photorealistic Israeli apartment room with newly installed SPC or laminate flooring over a prepared existing floor, warm neutral tones, clean skirting boards, realistic home proportions, natural daylight, no people, no text, no logos, not luxury, not showroom
```

Replace later with: תמונה אמיתית של התקנת פרקט / SPC / למינציה.

---

### 5. שטיחים מקיר לקיר

File: `service-ai-carpet-wall-to-wall-01.webp`

Path: `public/assets/jeriko/temp-ai/service-ai-carpet-wall-to-wall-01.webp`

Status: `TEMP_AI_ASSET`

Purpose: כרטיס שירות שטיחים.

Prompt:

```text
Photorealistic wall-to-wall carpet installation in a warm Israeli bedroom or small office, clean neutral carpet, tight professional finish near walls, soft daylight, no people, no text, no logos
```

Replace later with: תמונה אמיתית של שטיח מקיר לקיר.

---

### 6. דקים

File: `service-ai-deck-balcony-01.webp`

Path: `public/assets/jeriko/temp-ai/service-ai-deck-balcony-01.webp`

Status: `TEMP_AI_ASSET`

Purpose: כרטיס שירות דקים.

Prompt:

```text
Photorealistic outdoor wooden deck after renewal or installation, Israeli balcony or patio, warm wood boards, daylight, plants in background, no people, no text, no logos, realistic mid-range home
```

Replace later with: תמונה אמיתית של דק חדש או מחודש.

---

### 7. ידיים / גימור / תיקון

File: `detail-ai-parquet-edge-hands-01.webp`

Path: `public/assets/jeriko/temp-ai/detail-ai-parquet-edge-hands-01.webp`

Status: `TEMP_AI_ASSET`

Purpose: מקטע “איך אני עובד” / אמון / תיקונים וחידושים.

Prompt:

```text
Photorealistic close-up of hands finishing parquet flooring edge near a wall, clean skirting board, warm wood texture, realistic tools, natural daylight, no face, no text, no logos
```

Replace later with: תמונה אמיתית של ג׳ריקו בעבודה, ידיים, מדידה, חיתוך או גימור.

---

## Asset map לבנייה

| File | Section | Purpose | Status | Replace later with |
|---|---|---|---|---|
| `hero-ai-warm-flooring-home-01.webp` | Hero desktop | תחושת בית אחרי התקנה | TEMP_AI_ASSET | בית אמיתי אחרי עבודה |
| `hero-ai-warm-flooring-home-mobile-01.webp` | Hero mobile | חיתוך מובייל | TEMP_AI_ASSET | גרסת מובייל אמיתית |
| `hero-ai-warm-flooring-home-loop-01.mp4` | Hero / visual loop | וידאו תחושה | TEMP_AI_ASSET | וידאו אמיתי |
| `service-ai-parquet-spc-installation-01.webp` | Service card | פרקט/SPC/למינציה | TEMP_AI_ASSET | עבודת התקנה אמיתית |
| `service-ai-carpet-wall-to-wall-01.webp` | Service card | שטיחים מקיר לקיר | TEMP_AI_ASSET | שטיח אמיתי |
| `service-ai-deck-balcony-01.webp` | Service card | דקים | TEMP_AI_ASSET | דק אמיתי |
| `detail-ai-parquet-edge-hands-01.webp` | Process / Trust | ידיים וגימור | TEMP_AI_ASSET | ג׳ריקו בעבודה |

---

## כללי שימוש באתר

1. לא לכתוב “עבודות שלנו” על נכסי AI.
2. לא להשתמש ב-before/after AI כאילו זו עבודה אמיתית.
3. לא להשתמש בפנים AI שמתחזות לג׳ריקו.
4. לא להוסיף טקסט בתוך התמונות.
5. לא להשתמש בתמונה שנראית יוקרתית מדי או כמו שואורום.
6. לא להשתמש בתמונה שנראית אמריקאית מדי.
7. כל alt צריך להיות בעברית ותיאורי, למשל:
   - “סלון חם עם רצפת פרקט”
   - “פרט גימור ליד קיר”
   - “שטיח מקיר לקיר בחדר”
   - “דק עץ במרפסת”

---

## נכסים אמיתיים להחלפה בהמשך

כאשר ג׳ריקו יספק תמונות אמיתיות, להכניס ל:

```text
public/assets/jeriko/real/
```

עדיפות:

1. סלון / חדר אחרי התקנת פרקט או SPC.
2. תמונת עבודה של ג׳ריקו או ידיים בעבודה.
3. שטיח מקיר לקיר בחדר / משרד.
4. דק במרפסת או חצר.
5. מדרגות עם גימור נקי.
6. לפני/אחרי אמיתי אם יש אישור שימוש.

---

## וידאו מומלץ בהמשך

וידאו אמיתי קצר:

- 4–8 שניות.
- צילום איטי של רצפה חדשה או דק.
- אור טבעי.
- בלי דיבור.
- בלי פנים אם אין אישור.
- מתאים ללופ שקט ב-Hero או במקטע תחושה.

---

## הערת בנייה ל-Claude Code

בשלב הבנייה, אם הנכסים עדיין לא קיימים פיזית בתיקייה, לבנות את הקומפוננטים כך שיקבלו את הנתיבים האלה, ולהשתמש ב-placeholder בטוח או background neutral זמני עד שהקבצים יתווספו.

אין לשבור build בגלל קובץ מדיה חסר.
