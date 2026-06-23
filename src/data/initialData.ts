import { Apartment, Testimonial, FAQ } from "../types";

export const INITIAL_APARTMENTS: Apartment[] = [
  {
    id: "pop-art",
    name: "The Pop-Art Pad",
    nameHe: "The Pop-Art Pad",
    sloganHe: "לישון בתוך יצירת אומנות תוססת",
    descriptionHe: "תגידו ביי לעוד חדר מלון קודר ומשעמם. ב-Pop-Art Pad כל פינה היא השראה טהורה ו'סטורי' שמחכה לקרות. שילבנו כאן צבעוניות נועזת, מקרר רטרו אדום ועיצוב קלאסי שפוגש נוחות מודרנית ללא פשרות. מושלם לזוגות, יוצרים, או דיגיטל-נומדס שמחפשים מקום מעורר השראה, רמות ניקיון של חמישה כוכבים וחניה פרטית צמודה שאין לה מחיר.",
    pricePerNight: 550,
    priceMidweek: 550,
    priceWeekend: 650,
    priceOverrides: [
      { id: "over-1", startDate: "2026-07-01", endDate: "2026-07-10", price: 750, labelHe: "חופשת קיץ מבוקשת" }
    ],
    slug: "pop-art-pad",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200"
    ],
    amenities: [
      { id: "parking", labelHe: "חניה פרטית צמודה", icon: "Car" },
      { id: "wifi", labelHe: "WIFI מהיר במיוחד (300Mb)", icon: "Wifi" },
      { id: "coffee", labelHe: "מכונת אספרסו מפנקת", icon: "Coffee" },
      { id: "tv", labelHe: "Smart TV (עם נטפליקס)", icon: "Tv" },
      { id: "kitchen", labelHe: "מטבח רטרו מאובזר", icon: "UtensilsCrossed" },
      { id: "ac", labelHe: "מיזוג אוויר עוצמתי", icon: "Wind" }
    ],
    maxGuests: 4,
    maxChildren: 2,
    cityHe: "תל אביב",
    addressHe: "הרמב\"ם 12, קומה 2",
    parkingInfoHe: "חניה פרטית מספר 4, מסומנת עם שלט של המותג."
  },
  {
    id: "urban-canvas",
    name: "The Urban Canvas",
    nameHe: "The Urban Canvas",
    sloganHe: "ריכוז של סטייל, אמנות ושלווה עירונית",
    descriptionHe: "על גבי קנבס של עיצוב אורבני מתוחכם ומינימליזם נקי, יצרנו את המקום המושלם לברוח אליו. The Urban Canvas מציעה שילוב מעורר השראה בין בטון חשוף, טקסטורות עץ חמימות ופריטי עיצוב אייקוניים ביניהם כורסאות פופ מעוצבות ובר ארוחת בוקר שמזמין לגימות ארוכות של קפה איכותי. הדירה מצוידת בחניה פרטית אקסקלוסיבית, מרפסת שמש אינטימית לקפה של הבוקר ואחלה אנרגיות.",
    pricePerNight: 620,
    priceMidweek: 625,
    priceWeekend: 720,
    priceOverrides: [],
    slug: "urban-canvas",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200"
    ],
    amenities: [
      { id: "parking", labelHe: "חניה פרטית מקורה", icon: "Car" },
      { id: "wifi", labelHe: "WIFI סיבים סופר מהיר", icon: "Wifi" },
      { id: "coffee", labelHe: "בר קפה + קפסולות", icon: "Coffee" },
      { id: "tv", labelHe: "טלוויזיה חכמה 65 אינץ'", icon: "Tv" },
      { id: "balcony", labelHe: "מרפסת שמש קטנה", icon: "Sun" },
      { id: "kitchen", labelHe: "מטבח שף מרווח", icon: "Flame" }
    ],
    maxGuests: 3,
    maxChildren: 1,
    cityHe: "תל אביב",
    addressHe: "הרמב\"ם 12, קומה 2",
    parkingInfoHe: "חניה תת קרקעית מספר 11, כניסה עם שער חשמלי."
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    guestName: "אורטל ויובל לוי",
    rating: 5,
    text: "אלוהים אדירים, איזה מקום מדהים! העיצוב של ה-Pop-Art Pad פשוט עוצר נשימה; הכל כל כך צבעוני ומלא באופטימיות. והחניה הפרטית במרכז העיר היא ממש נכס נדיר. השירות בוואצאפ היה סופר אדיב ומהיר. מומלץ ביותר!",
    date: "מאי 2026",
    apartmentName: "The Pop-Art Pad"
  },
  {
    id: "2",
    guestName: "תומר שגב (דיגיטל נומד)",
    rating: 5,
    text: "בתור מפתח שנמצא המון בדרכים, האינטרנט בדירה היה קריטי עבורי, והוא היה פשוט יוצא מן הכלל (מדדתי 300 מגה יציב). פינות הישיבה נוטפות השראה ומכונת האספרסו נתנה לי את הקיק שצריך בבוקר. הכל נקי ומסודר בצורה מעולה.",
    date: "יוני 2026",
    apartmentName: "The Urban Canvas"
  },
  {
    id: "3",
    guestName: "מיכל ואיתי",
    rating: 5,
    text: "הזמנו ליומיים של הפוגה מהעבודה, והתאהבנו במקום לגמרי. המטבח מאובזר ברמה גבוהה מאוד (המקרר האדום פשוט חלום!), המזרן נוח בטירוף ואיכות שינה מעולה. חווינו הזמנה קלה וחלקה בוואצאפ בלי עמלות תיווך מנופחות.",
    date: "יוני 2026",
    apartmentName: "The Pop-Art Pad"
  }
];

export const INITIAL_FAQS: FAQ[] = [
  {
    question: "איך מתבצע תהליך ההזמנה כאן באתר?",
    answer: "התהליך פשוט, נוח וישיר: אתם בוחרים את הדירה שאהבתם, לוחצים על 'להזמנה מהירה בוואצאפ', בוחרים את התאריכים המבוקשים וכמות האורחים, ולוחצים על הכפתור. המערכת תכין לכם הודעה מעוצבת ומפורטת שתפתח בוואצאפ שלכם ישירות לשיחה איתנו. אנחנו נענה לכם תוך כמה דקות עם אישור זמינות ומחיר סופי ללא עמלות תיווך מיותרות!"
  },
  {
    question: "האם החניה באתר באמת פרטית ובחינם?",
    answer: "לגמרי! לכל אחת מהדירות יש מקום חניה פרטי שמור ומסומן במיוחד עבורכם לאורך כל השהות ללא שום עלות נוספת. אין צורך לחפש חניה ברחוב או לשלם לחניונים יקרים מרוחקים."
  },
  {
    question: "מהן שעות הצ'ק-אין והצ'ק-אאוט?",
    answer: "קבלת הדירה (צ'ק-אין) היא החל מהשעה 15:00. פינוי הדירה (צ'ק-אאוט) הוא עד השעה 11:00. במידה ואתם זקוקים לגמישות מסוימת, צרו איתנו קשר מראש בוואצאפ ונשמח לעשות כל מאמץ לבוא לקראתכם אם הלו\"ז של הדירה מאפשר זאת."
  },
  {
    question: "מה יש במטבחי הדירות?",
    answer: "המטבחים שלנו מאובזרים היטב לבישול קל ואירוח: מקרר (כמו המקרר האדום המפורסם ב-Pop-Art), כיריים עוצמתיים, מיקרוגל, כלי בישול, צלחות, כוסות יין, וכמובן מכונת קפה אספרסו איכותית עם מלאי קפסולות עשיר שיסגור לכם את הפינה בבוקר."
  }
];

export const DEFAULT_WHATSAPP_NUMBER = "972545551234"; // ברירת מחדל הניתנת לעריכה
export const DEFAULT_ADMIN_PASSWORD = "1234"; // סיסמה פשוטה למסך הניהול
export const DEFAULT_BRAND_NAME = "Second Floor";
export const DEFAULT_BRAND_SLOGAN = "דירות אירוח פרימיום בעיצוב צעיר ותוסס";
