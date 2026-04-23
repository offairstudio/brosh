# Company Entity Implementation

## סקירה כללית

המערכת תומכת כעת בשני סוגי בקשות:
- **אדם פרטי** (`entityType: 'private'`) - ברירת מחדל
- **חברה** (`entityType: 'company'`) - לבקשות מימון עבור תאגידים

## מבנה נתונים

### שדה Entity Type
```typescript
entityType: 'private' | 'company'
```

### שדות חברה ב-LoanApplication

#### פרטי חברה בסיסיים
```typescript
companyName?: string;          // שם החברה
companyId?: string;            // ח.פ
companyType?: string;          // סוג התאגיד (ltd, sole_proprietor, partnership, ngo, other)
incorporationDate?: string;    // תאריך התאגדות
companyEmail?: string;         // דוא"ל החברה
companyPhone?: string;         // טלפון החברה
companyAddress?: string;       // כתובת החברה
companyCity?: string;          // עיר החברה
```

#### פרטי חברה נוספים
```typescript
// מורשה חתימה
signatoryName?: string;        // שם מורשה חתימה
signatoryId?: string;          // ת.ז מורשה חתימה
signatoryTitle?: string;       // תפקיד מורשה חתימה
signatoryPhone?: string;       // טלפון מורשה חתימה

// פעילות עסקית
companyRevenue?: number;       // מחזור שנתי
numberOfEmployees?: number;    // מספר עובדים
businessActivity?: string;     // תחום פעילות
businessActivityOther?: string; // תיאור פעילות אחר
yearsInBusiness?: number;      // שנות פעילות
```

## רכיבי UI

### EntitySelector
**מיקום:** `src/app/components/loan/EntitySelector.tsx`

בורר בולט המופיע בראש מסך "פרטים בסיסיים" (Step 1), מאפשר בחירה בין:
- אדם פרטי - עם אייקון User
- חברה - עם אייקון Building2

**תכונות:**
- עיצוב בסגנון Apple נקי
- אנימציות Framer Motion
- אינדיקטור בחירה ויזואלי
- תמיכה ב-RTL

### שדות החברה

#### Step 1 - פרטים בסיסיים (Level A)
**מיקום:** `src/app/components/loan/ManualFormView.tsx`

**כאשר `entityType === 'company'`:**

1. קטע **"פרטי חברה"** (מוצג רק לחברה):
   - שם החברה *
   - ח.פ / מספר תאגיד *
   - סוג התאגיד *
   - תאריך התאגדות
   - דוא"ל החברה
   - טלפון החברה
   - כתובת החברה
   - עיר

2. קטע **"פרטי נציג החברה / לווה"** (מוצג תמיד):
   - שם פרטי *
   - שם משפחה *
   - תעודת זהות *
   - טלפון נייד *
   - תאריך לידה

**שדות אלו נשלחים בשידור הראשון** (Level A)

**כאשר `entityType === 'private'`:**
- רק קטע "פרטי לווה" (אותם שדות כמו "נציג החברה")

#### Step 2 - השלמת פרטים (Level B)
**מיקום:** `src/app/components/loan/Step2CompletionDetails.tsx`

**כאשר `entityType === 'company'`:**
- פרטים אישיים של הנציג (תאריכים, מצב משפחתי, מגדר)
- כתובת ודיור של הנציג
- תעסוקה והכנסות הנציג
- **פרטי חברה נוספים** (חדש):
  - מורשה חתימה (שם, ת.ז, תפקיד, טלפון)
  - פעילות עסקית (תחום, שנות פעילות, מספר עובדים, מחזור שנתי)
- בן/בת זוג (אם נשוי)
- אמצעי תשלום
- אשראי עבור צד ג'
- הצהרות וציות
- הסכמות

**כאשר `entityType === 'private'`:**
- פרטים אישיים
- כתובת ודיור
- תעסוקה והכנסות
- בן/בת זוג (אם נשוי)
- אמצעי תשלום
- אשראי עבור צד ג'
- הצהרות וציות
- הסכמות

## התנהגות המערכת

### שמירת State
- כאשר המשתמש מחליף מ-"חברה" ל-"אדם פרטי", נתוני החברה **נשמרים** ב-draft
- כאשר חוזרים ל-"חברה", הערכים הקודמים **משוחזרים** אוטומטית
- השדות מוצגים/מוסתרים דינמית לפי `entityType`

### Validation
- כאשר `entityType = 'private'` → רק שדות אדם פרטי מאומתים
- כאשר `entityType = 'company'` → גם שדות החברה מאומתים (ב-Additional Details step)

### השפעה על המערכת
המערכת צריכה לטפל ב-`entityType` במקומות הבאים:
- ✅ שמירה ב-Database
- ✅ פילטור ב-Dashboard (רשימת בקשות)
- ✅ תצוגה (תג "חברה" / "פרטי" ברשימת בקשות)
- ⚠️ לוגיקה downstream (לשקול השפעה על תנאי מימון, מסמכים נדרשים, וכו')

## קבצים שהשתנו

1. **LoanContext.tsx** - הוספת שדות חברה ו-entityType
2. **EntitySelector.tsx** - רכיב בחירה חדש
3. **ManualFormView.tsx** - שילוב EntitySelector ב-Step 1
4. **Step2CompletionDetails.tsx** - הוספת קטעי חברה

## דוגמת שימוש

```typescript
// בקריאת הנתונים
const entityType = currentLoan.entityType;
const isCompany = entityType === 'company';

// תצוגה מותנית
{isCompany && (
  <div>
    <h3>{currentLoan.companyName}</h3>
    <p>ח.פ: {currentLoan.companyId}</p>
  </div>
)}

// עדכון
updateLoanField('entityType', 'company');
updateLoanField('companyName', 'חברת הדוגמה בע"מ');
```

## הערות למפתחים

- כל השדות הם **אופציונליים** - רק שדות מסוימים מסומנים `required` ב-UI
- השדות מכבדים את מנגנון ה-**auto-fill** הקיים (AI tags וכו')
- תמיכה מלאה ב-**field locking** לפי שלבים
- עיצוב עקבי עם שאר המערכת (Tailwind v4, Emerald/Stone palette)
