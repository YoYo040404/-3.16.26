# 14_AI_ASSET_AND_VIDEO_WORKFLOW — יצירת תמונות ווידאו זמניים ב-AI

## מטרת הקובץ

הפרויקט לא מחכה לתמונות אמיתיות מג׳ריקו. בשלב הראשון מייצרים תמונות ווידאו זמניים ב-AI כדי לבנות דף נחיתה מלא, מקצועי ונראה אמיתי ככל האפשר.

כאשר יגיעו תמונות אמיתיות — מחליפים את ה-AI assets בלי לשנות את מבנה הדף.

## כלל חשוב

מותר להשתמש בתמונות AI כ-placeholder איכותי בגרסת עבודה/דמו.

אסור להציג אותן כאילו הן עבודות אמיתיות של ג׳ריקו.

באתר עצמו לא חייבים לכתוב “AI image”, אבל בתוך הקוד / docs / asset map חובה לסמן:

`TEMP_AI_ASSET — replace with real Jeriko work photo later`

## אסטרטגיית נכסים V3

הדף לא צריך להציג רק תיקונים. התמונות צריכות למכור את התחושה של בית אחרי שדרוג או התקנה:

- סלון חם עם רצפה חדשה
- חדר עם פרקט / SPC / למינציה
- שטיח מקיר לקיר שמחמם את החלל
- דק במרפסת או חצר
- ידיים / פרטי גימור שמראים עבודה מסודרת

## מה צריך ליצור ב-AI

### 1. Hero image / video

מטרה: לפתוח את הדף בתחושה של בית אחרי עבודה נכונה.

סגנון:

- דירה ישראלית מודרנית אך רגילה.
- רצפת עץ / SPC / למינציה חמה.
- אור טבעי.
- נקי, לא יוקרתי מדי.
- לא שואורום.
- בלי אנשים מזוהים.
- בלי לוגואים.
- בלי טקסט בתוך התמונה.

שימוש:

- תמונת hero ראשית.
- וידאו hero קצר של 4–6 שניות אם הכלי מאפשר.

### 2. Service cards

ליצור 3–4 תמונות מרכזיות בלבד כדי לא ליצור גריד AI גנרי:

- פרקטים / SPC / למינציה אחרי התקנה.
- שטיח מקיר לקיר בחדר או משרד.
- דק במרפסת / חצר.
- פרט תיקון / גימור / ידיים בעבודה.

### 3. Before / After placeholders

מותר לתכנן placeholders, אבל לא להציג אותם כ“עבודות שלנו”.

רעיונות:

- ריצוף ישן → רצפה חדשה.
- חדר רגיל → חדר עם שטיח מקיר לקיר.
- דק ישן → דק מחודש.
- תיקון פרקט שהתנפח.

להיזהר:

- לא לכתוב “עבודה שביצענו”.
- לא להציג כתמונה אמיתית של לקוח.
- לא להוסיף טקסט בתוך התמונה.

### 4. Process visuals

תמונות קטנות לתהליך:

- ייעוץ בבית הלקוח.
- מדידה.
- הכנת התשתית.
- התקנה.
- גימור.

### 5. Trust / detail shots

תמונות מקרו:

- חיבור בין לוחות.
- פינה ליד קיר / פנל.
- מרקם עץ.
- שטיח מתוח.
- מדרגת עץ.
- מעבר בין ריצוף קיים לפרקט/SPC.

## Prompt style לתמונות

להשתמש באנגלית ליצירת תמונות.

### Hero — בית אחרי התקנה

```text
Photorealistic warm Israeli apartment living room after a new parquet or SPC flooring installation, natural oak tone, cozy mid-range home, soft Mediterranean daylight, realistic proportions, clean but lived-in, not luxury, no people, no text, no logos, editorial interior photography, natural light, realistic shadows
```

### SPC / למינציה על ריצוף קיים — כשהתשתית מתאימה

```text
Photorealistic Israeli apartment room with newly installed SPC or laminate flooring over a prepared existing floor, warm neutral tones, clean skirting boards, realistic home proportions, natural daylight, no people, no text, no logos, not luxury, not showroom
```

### פרקט פישבון

```text
Photorealistic close-up of a newly installed herringbone wood parquet floor in a modern Israeli apartment, warm oak tone, precise installation, clean skirting boards, natural daylight, no people, no text, no logos, realistic interior photography
```

### שטיח מקיר לקיר

```text
Photorealistic wall-to-wall carpet installation in a warm Israeli bedroom or small office, clean neutral carpet, tight professional finish near walls, soft daylight, no people, no text, no logos
```

### דק

```text
Photorealistic outdoor wooden deck after renewal or installation, Israeli balcony or patio, warm wood boards, daylight, plants in background, no people, no text, no logos, realistic mid-range home
```

### ידיים / גימור

```text
Photorealistic close-up of hands finishing parquet flooring edge near a wall, clean skirting board, warm wood texture, realistic tools, natural daylight, no face, no text, no logos
```

## Prompt style לווידאו

```text
Short realistic 5-second video loop of a warm Israeli apartment living room after new parquet or SPC flooring installation, slow smooth camera glide across the floor, natural daylight, cozy home feeling, no people, no text, no logos, not luxury, realistic footage
```

```text
Short 5-second realistic video, close low-angle camera movement over a newly installed herringbone parquet floor, warm wood texture, precise pattern, natural daylight, no people, no text, no logos
```

## יחס תמונות מומלץ

- Hero desktop: 16:9 או 21:9.
- Hero mobile: 4:5 או 9:16 crop.
- Service cards: 4:3.
- Detail shots: 1:1 או 4:3.
- לפני/אחרי: רק אם מסומן כ-placeholder ולא כעבודה אמיתית.

## שמות קבצים מומלצים

```text
hero-ai-warm-flooring-home-01.webp
hero-ai-warm-flooring-home-mobile-01.webp
service-ai-parquet-spc-installation-01.webp
service-ai-carpet-wall-to-wall-01.webp
service-ai-deck-balcony-01.webp
detail-ai-parquet-edge-hands-01.webp
process-ai-home-consultation-measuring-01.webp
```

## איך לשפוט תמונות AI

תמונה טובה:

- נראית טבעית.
- הרצפה נראית אמיתית.
- החלל מרגיש כמו דירה ישראלית רגילה.
- אין טקסט או עיוותים.
- אין ידיים מוזרות.
- אין כלי עבודה לא הגיוניים.
- לא יוקרתי מדי.
- לא אמריקאי מדי.
- לא נראה כמו stock photo זול.

תמונה חלשה:

- רצפה מבריקה מדי.
- חדר ענק ולא ישראלי.
- ידיים / אנשים מעוותים.
- טקסט מוזר.
- תחושת showroom / luxury.
- סצנה לא קשורה לשירות.

## שילוב באתר

כל asset AI צריך להיכנס ל-asset map:

| File | Section | Purpose | Status | Replace later with |
|---|---|---|---|---|
| hero-ai-warm-flooring-home-01.webp | Hero | תחושת בית אחרי התקנה | TEMP_AI_ASSET | בית אמיתי אחרי התקנה |
| service-ai-parquet-spc-installation-01.webp | Services | פרקט/SPC/למינציה | TEMP_AI_ASSET | עבודת התקנה אמיתית |
| service-ai-carpet-wall-to-wall-01.webp | Services | שטיחים | TEMP_AI_ASSET | שטיח אמיתי |
| service-ai-deck-balcony-01.webp | Services | דקים | TEMP_AI_ASSET | דק אמיתי |
| detail-ai-parquet-edge-hands-01.webp | Process / Trust | ידיים וגימור | TEMP_AI_ASSET | ג׳ריקו בעבודה |
