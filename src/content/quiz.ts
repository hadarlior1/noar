// Knowledge check at the end of each module (modules 1-7; the welcome module has none).
// Every answer is taken from the step scripts in lessons.ts (`source` = the step it comes from).
export interface QuizQuestion {
  source: string; // step id, e.g. "4.1"
  he: { q: string; options: string[]; explain: string };
  en: { q: string; options: string[]; explain: string };
  answer: number; // index of the correct option (same order in he and en)
}

export const quiz: Record<string, QuizQuestion[]> = {
  "1": [
    {
      source: "1.2",
      he: { q: "איך נכנסים למסך \"חיפוש פנייה לחוק\"?", options: ["בשולחן העבודה של התפריט הראשי לוחצים על \"חוקים\"", "רק מתוך תיק הלקוח", "דרך מסך ניהול משימות"], explain: "לוחצים על \"חוקים\" בשולחן העבודה של התפריט הראשי, וכך מגיעים לכל פנייה בלי להיכנס לתיק הלקוח." },
      en: { q: "How do you reach the Law Referral Search screen?", options: ["Click Laws on the main menu's desktop", "Only from the client file", "Through the task management screen"], explain: "Click Laws on the main menu's desktop, which reaches any referral without opening the client file." },
      answer: 0,
    },
    {
      source: "1.3",
      he: { q: "אילו פניות מוצגות בברירת המחדל?", options: ["כל הפניות ברשות, בכל הסטטוסים", "הפניות שפתח העו\"ס המחובר, בסטטוס \"פתוח\"", "רק פניות אנונימיות"], explain: "בברירת המחדל מוצגות הפניות שפתח העו\"ס המחובר, בסטטוס \"פתוח\", ורק בתחומי החוק שיש לו הרשאה אליהם." },
      en: { q: "Which referrals are shown by default?", options: ["All referrals in the authority, any status", "Those opened by the logged-in social worker, with status Open", "Only anonymous referrals"], explain: "By default you see the referrals opened by the logged-in social worker, with status Open, in law areas they may access." },
      answer: 1,
    },
  ],
  "2": [
    {
      source: "2.3",
      he: { q: "מה קורה כשמסמנים \"האם מדובר בפנייה אנונימית\"?", options: ["הפנייה נסגרת מיד", "אפשר לפתוח את הפנייה גם בלי פרטי הזהות של הלקוח", "הפנייה מועברת לרשות אחרת"], explain: "בפנייה אנונימית המערכת מאפשרת לפתוח את הפנייה גם בלי פרטי הזהות של הלקוח." },
      en: { q: "What happens when you check Is this an anonymous referral?", options: ["The referral closes at once", "You can open the referral without the client's identity details", "The referral moves to another authority"], explain: "For an anonymous referral the system lets you open it without the client's identity details." },
      answer: 1,
    },
    {
      source: "2.5",
      he: { q: "הדיווח נוגע לשני ילדים מתיקים משפחתיים שונים. מה עושים?", options: ["פותחים פנייה אחת ומצרפים את שניהם", "פותחים פנייה נפרדת לכל ילד", "לא פותחים פנייה"], explain: "לקוחות מתיקים משפחתיים שונים לא מצרפים לאותה פנייה: לכל אחד פותחים פנייה משלו." },
      en: { q: "A report concerns two children from different family files. What do you do?", options: ["Open one referral and add both", "Open a separate referral for each child", "Open no referral"], explain: "Clients from different family files are not added to the same referral: each gets their own." },
      answer: 1,
    },
  ],
  "3": [
    {
      source: "3.3",
      he: { q: "איך מצרפים לפנייה בן משפחה נוסף?", options: ["לוחצים על \"הוסף מקבל שירות\"", "פותחים פנייה חדשה מהתפריט הראשי", "לוחצים על \"אנשי קשר\""], explain: "בחלק \"פרטי מקבל השירות\" לוחצים על \"הוסף מקבל שירות\" וממלאים את פרטיו." },
      en: { q: "How do you add another family member to the referral?", options: ["Click Add Service Recipient", "Open a new referral from the main menu", "Click Contacts"], explain: "In Service Recipient Details click Add Service Recipient and fill in their details." },
      answer: 0,
    },
    {
      source: "3.8",
      he: { q: "מתי מופיע הכפתור \"העברה לרשות אחרת\"?", options: ["בכל פנייה פתוחה", "כשסיבת הסגירה היא \"הועבר לרשות אחרת\"", "כשהקטין מגיע לגיל 18"], explain: "הכפתור מופיע כשסוגרים את הפנייה וסיבת הסגירה היא \"הועבר לרשות אחרת\"." },
      en: { q: "When does the Transfer to Another Authority button appear?", options: ["In every open referral", "When the closing reason is Transferred to another authority", "When the minor turns 18"], explain: "It appears when the referral is closed with the reason Transferred to another authority." },
      answer: 1,
    },
  ],
  "4": [
    {
      source: "4.3",
      he: { q: "מה מקבלים אחרי \"בחירת החוק הרלוונטי\"?", options: ["את הפעילויות המומלצות לעו\"ס בתהליך ההתערבות", "את רשימת כל הפניות ברשות", "תעודת סיום"], explain: "אחרי בחירת החוק המערכת מציגה את הפעילויות המומלצות לעו\"ס במסגרת ההתערבות." },
      en: { q: "What do you get after Choose the Relevant Law?", options: ["The activities recommended for the social worker", "The list of all referrals in the authority", "A certificate"], explain: "After choosing the law, the system shows the activities recommended for the social worker." },
      answer: 0,
    },
    {
      source: "4.4",
      he: { q: "איך נכנסים לפעילות שנוספה כדי לעדכן בה נתונים?", options: ["לחיצה כפולה על שם הפעילות", "לחיצה על \"הוספת הפעולה\" שוב", "דרך גיליון הטיפול בלבד"], explain: "כדי להיכנס לפעילות ולעדכן בה נתונים לוחצים לחיצה כפולה על שם הפעילות ברשימה." },
      en: { q: "How do you open an added activity to update it?", options: ["Double-click the activity name", "Click Add Action again", "Only through the treatment sheet"], explain: "Double-click the activity name in the list to open it and update its data." },
      answer: 0,
    },
  ],
  "5": [
    {
      source: "5.2",
      he: { q: "איזה מסמך אפשר למלא ולהדפיס בטופס \"דיווח למשטרה\" בחוק נוער?", options: ["דיווח על קטינים חסרי ישע", "תסקיר לבית המשפט", "פרוטוקול ועדה"], explain: "בחוק נוער אפשר למלא בטופס את הדיווח על קטינים חסרי ישע ולהדפיס אותו מהמערכת." },
      en: { q: "Which document can you fill in and print in the Report to Police form in youth law?", options: ["The report on helpless minors", "A court report", "A committee protocol"], explain: "In youth law the form lets you fill in and print the report on helpless minors." },
      answer: 0,
    },
    {
      source: "5.1",
      he: { q: "איך מתעדים שינוי בסוג ההתערבות?", options: ["פותחים טופס חדש לגמרי", "לוחצים על \"שינוי סוג ההתערבות\" באותו טופס", "סוגרים את ההתערבות ופותחים חדשה"], explain: "שינוי לא נפתח בטופס נפרד: לוחצים על \"שינוי סוג ההתערבות\" כדי לראות את כל השינויים ברצף." },
      en: { q: "How do you record a change of intervention type?", options: ["Open a whole new form", "Click Change Intervention Type in the same form", "Close the intervention and open a new one"], explain: "A change is not a separate form: click Change Intervention Type to keep all changes in sequence." },
      answer: 1,
    },
  ],
  "6": [
    {
      source: "6.2",
      he: { q: "איך פותחים את טופס קבלת ההחלטה כשמגיעה תשובת בית המשפט?", options: ["מתוך טופס הבקשה, בלחיצה על \"צור קבלת החלטה\"", "מהתפריט הראשי", "בלחיצה על \"מידע עזר\""], explain: "את טופס קבלת ההחלטה פותחים מתוך טופס הבקשה, בלחיצה על \"צור קבלת החלטה\"." },
      en: { q: "How do you open the decision form when the court answers?", options: ["From the request form, with Create Decision", "From the main menu", "With Help Information"], explain: "Open the decision form from the request form by clicking Create Decision." },
      answer: 0,
    },
    {
      source: "6.3",
      he: { q: "מתי נשלחת לעו\"ס תזכורת שתוקף החלטה עומד לפוג?", options: ["יום לפני תאריך הסיום", "שבועיים לפני תאריך הסיום", "חודש אחרי תאריך הסיום"], explain: "שבועיים לפני תאריך הסיום נשלחת לעו\"ס מנהל ההתערבות משימת תזכורת." },
      en: { q: "When does the social worker get a reminder that a decision is expiring?", options: ["A day before the end date", "Two weeks before the end date", "A month after the end date"], explain: "Two weeks before the end date, the managing social worker gets a reminder task." },
      answer: 1,
    },
  ],
  "7": [
    {
      source: "7.2",
      he: { q: "מאיזה שלב מוצג נער ברשימה \"ילדים בגיל 18 עם התערבות פעילה\"?", options: ["משבועיים לפני שהוא מגיע לגיל 18", "רק אחרי גיל 21", "מגיל 16"], explain: "ברשימה מוצגות התערבויות פעילות של נערים החל משבועיים לפני שהם מגיעים לגיל 18." },
      en: { q: "From when is a youth listed under Children Aged 18 with an Active Intervention?", options: ["From two weeks before turning 18", "Only after 21", "From age 16"], explain: "The list shows active interventions of youths from two weeks before they turn 18." },
      answer: 0,
    },
    {
      source: "7.1",
      he: { q: "מה עושה לחיצה כפולה על שם מקבל השירות ברשימת ההחלטות לקראת סיום?", options: ["מוחקת את ההחלטה", "מעבירה להתערבות הרלוונטית", "מדפיסה את הרשימה"], explain: "לחיצה כפולה על שם מקבל השירות מעבירה את העו\"ס להתערבות הרלוונטית." },
      en: { q: "What does double-clicking a name in the decisions-ending list do?", options: ["Deletes the decision", "Opens the relevant intervention", "Prints the list"], explain: "Double-clicking the name takes the social worker to the relevant intervention." },
      answer: 1,
    },
  ],
};
