# מסך בחירת רכב - תיעוד מלא

## סקירה

מסך בחירת רכב הוא Step 0 בתהליך יצירת בקשת ההלוואה. הוא מאפשר למשתמש לבחור רכב ממגוון מקורות ולהבטיח שכל רכב נבחר עומד בדרישות המערכת.

## מבנה הקובץ

**קובץ:** `src/app/components/loan/Step0VehicleSelection.tsx`

## תכונות עיקריות

### 1. מקורות נתונים (Data Sources)

המערכת תומכת בשני מקורות רכבים:

- **רכבי מגרש** (`inventory`) - רכבים מהמלאי הקיים של המשתמש
- **רכבים מיבואנים** (`importer`) - רכבים זמינים מיבואנים חיצוניים

#### מיישום

```typescript
type VehicleSource = 'inventory' | 'importer';
const [source, setSource] = useState<VehicleSource>('inventory');
```

### 2. ממשק טאבים (Tabs UI)

ממשק מחליף בין המקורות:

```tsx
<div className="flex items-center gap-2 bg-[#f5f5f7] p-1 rounded-xl w-fit">
  <button /* רכבי מגרש */>...</button>
  <button /* רכבים מיבואנים */>...</button>
</div>
```

**עיצוב:**
- Segmented control עם רקע `stone-100` (`#f5f5f7`)
- טאב פעיל: רקע לבן + צל
- טאב לא פעיל: טקסט אפור עם hover

### 3. חיפוש (Search)

שדה חיפוש מסנן רכבים לפי:
- מספר רישוי
- דגם
- יצרן

```typescript
const filteredVehicles = useMemo(() => {
  if (!searchTerm) return activeVehicles;
  const term = searchTerm.toLowerCase();
  return activeVehicles.filter(
    v =>
      v.model.toLowerCase().includes(term) ||
      v.brand.toLowerCase().includes(term) ||
      v.plate.toLowerCase().includes(term)
  );
}, [activeVehicles, searchTerm]);
```

### 4. טבלת רכבים (Vehicles Table)

#### עמודות

| עמודה | תוכן | סגנון |
|-------|------|-------|
| בחירה | Radio button | Emerald-700 כשנבחר |
| דגם | לוגו יצרן + שם + גרסה | Font-semibold 14px |
| שנה | שנת ייצור | Font-medium 14px |
| רישוי | מספר רישוי | Font-mono 13px |
| ק"מ | קילומטראז' | 13px אפור |
| מחיר | מחיר בשקלים | Font-semibold 15px |
| סטטוס | תג סטטוס | Badge בצבע emerald/stone |

#### התנהגות

- **בחירה:** רק רכב אחד יכול להיות נבחר
- **Hover:** שורה מקבלת רקע אפור בהיר
- **Selected:** שורה נבחרת מקבלת רקע `emerald-50/50`
- **אנימציות:** Framer Motion `AnimatePresence` עם layout animations

### 5. סיכום רכב נבחר

כאשר רכב נבחר, מופיע סיכום ויזואלי:

```tsx
<motion.div className="bg-gradient-to-br from-emerald-50 to-green-50">
  <div className="w-10 h-10 rounded-full bg-emerald-700">
    <Check />
  </div>
  <div>
    {selectedVehicle.brand} {selectedVehicle.model} {selectedVehicle.variant}
  </div>
</motion.div>
```

### 6. הוספת רכב (Add Vehicle)

כפתור "+ הוסף רכב" פותח את `AddVehicleDialog`:

```tsx
<AddVehicleDialog>
  <button>+ הוסף רכב</button>
</AddVehicleDialog>
```

הדיאלוג מאפשר:
- זיהוי רכב (מספר רישוי, קוד לוי יצחק, וכו')
- השלמת פרטים
- שמירה במערכת

### 7. המשך (Continue)

כפתור "המשך לפרטים":
- **Enabled:** רק כאשר רכב נבחר
- **Action:** `selectVehicleForFinancing()` + `setActiveStep(1)`
- **עיצוב:** Emerald-700 עם shadow

## מודל נתונים

### מבנה Vehicle

```typescript
interface Vehicle {
  id: string;
  brand: string;
  model: string;
  variant?: string;
  year: number;
  plate: string;
  price: number;
  image: string;
  status: VehicleStatus;
  condition: 'new' | 'used' | 'new_no_plate';
  mileage?: number;
  vehicleType: string;
  prevOwnership: string;
  prevOwnersCount: number;
  engineSize?: string;
  gearType?: string;
  registrationMonth?: number;
  chassisNum?: string;
  identificationMethod?: 'plate' | 'levi_itzhak' | 'transport_ministry' | 'manual';
}
```

### Mock Data

הקובץ כולל mock data:
- `MOCK_INVENTORY_VEHICLES` - 2 רכבים לדוגמה מהמגרש
- `MOCK_IMPORTER_VEHICLES` - 2 רכבים לדוגמה מיבואנים

## State Management

### Local State

```typescript
const [source, setSource] = useState<VehicleSource>('inventory');
const [searchTerm, setSearchTerm] = useState('');
const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(
  currentLoan.selectedVehicleId || null
);
```

### Context State

מתוך `useLoan()`:
- `currentLoan.selectedVehicles` - רשימת הרכבים
- `currentLoan.selectedVehicleId` - ID הרכב הנבחר
- `selectVehicleForFinancing(id)` - פונקציה לבחירת רכב
- `setActiveStep(step)` - מעבר לשלב הבא

## פלטת צבעים

| שימוש | צבע | Tailwind Class |
|-------|-----|----------------|
| טאב פעיל | לבן | `bg-white` |
| רקע לא פעיל | Stone 100 | `bg-[#f5f5f7]` |
| רכב נבחר | Emerald 50 | `bg-emerald-50/50` |
| כפתור ראשי | Emerald 700 | `bg-emerald-700` |
| טקסט ראשי | Stone 900 | `text-[#1d1d1f]` |
| טקסט משני | Stone 500 | `text-[#86868b]` |
| גבולות | Stone 300 | `border-[#d2d2d7]/30` |

## אינטגרציה

### בקובץ ManualFormView.tsx

```typescript
// Import
import { Step0VehicleSelection } from './Step0VehicleSelection';

// Usage
{activeStep === 0 && <Step0VehicleSelection />}
```

## תכונות עתידיות

רשימת שיפורים אפשריים:

- [ ] **אינטגרציה עם API אמיתי** - החלפת mock data בקריאות API
- [ ] **פילטרים מתקדמים** - לפי שנה, מחיר, יצרן
- [ ] **מיון** - לפי מחיר, שנה, ק"מ
- [ ] **תמונות רכב** - הצגת תמונות אמיתיות במקום placeholders
- [ ] **Pagination** - עבור רשימות ארוכות
- [ ] **השוואה** - השוואה בין מספר רכבים
- [ ] **שמירת מועדפים** - סימון רכבים מועדפים
- [ ] **ייבוא מקובץ** - ייבוא רשימת רכבים מאקסל/CSV
- [ ] **ולידציה משופרת** - בדיקת שדות חסרים לפי מקור הרכב
- [ ] **היסטוריית בחירות** - שמירת היסטוריית רכבים שנבחרו

## בדיקות נדרשות

- ✅ בחירת רכב ממגרש
- ✅ בחירת רכב מיבואן
- ✅ החלפה בין טאבים
- ✅ חיפוש רכבים
- ✅ הוספת רכב חדש
- ✅ המשך לשלב הבא
- ⚠️ טיפול ברכב ללא שדות חובה
- ⚠️ טיפול ברשימה ריקה
- ⚠️ Responsive design (מובייל)

## הערות למפתחים

1. **Mock Data** - יש להחליף ב-API אמיתי בייצור
2. **Source Management** - כרגע ה-source לא משפיע על נתונים אמיתיים
3. **Validation** - כדאי להוסיף ולידציה לשדות חובה לפי סוג המקור
4. **Performance** - עבור רשימות גדולות, כדאי לשקול virtualization
5. **Accessibility** - להוסיף ARIA labels וניווט מקלדת
