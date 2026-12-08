import React, { useState, useEffect, useRef, useMemo } from "react";
import ReactMarkdown from "react-markdown";
import logoImg from "./assets/logo.png";
import sayeretWings from "./assets/units/sayeret_wings.jpg";
import shayetetWings from "./assets/units/shayetet_wings.jpg";
import shaldagWings from "./assets/units/shaldag_wings.jpg";
import unit669Wings from "./assets/units/669_wings.jpg";
import chovlimWings from "./assets/units/chovlim_wings.jpg";
import tayasWings from "./assets/units/tayas_wings.jpg";
import maglanWings from "./assets/units/maglan_wings.jpg";
import duvdevanWings from "./assets/units/duvdevan_wings.jpg";
import agozWings from "./assets/units/agoz_wings.jpg";
import okatzWings from "./assets/units/okatz_wings.jpg";
import yahalomWings from "./assets/units/yahalom_wings.jpg";
import tzanhanimWings from "./assets/units/tzanhanim_wings.jpg";
import submarinesWings from "./assets/units/submarines_wings.jpg";
import unit504Wings from "./assets/units/unit504_wings.jpg";
import coralWings from "./assets/units/coral_wings.jpg";
import lotarWings from "./assets/units/lotar_wings.jpg";
import unit5515Wings from "./assets/units/unit5515_wings.jpg";
import yamasWings from "./assets/units/yamas_wings.jpg";
import givatiWings from "./assets/units/givati_wings.jpg";
import golaniWings from "./assets/units/golani_wings.jpg";
import nachalWings from "./assets/units/nachal_wings.jpg";
import kharuvWings from "./assets/units/kharuv_wings.jpg";
import unit5353Wings from "./assets/units/unit5353_wings.jpg";
import unit888Wings from "./assets/units/unit888_wings.jpg";
import yaltamWings from "./assets/units/yaltam_wings.jpg";
import sanfirWings from "./assets/units/sanfir_wings.jpg";
import {
  Home, MessageSquare, BookOpen, User, Shield, Users, ClipboardCheck, Camera, Image as ImageIcon, Copy, ChevronUp, Mic, Edit2, Wind, Anchor, Plane, Footprints, AlertTriangle, Crosshair, Trophy, Activity, Waves, Mail, RefreshCw, Phone,
  TrendingUp, Check, X, Plus, Trash2, Send, Clock, Target, Dumbbell, Award,
  MapPin, ChevronDown, Gauge as GaugeIcon, Gauge, HelpCircle, Lightbulb, Zap, BarChart3, Newspaper, Flame, Compass, Eye, EyeOff,
  HeartPulse, Timer, Loader2, ShieldAlert, Siren, CalendarDays, ChevronRight,
  ChevronLeft, CheckCircle2, Lock, LogOut, Heart, Bot, Sparkles, Star, Sun, Moon, Pencil, Ruler, Scale, QrCode, BadgeCheck, Cake, Repeat, ListChecks, LayoutGrid, Layers, Maximize2, Share2, PlusSquare, Download, MoreVertical } from "lucide-react";
import {
  SUPABASE_URL as CFG_SUPABASE_URL,
  SUPABASE_ANON_KEY as CFG_SUPABASE_ANON_KEY,
  GEMINI_API_KEY as CFG_GEMINI_API_KEY,
  NETWORK_CODE as CFG_NETWORK_CODE,
} from "./config.js";

// Reads a Vite env var if present (Netlify-style deployment). Returns "" if unset
// or unavailable, so the app degrades to local-storage demo mode instead of
// crashing rather than a blank white screen.
function envVar(name) {
  try {
    return (import.meta.env && import.meta.env[name]) || "";
  } catch (e) {
    return "";
  }
}

// A config.js value counts as "set" only once the placeholder text has actually
// been replaced - this is what makes the app cleanly fall back to local mode
// automatically until real keys are pasted in, instead of trying (and failing)
// to fetch from a URL that's literally the Hebrew placeholder string.
function resolveConfig(envValue, hardcodedValue) {
  if (envValue) return envValue;
  if (hardcodedValue && !hardcodedValue.includes("הדבק_כאן")) return hardcodedValue;
  return "";
}

/**
 * ⚙️ CONFIG — reads from src/config.js (paste your real keys there - the intended
 * setup for GitHub Pages, since Pages serves static files with no env var system).
 * Real environment variables (VITE_*, e.g. on Netlify) take priority if present,
 * so the same code works on either host without edits.
 *
 * ADMIN_INVITE_CODE is intentionally NOT here anymore — see README.md: admin
 * self-signup via a client-side code was a real security gap (anyone reading the
 * bundle could find the code and self-promote). The first admin is now set once,
 * directly in Supabase's SQL editor; every other admin is promoted from inside
 * the app by an existing admin, enforced by RLS — not by a string in the JS bundle.
 */
const CONFIG = {
  GEMINI_API_KEY: resolveConfig(envVar("VITE_GEMINI_API_KEY"), CFG_GEMINI_API_KEY),
  NETWORK_CODE: resolveConfig(envVar("VITE_NETWORK_CODE"), CFG_NETWORK_CODE),
  SUPABASE_URL: resolveConfig(envVar("VITE_SUPABASE_URL"), CFG_SUPABASE_URL),
  SUPABASE_ANON_KEY: resolveConfig(envVar("VITE_SUPABASE_ANON_KEY"), CFG_SUPABASE_ANON_KEY),
};

/* ============================== MOCK / STATIC DATA ============================== */

const UNITS = [
  { id: "sayeret", name: "סיירת מטכ״ל", tagline: "מצוינות וחשיבה מחוץ לקופסה", text: "text-yellow-500", border: "border-yellow-600", hex: "#eab308", req: "ריצת 2 ק״מ מתחת ל-9 דק׳, מבחני מיון פיזיים ומנטליים קשוחים", image: sayeretWings },
  { id: "maglan", name: "מגלן", tagline: "עומק, דיוק וטכנולוגיה", text: "text-red-400", border: "border-red-800", hex: "#ef4444", req: "ניווטים ארוכים, הסוואה, אמל״ח מסווג", image: maglanWings },
  { id: "duvdevan", name: "דובדבן", tagline: "הטמעות ולוחמה בשטח בנוי", text: "text-rose-400", border: "border-rose-700", hex: "#fb7185", req: "לוחמה בשטח בנוי, קור רוח, הטמעות", image: duvdevanWings },
  { id: "agoz", name: "אגוז", tagline: "לוחמת גרילה ושטח פתוח", text: "text-orange-500", border: "border-orange-800", hex: "#f97316", req: "שטח הררי וסבוך, נחישות קיצונית", image: agozWings },
  { id: "shayetet", name: "שייטת 13", tagline: "עבודה תחת קור קיצוני וסוסיות", text: "text-cyan-400", border: "border-cyan-500", hex: "#22d3ee", req: "שחייה ארוכה, צלילה חופשית, עומס נפשי גבוה", image: shayetetWings },
  { id: "shaldag", name: "שלדג", tagline: "קשיחות ושאיפה לטוב ביותר", text: "text-blue-400", border: "border-blue-500", hex: "#60a5fa", req: "ניווט שטח, קפיצות צניחה, כושר גופני עילי", image: shaldagWings },
  { id: "669", name: "יחידה 669", tagline: "עבודה תחת לחץ", text: "text-emerald-400", border: "border-orange-500", hex: "#fb923c", req: "חילוץ הרים, עזרה ראשונה קרבית, סיבולת גבוהה", image: unit669Wings },
  { id: "chovlim", name: "חובלים", tagline: "אתגר אינטלקטואלי ופיזי", text: "text-slate-100", border: "border-slate-300", hex: "#e2e8f0", req: "לימודי פיקוד, ניווט ימי, משמעת גבוהה", image: chovlimWings },
  { id: "tayas", name: "טייס", tagline: "אחריות וזיכרון למופת", text: "text-sky-300", border: "border-sky-400", hex: "#38bdf8", req: "מבדקים פסיכוטכניים, ריכוז גבוה, כושר גופני מלא", image: tayasWings },
  { id: "okatz", name: "עוקץ", tagline: "זיקה לבעלי חיים ועצמאות מוחלטת", text: "text-pink-400", border: "border-pink-600", hex: "#db2777", req: "מיון עוקץ, יכולת עבודה עם כלבים, כושר גופני גבוה", image: okatzWings },
  { id: "yahalom", name: "יהל״ם", tagline: "דיוק כירורגי וקור רוח", text: "text-stone-300", border: "border-stone-500", hex: "#78716c", req: "גיבוש יהל״ם, כוח שריר, עבודה בחללים סגורים", image: yahalomWings },
  { id: "tzanhanim", name: "צנחנים", tagline: "רוח התנדבות וגאוות יחידה", text: "text-red-500", border: "border-red-900", hex: "#991b1b", req: "גיבוש צנחנים, סיבולת ריצה, מסעות ואלונקות", image: tzanhanimWings },
  { id: "submarines", name: "צוללות - שייטת 7", tagline: "חוסן נפשי ועבודת צוות סגורה", text: "text-indigo-400", border: "border-indigo-700", hex: "#1e3a8a", req: "גיבוש חובלים/צוללות, עמידות נפשית למרחב סגור", image: submarinesWings },
  { id: "unit504", name: "יחידה 504", tagline: "אינטליגנציה רגשית ובגרות נפשית", text: "text-violet-400", border: "border-violet-600", hex: "#7c3aed", req: "כושר שטח, שפות זרות, מיונים פסיכולוגיים", image: unit504Wings },
  { id: "coral", name: "יחידת קורל", tagline: "סיווג עמוק ומשמעת ברזל", text: "text-teal-400", border: "border-teal-600", hex: "#14b8a6", req: "כושר חי״ר עילי, עמידה בסיווג ביטחוני גבוה", image: coralWings },
  { id: "lotar", name: "יחידת הלוט״ר", tagline: "הדרכה ודיוק כירורגי", text: "text-zinc-400", border: "border-zinc-600", hex: "#52525b", req: "גיבוש לוט״ר, כוח מתפרץ, זריזות בשטח בנוי", image: lotarWings },
  { id: "unit5515", name: "מלך האריות - 5515", tagline: "ניוד טקטי ונהיגת שטח", text: "text-amber-700", border: "border-amber-800", hex: "#92400e", req: "חוסן ליבה וגב, תפיסה מרחבית גבוהה", image: unit5515Wings },
  { id: "yamas", name: "ימ״ס (מג״ב)", tagline: "היטמעות והסתערבות חשאית", text: "text-green-600", border: "border-green-800", hex: "#15803d", req: "גיבוש ימ״ס, כוח מתפרץ, זחילה וריצה מהירה", image: yamasWings },
  { id: "golani", name: "סיירת גולני", tagline: "רוח לחימה ואחוות לוחמים", text: "text-yellow-700", border: "border-yellow-800", hex: "#a16207", req: "גיבוש היחטיות, מסעות ואלונקות בשטח הררי", image: golaniWings },
  { id: "givati", name: "סיירת גבעתי", tagline: "זריזות וכוח מתפרץ", text: "text-purple-500", border: "border-purple-700", hex: "#9333ea", req: "גיבוש היחטיות, ריצה בדיונות", image: givatiWings },
  { id: "nachal", name: "סיירת נח״ל", tagline: "אינטליגנציה ועבודת צוות", text: "text-green-400", border: "border-green-500", hex: "#4ade80", req: "גיבוש היחטיות, סיבולת שריר וחוסן מנטלי", image: nachalWings },
  { id: "kharuv", name: "סיירת חרוב", tagline: "חדות תגובה ולחימה עירונית", text: "text-lime-800", border: "border-lime-900", hex: "#365314", req: "גיבוש היחטיות, כוח מתפרץ בסמטאות", image: kharuvWings },
  { id: "unit5353", name: "רוכב שמיים - 5353", tagline: "טכנולוגיה ואיסוף מודיעיני", text: "text-red-600", border: "border-red-800", hex: "#b91c1c", req: "גיבוש רוכב שמיים, חוסן גב וליבה", image: unit5353Wings },
  { id: "unit888", name: "היחידה הרב-ממדית - רפאים", tagline: "טכנולוגיה עתידנית וחי״ר", text: "text-indigo-400", border: "border-indigo-500", hex: "#6366f1", req: "כושר סיירת, קליטה טכנולוגית מהירה", image: unit888Wings },
  { id: "yaltam", name: "יחידת ילת״ם", tagline: "הנדסה וצלילה תת-ימית", text: "text-cyan-600", border: "border-cyan-800", hex: "#0e7490", req: "גיבוש חובלים/צוללות, קור רוח במים", image: yaltamWings },
  { id: "sanfir", name: "יחידת סנפיר", tagline: "הגנת נמלים ואקשן ימי", text: "text-sky-500", border: "border-sky-700", hex: "#0284c7", req: "גיבוש סנפיר, שחייה וכושר ימי", image: sanfirWings },
];

const TIERS = ["מתחילים", "מתקדם", "לפני גיבוש", "לפני גיוס"];

// Condensed, per-unit values/character-trait knowledge base - drawn from real
// research on what each unit actually selects and trains for. Used to ground the
// AI advisor's feedback in the specific traits the person's own target unit
// cares about, not generic advice.
const UNIT_VALUES = {
  sayeret: {
    traits: ["יצירתיות ותחבולה מבצעית - חשיבה מחוץ לקופסה", "צניעות וחשאיות מוחלטת - 'שתיקה שווה זהב'", "אינטלקט וזיכרון חזותי גבוהים", "עצמאות בקבלת החלטות תחת בדידות מבצעית", "אדפטציה - שינוי תוכנית תוך כדי תנועה"],
    focus: "דגש חזק על יכולת קוגניטיבית ופתרון בעיות תחת לחץ, לצד עצמאות מוחלטת בקבלת החלטות בשטח.",
  },
  shayetet: {
    traits: ["חוסן מנטלי קיצוני בסביבה עוינת (מים, חושך, קור)", "רעות ודבקות מוחלטת בצמד הלוחמים", "אגרסיביות מבוקרת וקטלנית", "כושר גופני ותפקודי חריג - סיבולת כוח במים ובחול", "רב-גוניות מבצעית: ים, יבשה ואוויר"],
    focus: "המיון הנוקשה ביותר לחוסן נפשי - שילוב מים ותת-קרקע. האמון בבן הזוג הוא אבסולוטי.",
  },
  shaldag: {
    traits: ["דיוק כירורגי בניווט ומיקום", "חשאיות וניידות מהירה - 'נעלם ומכה'", "עבודה בממשק רב-זרועי מול חיל האוויר", "יוזמה אישית - לא מחכים לפקודה", "כוננות מיידית לכל תרחיש"],
    focus: "טעות של מטרים בודדים יכולה להכשיל מבצע - נדרשת דייקנות קיצונית לצד יוזמה עצמאית.",
  },
  "669": {
    traits: ["קדושת החיים - חילוץ בכל מחיר", "תפקוד קר ומדויק בערפל קרב ואנרכיה", "מקצוענות רפואית תחת אש", "אומץ לב מחושב - ניהול פחד, לא היעדרו", "עבודת צוות הטרוגנית עם טייסים ורופאים"],
    focus: "מסכנים חיים באופן מודע כדי להציל אחרים - נדרש ניתוק רגשי מדויק תחת כאוס מוחלט.",
  },
  unit504: {
    traits: ["אינטליגנציה רגשית פנומנלית - קריאת בני אדם", "חוסן פסיכולוגי ויכולת משחק (ורסאטיליות)", "חשיבה אסטרטגית ואנליטית עמוקה", "דיסקרטיות קיצונית ואמינות ברזל", "תושייה ופתרון בעיות בזמן אמת"],
    focus: "המומחיות המרכזית היא ביכולת לגייס ולהפעיל אנשים - אמון, בגרות ואמינות אישית הם תנאי סף.",
  },
  duvdevan: {
    traits: ["הטמעות וחשאיות - יכולת משחק והתחזות מלאה", "מעבר מאפס למאה תוך שבריר שנייה", "קור רוח מוחלט בסביבה עוינת", "זריזות וקטלנות בטווח קצר (לש\"ב)", "עצמאות בצוותים קטנים מאוד"],
    focus: "היכולת להיטמע לחלוטין באוכלוסייה עוינת ואז לעבור מיידית למצב לחימה - בידוד רגשי מוחלט.",
  },
  yahalom: {
    traits: ["מקצוענות טכנית ברמת מדע מדויק (כימיה/פיזיקה)", "עמידות מנטלית ללוחמת מנהרות ותת-קרקע", "דיוק פנאטי - 'הטעות הראשונה היא גם האחרונה'", "תושייה הנדסית לניתוח מלכודים בזמן אמת", "עקשנות ונחישות בעבודה סיזיפית וממושכת"],
    focus: "טעות של מילימטר בטיפול בחומר נפץ היא עניין של חיים ומוות - נדרשת רמת דיוק וקור רוח יוצאי דופן.",
  },
  tzanhanim: {
    traits: ["רוח התנדבות ונכונות בלתי מתפשרת להקרבה", "דבקות במשימה - 'לא חוזרים עד שמבצעים'", "עמידות פיזית ומנטלית לעומק אסטרטגי ללא גיבוי", "משמעת צבאית קשוחה וסטנדרט גבוה", "אחוות לוחמים - אף פצוע לא נשאר מאחור"],
    focus: "התרחיש המרכזי הוא לחימה מנותקת מקווי אספקה - נדרשת נחישות והתמדה גם ללא גיבוי לוגיסטי.",
  },
  tayas: {
    traits: ["ביקורת עצמית פנאטית - תרבות תחקור ללא אגו", "חלוקת קשב ועיבוד מידע קיצוני בזמן אמת", "חוסן מנטלי וויסות רגשי לאורך קורס ארוך", "אינטלקט ותפיסה מרחבית תלת-ממדית גבוהה", "יושרה אישית - דיווח אמת גם על טעות קלה"],
    focus: "היכולת לבקר את עצמך באובייקטיביות מוחלטת ולתפקד תחת ניפוי מתמיד היא הליבה של הקורס.",
  },
  chovlim: {
    traits: ["מנהיגות ופיקוד בסביבה מבודדת בלב ים", "עמידות מנטלית לצפיפות ובידוד ממושך", "מקצוענות טכנולוגית ומערכתית גבוהה", "משמעת עצמית לשגרה סיזיפית שהופכת פתאום לחירום", "עבודת צוות ואמון הדדי אבסולוטי"],
    focus: "אחריות על כלי שיט וחיי אדם רבים בסביבה מבודדת - יציבות נפשית ומנהיגות הן קריטיות.",
  },
  submarines: {
    traits: ["מנהיגות ופיקוד בסביבה מבודדת בלב ים", "עמידות מנטלית לצפיפות ובידוד ממושך", "מקצוענות טכנולוגית ומערכתית גבוהה", "משמעת עצמית לשגרה סיזיפית שהופכת פתאום לחירום", "עבודת צוות ואמון הדדי אבסולוטי"],
    focus: "שהייה ממושכת בחלל סגור ללא אור יום - נדרשת יציבות נפשית שלא מפתחת חיכוכים תחת צפיפות.",
  },
  yamas: {
    traits: ["חוסר עכבות מבצעי וחתירה קיצונית למגע", "משחק והיטמעות מושלמת - סוואה אנושית", "עבודת צוות קרובה עם תלות הדדית עיוורת", "כושר גופני תפקודי חריג תחת בגדים אזרחיים", "מעבר חד בין שגרה מוחלטת ללחימה קיצונית"],
    focus: "פעילות בשטח העוין ביותר - נדרש מעבר מיידי בין 'שיעמום' אזרחי לפעולה קיצונית ברגע אחד.",
  },
  golani: { traits: ["חוסן פיזי ומנטלי סיזיפי", "רעות ואחוות לוחמים - הפלוגה כמשפחה", "דבקות במשימה ללא תנאי", "פשטות וצניעות מבצעית", "משמעת טקטית ועבודת צוות אורגנית"], focus: "הפועל השחור של המלחמה - קושי פיזי מתמשך שמייצר חיבור רגשי עמוק בין הלוחמים." },
  givati: { traits: ["חוסן פיזי ומנטלי סיזיפי", "רעות ואחוות לוחמים - הפלוגה כמשפחה", "דבקות במשימה ללא תנאי", "פשטות וצניעות מבצעית", "משמעת טקטית ועבודת צוות אורגנית"], focus: "הפועל השחור של המלחמה - קושי פיזי מתמשך שמייצר חיבור רגשי עמוק בין הלוחמים." },
  nachal: { traits: ["חוסן פיזי ומנטלי סיזיפי", "רעות ואחוות לוחמים - הפלוגה כמשפחה", "דבקות במשימה ללא תנאי", "פשטות וצניעות מבצעית", "משמעת טקטית ועבודת צוות אורגנית"], focus: "הפועל השחור של המלחמה - קושי פיזי מתמשך שמייצר חיבור רגשי עמוק בין הלוחמים." },
  kharuv: { traits: ["חוסן פיזי ומנטלי סיזיפי", "רעות ואחוות לוחמים - הפלוגה כמשפחה", "דבקות במשימה ללא תנאי", "פשטות וצניעות מבצעית", "משמעת טקטית ועבודת צוות אורגנית"], focus: "הפועל השחור של המלחמה - קושי פיזי מתמשך שמייצר חיבור רגשי עמוק בין הלוחמים." },
  okatz: {
    traits: ["אינטליגנציה רגשית וחיבור עמוק לבעל החיים", "אחריות ובלעדיות מקצועית - מובילים ראשונים בכוח", "אדפטציה חברתית ומבצעית מהירה לכל יחידה", "קור רוח תחת לחץ עצום ליד מטענים", "חוסן גופני מגוון - מתאים עצמו לכל יחידה"],
    focus: "לוחם וכלב כצמד - אחריות על חיי כל הכוח יושבת על קריאת שפת הגוף של הכלב.",
  },
  unit5353: {
    traits: ["חשיבה מערכתית וראייה אסטרטגית רחבה", "טכנולוגיה ודיוק כירורגי בהפעלת אמל\"ח", "ניווט עצמאי בעומק ובדידות מבצעית", "משמעת מבצעית ואורך רוח לתצפיות ארוכות", "רב-זרועיות ושיתוף פעולה עם חיל האוויר"],
    focus: "פעולה בעומק שטח האויב ללא הגנה היקפית - משמעת ברזל וסבלנות קריטיות להצלחה.",
  },
};
function getUnitValues(unitId) {
  return UNIT_VALUES[unitId] || null;
}

// Restricted unit list for the independent-trainee signup flow - only these 8,
// reusing the matching full-unit objects where one exists so colors/hex/tagline
// stay consistent app-wide, with one custom entry (חי"ר) since no exact match exists.
const INDIVIDUAL_UNITS = [
  UNITS.find((u) => u.id === "sayeret"),
  UNITS.find((u) => u.id === "shayetet"),
  { ...UNITS.find((u) => u.id === "chovlim"), name: "קורס חובלים" },
  { ...UNITS.find((u) => u.id === "tayas"), name: "קורס טיס" },
  { ...UNITS.find((u) => u.id === "yamas"), name: "ימ״ס / דובדבן" },
  { id: "chir", name: "חי״ר", tagline: "עמוד השדרה הקרבי", text: "text-orange-400", border: "border-orange-700", hex: "#c2410c", req: "כושר קרבי בסיסי גבוה, מסעות ונשיאת ציוד" },
  UNITS.find((u) => u.id === "shaldag"),
  UNITS.find((u) => u.id === "669"),
];


/* ============================== TIPS NEWSPAPER BOOST ("tp") ============================== */
const TP_CSS = `
@keyframes tpRise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes tpFill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes tpShine { 0% { transform: translateX(130%) skewX(-18deg); } 100% { transform: translateX(-330%) skewX(-18deg); } }
@keyframes tpStamp { 0% { transform: scale(2) rotate(-24deg); opacity: 0; } 60% { transform: scale(.94) rotate(-9deg); opacity: 1; } 100% { transform: scale(1) rotate(-9deg); opacity: 1; } }
@keyframes tpDice { 0% { transform: rotate(0); } 100% { transform: rotate(360deg); } }
`;
const TP_RANKS = [[0, "קורא חדש", "#94a3b8"], [20, "קורא סקרן", "#38bdf8"], [45, "קורא מתמיד", "#10b981"], [75, "קורא מקצועי", "#f59e0b"], [100, "עורך ראשי", "#22d3ee"]];
function tpMins(a) { return Math.max(1, Math.round((a.excerpt || a.body || "").split(/\s+/).length / 150)); }
function TipsBoost({ articles, readIds, savedIds, onOpen }) {
  const total = articles.length;
  if (!total) return null;
  const read = articles.filter((a) => readIds.includes(a.id)).length;
  const pct = Math.round((read / total) * 100);
  const rank = [...TP_RANKS].reverse().find((r) => pct >= r[0]) || TP_RANKS[0];
  const unread = articles.filter((a) => !readIds.includes(a.id));
  const saved = articles.filter((a) => savedIds.includes(a.id));
  const unreadMins = unread.reduce((a, x) => a + tpMins(x), 0);
  const byUnit = {};
  articles.forEach((a) => { byUnit[a.unit || "כללי"] = (byUnit[a.unit || "כללי"] || 0) + 1; });
  const units = Object.entries(byUnit).sort((a, b) => b[1] - a[1]);
  const hexOf = (name, i) => UNITS.find((u) => u.name === name || u.id === name)?.hex || ["#10b981", "#f59e0b", "#38bdf8", "#f87171", "#22d3ee"][i % 5];
  const R = 26, C = 2 * Math.PI * R;
  const [dice, setDice] = useState(0);
  const lucky = () => { try { navigator.vibrate?.([10, 30, 10]); } catch (e) {} const pool = unread.length ? unread : articles; setDice((d) => d + 1); setTimeout(() => onOpen(pool[Math.floor(Math.random() * pool.length)]), 450); };
  const edition = 1 + Math.floor(Date.now() / 604800000) % 520;
  return (
    <div className="mt-3 space-y-3" style={{ animation: "tpRise .5s ease-out" }}>
      <style>{TP_CSS}</style>
      <div className="relative rounded-2xl p-3.5 overflow-hidden" style={{ background: `linear-gradient(120deg, ${rank[2]}18, transparent 70%), var(--card-base-alt)`, boxShadow: `0 0 0 1.5px ${rank[2]}44 inset` }}>
        <div className="absolute inset-y-0 w-1/4 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent)", animation: "tpShine 6s ease-in-out infinite" }} />
        <div className="relative flex items-center gap-3">
          <div className="relative w-16 h-16 shrink-0">
            <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90"><circle cx="32" cy="32" r={R} fill="none" stroke="#27272a" strokeWidth="6" /><circle cx="32" cy="32" r={R} fill="none" stroke={rank[2]} strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} style={{ filter: `drop-shadow(0 0 6px ${rank[2]})`, transition: "stroke-dashoffset 1s ease-out" }} /></svg>
            <div dir="ltr" className="absolute inset-0 flex items-center justify-center text-[15px] font-black text-white"><AnimatedNumber value={pct} />%</div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-black tracking-[0.2em] text-zinc-500">דרגת קורא</div>
            <div className="text-[17px] font-black leading-tight" style={{ color: rank[2] }}>{rank[1]}</div>
            <div className="text-[11.5px] text-zinc-400 mt-0.5">קראת {read} מתוך {total} כתבות</div>
          </div>
          <div className="shrink-0 w-[68px] h-[68px] rounded-full flex flex-col items-center justify-center text-center" style={{ border: `2px dashed ${rank[2]}`, color: rank[2], animation: "tpStamp .7s ease-out .3s both" }}>
            <div className="text-[8px] font-black tracking-widest">גיליון</div><div className="text-[20px] font-black leading-none">{edition}</div>
          </div>
        </div>
        <div className="relative flex gap-1 mt-3" dir="ltr">{TP_RANKS.map((r) => <div key={r[0]} className="flex-1 h-1.5 rounded-full" style={{ background: pct >= r[0] ? r[2] : "#27272a", boxShadow: pct >= r[0] ? `0 0 6px ${r[2]}` : "none", transformOrigin: "left", animation: "tpFill .6s ease-out both" }} />)}</div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[[unread.length, "ממתינות לך", Newspaper, "#f59e0b"], [unreadMins, "דק׳ קריאה", Clock, "#38bdf8"], [saved.length, "שמורות", Star, "#fbbf24"]].map(([v, l, Ic, c], i) => <div key={l} className="rounded-xl py-2.5 text-center bg-black/40" style={{ boxShadow: `0 0 0 1px ${c}33`, animation: `tpRise .5s ease-out ${i * 0.08}s both` }}><Ic size={13} className="mx-auto" style={{ color: c }} /><div className="text-[20px] font-black text-white leading-none mt-1"><AnimatedNumber value={v} /></div><div className="text-[10px] text-zinc-500 font-bold mt-1">{l}</div></div>)}
      </div>

      <div className="rounded-2xl p-3 bg-black/30" style={{ boxShadow: "0 0 0 1px #27272a" }}>
        <div className="text-[11px] font-black text-zinc-400 mb-2">התפלגות הכתבות לפי יחידה</div>
        <div className="flex h-2.5 rounded-full overflow-hidden bg-zinc-900" dir="ltr">{units.map(([n, c], i) => <div key={n} style={{ width: `${(c / total) * 100}%`, background: hexOf(n, i), boxShadow: `0 0 8px ${hexOf(n, i)}88` }} />)}</div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">{units.slice(0, 6).map(([n, c], i) => <span key={n} className="text-[10.5px] font-bold text-zinc-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full" style={{ background: hexOf(n, i) }} />{n} · {c}</span>)}</div>
      </div>

      <button onClick={lucky} className="w-full h-11 rounded-xl flex items-center justify-center gap-2 text-[13px] font-black text-black active:scale-95 transition" style={{ background: "linear-gradient(135deg,#f59e0b,#fbbf24)", boxShadow: "0 0 18px #f59e0b66" }}>
        <Sparkles size={16} key={dice} style={{ animation: dice ? "tpDice .5s ease-out" : "none" }} />כתבה מפתיעה לקריאה
      </button>

      {unread.length > 0 && (
        <div>
          <div className="text-[12px] font-black text-zinc-300 mb-1.5 flex items-center gap-1.5"><Flame size={13} className="text-amber-400" />עוד לא קראת</div>
          <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
            {unread.slice(0, 8).map((a, i) => { const h = hexOf(a.unit, i); const seed = (a.title || "").length * 37; return (
              <button key={a.id} onClick={() => onOpen(a)} className="relative shrink-0 w-[150px] h-[96px] rounded-2xl overflow-hidden text-right active:scale-95 transition" style={{ boxShadow: `0 0 0 1.5px ${h}55`, animation: `tpRise .5s ease-out ${i * 0.06}s both`, background: a.imageUrl ? "#000" : `radial-gradient(circle at ${seed % 100}% 0%, ${h}88, transparent 60%), radial-gradient(circle at 0% 100%, ${h}44, transparent 60%), #0a0a0b` }}>
                {a.imageUrl && <img src={a.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />}
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.9), transparent 70%)" }} />
                <span className="absolute top-2 right-2 text-[9px] font-black rounded px-1.5 py-0.5" style={{ background: `${h}40`, color: h }}>{a.unit || "כללי"}</span>
                <div className="absolute bottom-0 inset-x-0 p-2"><div className="text-[11.5px] font-black text-white leading-tight line-clamp-2">{a.title}</div><div className="text-[9.5px] text-zinc-400 mt-0.5 flex items-center gap-1"><Clock size={9} />{tpMins(a)} דק׳</div></div>
              </button>); })}
          </div>
        </div>
      )}

      {saved.length > 0 && (
        <div>
          <div className="text-[12px] font-black text-zinc-300 mb-1.5 flex items-center gap-1.5"><Star size={13} className="text-amber-400" fill="#fbbf24" />השמורות שלי</div>
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>{saved.map((a, i) => <button key={a.id} onClick={() => onOpen(a)} className="shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-black max-w-[190px] truncate" style={{ background: "#fbbf2418", color: "#fbbf24", boxShadow: "0 0 0 1px #fbbf2455" }}>{a.title}</button>)}</div>
        </div>
      )}
    </div>
  );
}


/* ============================== UNITS PAGE FX ("un") ============================== */
const UN_CSS = `
@keyframes unOrbit { to { transform: rotate(360deg); } }
@keyframes unRipple { 0% { transform: scale(.75); opacity: .55; } 100% { transform: scale(1.55); opacity: 0; } }
@keyframes unScan { 0% { top: -20%; } 100% { top: 120%; } }
@keyframes unRise { 0% { transform: translateY(0); opacity: 0; } 20% { opacity: .9; } 100% { transform: translateY(-70px); opacity: 0; } }
@keyframes unFoil { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
@keyframes unEnter { from { opacity: 0; transform: translateY(18px) scale(.94); filter: blur(5px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes unBreathe { 0%,100% { box-shadow: 0 0 10px var(--uc); } 50% { box-shadow: 0 0 26px var(--uc), 0 0 6px var(--uc) inset; } }
@keyframes unSweep { to { transform: rotate(360deg); } }
@keyframes unBeam { 0% { transform: translateY(-10%); opacity: 0; } 15%,85% { opacity: .9; } 100% { transform: translateY(1400%); opacity: 0; } }
@keyframes unBlink { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
@keyframes unGrid { to { background-position: 0 28px; } }
`;
// Layer rendered inside every unit card (pointer-events none): ripples, orbiting dot, scanline, particles, foil.
function UnitFx({ hex, i }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 opacity-[0.10]" style={{ background: `linear-gradient(115deg, transparent 20%, ${hex} 35%, #38bdf8 50%, #a3e635 65%, transparent 80%)`, backgroundSize: "300% 300%", animation: `unFoil ${7 + (i % 4)}s ease-in-out infinite`, mixBlendMode: "screen" }} />
      <div className="absolute inset-x-0 h-[22%]" style={{ background: `linear-gradient(180deg, transparent, ${hex}22, transparent)`, animation: `unScan ${4.5 + (i % 3)}s linear ${(i % 5) * 0.4}s infinite` }} />
      <div className="absolute left-1/2 w-[92px] h-[92px] -translate-x-1/2 -translate-y-1/2" style={{ top: 54 }}>
        {[0, 1].map((k) => <span key={k} className="absolute inset-0 rounded-full" style={{ border: `1.5px solid ${hex}`, animation: `unRipple 3s ease-out ${k * 1.5}s infinite` }} />)}
        <div className="absolute inset-0" style={{ animation: `unOrbit ${6 + (i % 4)}s linear infinite` }}><span className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-[7px] h-[7px] rounded-full" style={{ background: hex, boxShadow: `0 0 10px 2px ${hex}` }} /></div>
        <div className="absolute inset-[-8px] rounded-full opacity-60" style={{ border: `1px dashed ${hex}77`, animation: `unOrbit ${18 + (i % 5)}s linear infinite reverse` }} />
      </div>
      {[0, 1, 2].map((k) => <span key={k} className="absolute bottom-3 w-[3px] h-[3px] rounded-full" style={{ left: `${18 + k * 30 + (i % 3) * 5}%`, background: hex, boxShadow: `0 0 6px ${hex}`, animation: `unRise ${3 + k * 0.8}s ease-out ${k * 0.9 + (i % 4) * 0.3}s infinite` }} />)}
    </div>
  );
}
// Page-level background: slow radar sweep, moving grid and a data beam.
function UnitsAtmos({ hex = "#10b981" }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden -z-0" aria-hidden="true">
      <style>{UN_CSS}</style>
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: `linear-gradient(${hex} 1px, transparent 1px), linear-gradient(90deg, ${hex} 1px, transparent 1px)`, backgroundSize: "28px 28px", animation: "unGrid 3s linear infinite", maskImage: "linear-gradient(180deg,#000,transparent)", WebkitMaskImage: "linear-gradient(180deg,#000,transparent)" }} />
      <div className="absolute left-1/2 top-[220px] w-[520px] h-[520px] -translate-x-1/2 rounded-full opacity-[0.10]" style={{ background: `conic-gradient(from 0deg, ${hex}, transparent 25%, transparent)`, animation: "unSweep 9s linear infinite" }} />
      <div className="absolute left-0 right-0 h-[3px] top-0" style={{ background: `linear-gradient(90deg, transparent, ${hex}, transparent)`, boxShadow: `0 0 14px ${hex}`, animation: "unBeam 6s ease-in-out infinite" }} />
    </div>
  );
}
function UnitsStatusBar({ total, shown, hex }) {
  return (
    <div className="flex items-center justify-between rounded-xl px-3 py-2 mb-3 bg-black/40 text-[10.5px] font-black tracking-widest" style={{ boxShadow: `0 0 0 1px ${hex}33`, color: hex }} dir="ltr">
      <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full" style={{ background: hex, boxShadow: `0 0 8px ${hex}`, animation: "unBlink 1.2s ease-in-out infinite" }} />SCANNING {shown}/{total} UNITS</span>
      <span className="text-zinc-500">LIVE</span>
    </div>
  );
}

const GIBUSH_TYPES = [
  "יום סיירות", "גיבוש מטכ\"ל", "גיבוש שייטת", "גיבוש טיס",
  "גיבוש חובלים", "גיבוש צנחנים", "יחטיות צנחנים",
];
// A "לפני גיוס" (pre-draft) trainee hasn't earned any gibush eligibility yet, except
// for the general infantry-track gibush ("גיבוש יחטיות") - and only if their stated
// target is one of the six track brigades. Everyone else (post-draft, or pre-draft
// with no matching target) sees the full list unrestricted.
const YECHTIYOT_TRACK_UNITS = ["golani", "givati", "nachal", "tzanhanim", "kharuv", "yamas"];
function allowedGibushTypes(profile) {
  if (profile?.level !== "לפני גיוס") return GIBUSH_TYPES;
  if (YECHTIYOT_TRACK_UNITS.includes(profile?.targetUnit)) return ["גיבוש צנחנים", "יחטיות צנחנים"];
  return [];
}

// Per-type color: hex is the primary accent, hex2 (when present) is the secondary
// tone for a two-color glow, matching the exact pairs given.
const GIBUSH_TYPE_COLORS = {
  "גיבוש מטכ\"ל": { hex: "#d4af37", name: "זהב" },              // זהב
  "יום סיירות": { hex: "#c0c0c0", name: "כסף" },                // כסף
  "גיבוש טיס": { hex: "#f8fafc", hex2: "#e2e8f0", name: "לבן" }, // לבן חלק מיוחד
  "גיבוש שייטת": { hex: "#2563eb", name: "כחול" },               // כחול
  "גיבוש חובלים": { hex: "#22d3ee", name: "תכלת" },              // תכלת
  "גיבוש צנחנים": { hex: "#dc2626", name: "אדום" },              // אדום
  "יחטיות צנחנים": { hex: "#f97316", name: "כתום" },             // כתום
};

const HEALTH_OPTIONS = ["ברכיים", "גב תחתון", "קרסוליים", "אסטמה / נשימה", "בעיות לב", "אחר"];

// Starts empty on purpose — real articles/training content will be managed via Supabase later.
const INITIAL_ARTICLES = [];

const TRAINING_BANK = [
  { id: "כושר קרבי כללי", title: "כושר קרבי כללי", icon: Timer, color: "text-lime-500", bg: "bg-lime-500/15", group: "כושר קרבי", items: [] },
  { id: "יום סיירות", title: "יום סיירות", icon: Target, color: "text-orange-400", bg: "bg-orange-500/15", group: "כושר קרבי", items: [] },
  { id: "מטכ\"ל", title: "מטכ״ל", icon: Shield, color: "text-yellow-400", bg: "bg-yellow-500/15", group: "כושר קרבי", items: [] },
  { id: "שייטת", title: "שייטת", icon: Award, color: "text-cyan-400", bg: "bg-cyan-500/15", group: "כושר קרבי", items: [] },
  { id: "חובלים", title: "חובלים", icon: Award, color: "text-blue-400", bg: "bg-blue-500/15", group: "כושר קרבי", items: [] },
  { id: "טייס", title: "טייס", icon: Award, color: "text-sky-400", bg: "bg-sky-500/15", group: "כושר קרבי", items: [] },
  { id: "אימונים ללא ציוד", title: "אימונים ללא ציוד", icon: Zap, color: "text-purple-400", bg: "bg-purple-500/15", group: "כושר רגיל", items: [] },
  { id: "אימוני חדר כושר", title: "אימוני חדר כושר", icon: Dumbbell, color: "text-emerald-500", bg: "bg-emerald-500/15", group: "כושר רגיל", items: [] },
];
const TRAINING_BANK_GROUPS = [
  { id: "כושר קרבי", label: "כושר קרבי", hex: "#ef4444", icon: Flame },
  { id: "כושר רגיל", label: "כושר רגיל", hex: "#10b981", icon: Dumbbell },
];

// The 15 trainable dimensions for "המסלול שלי" - every AI-generated plan and every
// progress measurement is expressed in terms of these, so the whole feature has one
// consistent vocabulary from plan generation through periodic re-testing.
const PLAN_DIMENSIONS = [
  { id: "endurance", label: "סיבולת לב-ריאה", hex: "#ef4444" },
  { id: "sprint", label: "מהירות וספרינטים", hex: "#f97316" },
  { id: "upper", label: "כוח פלג גוף עליון", hex: "#10b981" },
  { id: "lower", label: "כוח פלג גוף תחתון", hex: "#f59e0b" },
  { id: "core", label: "כוח ליבה ובטן", hex: "#84cc16" },
  { id: "explosive", label: "כוח מתפרץ", hex: "#eab308" },
  { id: "muscular_endurance", label: "סיבולת שרירית", hex: "#22d3ee" },
  { id: "mobility", label: "גמישות וניידות", hex: "#38bdf8" },
  { id: "mental", label: "חוסן מנטלי", hex: "#a855f7" },
  { id: "teamwork", label: "עבודת צוות ומנהיגות", hex: "#ec4899" },
  { id: "navigation", label: "ניווט ואוריינטציה", hex: "#14b8a6" },
  { id: "gear", label: "עבודת ציוד וטכניקה", hex: "#64748b" },
  { id: "water", label: "כושר ימי ושחייה", hex: "#0ea5e9" },
  { id: "recovery", label: "התאוששות ומניעת פציעות", hex: "#f472b6" },
  { id: "lifestyle", label: "תזונה ושינה", hex: "#fb923c" },
];

// Which plan dimension each bank category mainly trains. Used only to tag a real bank
// workout when the AI gave no (or an invalid) dimension for it.
const BANK_CAT_TO_DIM = {
  "כושר קרבי כללי": "endurance", "יום סיירות": "muscular_endurance", "מטכ\"ל": "muscular_endurance",
  "שייטת": "water", "חובלים": "water", "טייס": "mental", "אימונים ללא ציוד": "core",
  "אימוני חדר כושר": "upper",
};

// Condensed per-gibush training emphasis, so the AI can intelligently weight a plan
// toward what actually matters for the specific gibush the trainee is facing -
// e.g. heavy swimming for שייטת 13 but almost none for טיס, which is cognitive-first.
const GIBUSH_TRAINING_FOCUS = {
  "יום סיירות": { dims: ["sprint", "muscular_endurance", "core", "lower", "endurance"], note: "ספרינטים בחול, זחילות, שקי חול, עליות/ירידות בדיונות - עומס חוזר על רגליים וליבה." },
  "גיבוש מטכ\"ל": { dims: ["sprint", "muscular_endurance", "core", "upper", "gear", "recovery"], note: "ספרינטי חול, זחילות, שקי חול, ריצות עם משקל, חפירות, נשיאת אלונקה - עומס משולב אישי+קבוצתי גבוה." },
  "גיבוש שייטת": { dims: ["water", "sprint", "muscular_endurance", "core", "recovery"], note: "מרכז הכובד הוא שחייה וצלילה במים, כולל עם ציוד; לצד זה גם ספרינטים וזחילות בחול." },
  "גיבוש חובלים": { dims: ["sprint", "muscular_endurance", "teamwork", "navigation", "mental"], note: "פחות שחייה/צלילה מאשר שייטת - הדגש על ריצות, סחיבות קבוצתיות, ניווט, פתרון בעיות ומנהיגות בצוות תחת עייפות." },
  "גיבוש טיס": { dims: ["mental", "teamwork", "endurance", "recovery"], note: "הכושר הגופני אינו מרכז הגיבוש - הדגש הוא קוגניטיבי (זיכרון, לוגיקה, משימות מרחביות) ומנהיגות תחת לחץ; עדיין נדרש תפקוד פיזי כשעייפים." },
  "יחטיות צנחנים": { dims: ["sprint", "muscular_endurance", "core", "teamwork", "gear"], note: "פיזי משמעותית יותר מגיבוש צנחנים רגיל - ספרינטים בחול, נשיאת אלונקה ומשקלים, מסעות, תפקוד קבוצתי לאורך זמן." },
  "גיבוש צנחנים": { dims: ["sprint", "core", "teamwork", "endurance"], note: "פחות תובעני פיזית מהגיבושים האחרים - כושר בסיסי, משימות קבוצתיות ומוטיבציה לשירות קרבי, לא עומס קיצוני." },
};

const TRAINING_BANK_HEX = {
  "טייס": "#38bdf8", "מטכ\"ל": "#eab308", "שייטת": "#22d3ee", "חובלים": "#60a5fa",
  "יום סיירות": "#fb923c", "כושר קרבי כללי": "#84cc16",
  "אימונים ללא ציוד": "#c084fc", "כוח פלג גוף עליון": "#10b981", "כוח פלג גוף תחתון": "#f59e0b",
  "פלג גוף עליון חדר כושר": "#34d399", "פלג גוף עליון קליסטניקס": "#38bdf8",
};

const GIBUSHIM_LIST = [
  "יום סיירות", "גיבוש מטכ\"ל", "גיבוש שייטת", "גיבוש חובלים", "גיבוש טיס",
  "גיבוש צנחנים", "יחטיות צנחנים",
];

// Per-gibush portal card styling - each type gets its own distinct color and finish
// (shiny = strong glow/shine, matte = subdued, near-flat) rather than one uniform amber look.
const GIBUSH_PORTAL_STYLE = {
  "יחטיות צנחנים": { hex: "#f97316", shiny: true },   // כתום נוצץ
  "גיבוש חובלים": { hex: "#22d3ee", shiny: false },   // תכלת
  "גיבוש טיס": { hex: "#f1f5f9", shiny: false, matte: true }, // לבן מט
  "גיבוש מטכ\"ל": { hex: "#eab308", shiny: true },    // זהוב
  "גיבוש שייטת": { hex: "#3b82f6", shiny: false },    // כחול
  "יום סיירות": { hex: "#cbd5e1", shiny: true },       // כסף
  "גיבוש צנחנים": { hex: "#92400e", shiny: false },   // חום
};

// Portal card icon per gibush type - visual variety instead of one repeated icon.
const GIBUSH_PORTAL_ICONS = {
  "יחטיות צנחנים": Wind,
  "גיבוש חובלים": Anchor,
  "גיבוש טיס": Plane,
  "גיבוש מטכ\"ל": Star,
  "גיבוש שייטת": Anchor,
  "יום סיירות": Footprints,
  "גיבוש צנחנים": Wind,
};

// Yerpa (Air Force fitness board) sub-sections - shown only to trainees whose
// target unit is 'tayas' (pilot course).
const YERPA_LIST = ["ירפ\"א א", "ירפ\"א ב", "פסיכולוג"];

// Filter/classification tags for tips-newspaper articles - a coach tags an article
// with one of these when publishing, and readers can filter the feed by the same list.
const ARTICLE_UNIT_TAGS = [
  "שלדג", "סיירת מטכ\"ל", "שייטת 13", "קורס טיס", "קורס חובלים", "ימ\"ס",
  "669", "קומנדו", "סיירת חי\"ר", "קורס צוללות", "עוקץ", "יהלם", "לוטר",
];

const WAR_WEEKS = [
  {
    title: "עקרונות ומטרות", intro: true,
    body: [
      "10 שבועות | 3 אימונים בשבוע | ללא ציוד (מלבד כיסא/שולחן/מגבת)",
      "45-70 דקות לאימון. ציוד: רצפה, כיסא יציב, שולחן חזק, מגבת",
      "כל אימון כולל: חימום, כוח, סבולת, ליבה, פינישר",
      "מטרות: לשמור כמה שיותר על כוח פלג גוף עליון · לשמור על יכולת שכיבות סמיכה, מתח (באמצעות תחליפים), זחילות ויציבות · לשמור על סבולת לקראת גיבושים · למנוע ירידה במסת שריר",
    ],
  },
  {
    title: "שבועות 1-2",
    workouts: [
      {
        name: "אימון A - Push + Legs",
        highlights: ["חימום: 30 סמוך-קום קל, 20 סקוואטים, 15 לאנג׳ים לכל רגל, 15 שכיבות סמיכה, 30 שניות פלאנק"],
        blocks: [
          { label: "כוח - 5 סבבים (מנוחה: דקה)", rows: [
            ["שכיבות סמיכה", "5", "15-20", "דקה"],
            ["Bulgarian Split Squat לכל רגל", "5", "20", "דקה"],
            ["Pike Push Ups", "5", "15", "דקה"],
            ["Wall Sit", "5", "30 שניות", "דקה"],
          ]},
          { label: "סבולת - 10 דקות AMRAP", rows: [
            ["Burpees", "-", "10", "-"],
            ["Mountain Climbers", "-", "20", "-"],
            ["Jump Squats", "-", "15", "-"],
          ]},
          { label: "Core - 4 סבבים", rows: [
            ["פלאנק", "4", "דקה", "-"],
            ["Side Plank לכל צד", "4", "40 שניות", "-"],
            ["Hollow Rocks", "4", "20", "-"],
          ]},
          { label: "פינישר", note: "100 שכיבות סמיכה - כמה שפחות עצירות" },
        ],
      },
      {
        name: "אימון B - Pull Simulation",
        highlights: ["אין מתח? מחליפים במשיכות איזומטריות"],
        blocks: [
          { label: "כוח - 6 סבבים של 30 שניות", note: "מגבת כרוכה סביב רגל, מנסים \"לקרוע\" אותה במשיכה מקסימלית - ומיד אחר כך:" },
          { rows: [
            ["הרמות גב", "6", "20", "-"],
            ["Superman", "6", "20", "-"],
            ["חתירות מתחת לשולחן (אם בטוח)", "6", "10-15", "-"],
          ]},
          { label: "יד אחורית", rows: [["Diamond Push Ups", "5", "12", "-"]] },
          { label: "גב - 5 סבבים", rows: [["Y", "5", "10", "-"], ["T", "5", "10", "-"], ["W", "5", "10", "-"]] },
          { label: "Core - 4 סבבים", rows: [["V Ups", "4", "20", "-"], ["Russian Twist", "4", "40", "-"], ["Dead Bug", "4", "20", "-"]] },
          { label: "פינישר - 10 דקות", note: "כל דקה: 10 Burpees" },
        ],
      },
      {
        name: "אימון C - גיבוש",
        highlights: ["45 דקות רצוף - חוזר 9 פעמים"],
        blocks: [
          { label: "כל 5 דקות", rows: [
            ["Burpees", "9", "20", "-"],
            ["Push Ups", "9", "20", "-"],
            ["Air Squats", "9", "30", "-"],
            ["Walking Lunges", "9", "20", "-"],
            ["Bear Crawl", "9", "דקה", "-"],
          ]},
        ],
      },
    ],
  },
  {
    title: "שבועות 3-4",
    workouts: [
      {
        name: "אימון A - Push + Legs",
        highlights: ["מעלים נפח מהבסיס: שכיבות סמיכה 20→25, Pike 15→20, Bulgarian 20→25, Burpees 10→15, Wall Sit 30→60 שניות, פלאנק 60→90 שניות", "חימום: 30 סמוך-קום קל, 20 סקוואטים, 15 לאנג׳ים לכל רגל, 15 שכיבות סמיכה, 30 שניות פלאנק"],
        blocks: [
          { label: "כוח - 5 סבבים (מנוחה: דקה)", rows: [
            ["שכיבות סמיכה", "5", "20-25", "דקה"],
            ["Bulgarian Split Squat לכל רגל", "5", "25", "דקה"],
            ["Pike Push Ups", "5", "20", "דקה"],
            ["Wall Sit", "5", "60 שניות", "דקה"],
          ]},
          { label: "סבולת - 10 דקות AMRAP", rows: [
            ["Burpees", "-", "15", "-"],
            ["Mountain Climbers", "-", "20", "-"],
            ["Jump Squats", "-", "15", "-"],
          ]},
          { label: "Core - 4 סבבים", rows: [
            ["פלאנק", "4", "90 שניות", "-"],
            ["Side Plank לכל צד", "4", "40 שניות", "-"],
            ["Hollow Rocks", "4", "20", "-"],
          ]},
          { label: "פינישר", note: "100 שכיבות סמיכה - כמה שפחות עצירות" },
        ],
      },
      { name: "אימון B - Pull Simulation", highlights: ["ללא שינוי מבסיס שבועות 1-2 - ראה שם את הפירוט המלא"], blocks: [] },
      { name: "אימון C - גיבוש", highlights: ["ללא שינוי מבסיס שבועות 1-2 - ראה שם את הפירוט המלא"], blocks: [] },
    ],
  },
  {
    title: "שבועות 5-6",
    workouts: [
      {
        name: "אימון A - Push + Legs",
        highlights: ["Tempo בכל תרגילי הכוח: 4 שניות ירידה, שנייה עצירה למטה, עלייה מהירה", "בנוסף: 100 סמוך-קום בסוף האימון (מעבר לפינישר)"],
        blocks: [
          { label: "כוח - 5 סבבים, בטמפו (מנוחה: דקה)", rows: [
            ["שכיבות סמיכה", "5", "20-25", "דקה"],
            ["Bulgarian Split Squat לכל רגל", "5", "25", "דקה"],
            ["Pike Push Ups", "5", "20", "דקה"],
            ["Wall Sit", "5", "60 שניות", "דקה"],
          ]},
          { label: "פינישר", note: "100 שכיבות סמיכה + 100 סמוך-קום נוספים" },
        ],
      },
      { name: "אימון B - Pull Simulation", highlights: ["Tempo בכל תרגילי הכוח: 4 שניות ירידה, שנייה עצירה למטה, עלייה מהירה", "שאר הפירוט ללא שינוי - ראה שבועות 1-2"], blocks: [] },
      { name: "אימון C - גיבוש", highlights: ["ללא שינוי מבסיס שבועות 1-2"], blocks: [] },
    ],
  },
  {
    title: "שבועות 7-8",
    workouts: [
      {
        name: "אימון A - Push + Legs",
        highlights: ["Density: אותו נפח, מנוחה מקוצרת ל-45 שניות בין הסבבים (במקום דקה)"],
        blocks: [
          { label: "כוח - 5 סבבים (מנוחה: 45 שניות)", rows: [
            ["שכיבות סמיכה", "5", "20-25", "45 שניות"],
            ["Bulgarian Split Squat לכל רגל", "5", "25", "45 שניות"],
            ["Pike Push Ups", "5", "20", "45 שניות"],
            ["Wall Sit", "5", "60 שניות", "45 שניות"],
          ]},
          { label: "פינישר חדש - 15 דקות EMOM", rows: [
            ["Burpees", "-", "12", "-"],
            ["Push Ups", "-", "15", "-"],
            ["Squats", "-", "20", "-"],
          ]},
        ],
      },
      { name: "אימון B - Pull Simulation", highlights: ["Density: מנוחה מקוצרת ל-45 שניות בין הסבבים", "שאר הפירוט ללא שינוי - ראה שבועות 1-2"], blocks: [] },
      { name: "אימון C - גיבוש", highlights: ["ללא שינוי מבסיס שבועות 1-2"], blocks: [] },
    ],
  },
  {
    title: "שבועות 9-10",
    workouts: [
      {
        name: "אימון A",
        highlights: [],
        blocks: [
          { label: "300 שכיבות סמיכה", rows: [
            ["שכיבות סמיכה רגילות", "-", "100", "-"],
            ["שכיבות סמיכה יהלום", "-", "100", "-"],
            ["שכיבות סמיכה רחבות", "-", "100", "-"],
          ]},
        ],
      },
      {
        name: "אימון B",
        highlights: [],
        blocks: [
          { label: "1000 חזרות גב - משולב", rows: [
            ["הרמות גב", "-", "-", "-"],
            ["Superman", "-", "-", "-"],
            ["Isometric Pull", "-", "-", "-"],
            ["Y-T-W", "-", "-", "-"],
          ]},
        ],
      },
      {
        name: "אימון C - שעת גיבוש",
        highlights: ["60 דקות ללא עצירה - כמה שיותר סיבובים"],
        blocks: [
          { label: "כל סיבוב", rows: [
            ["Burpees", "-", "15", "-"],
            ["Push Ups", "-", "20", "-"],
            ["Squats", "-", "30", "-"],
            ["Lunges", "-", "20", "-"],
            ["Bear Crawl", "-", "דקה", "-"],
            ["Crab Walk", "-", "דקה", "-"],
            ["פלאנק", "-", "דקה", "-"],
          ]},
        ],
      },
    ],
  },
  {
    title: "מבחן כל שבועיים",
    body: [
      "בצע ברצף ורשום תוצאות להשוואה למבחן הקודם:",
      "מקסימום שכיבות סמיכה",
      "פלאנק מקסימלי",
      "100 Burpees לזמן",
      "300 Air Squats לזמן",
      "50 Pike Push Ups לזמן",
    ],
  },
];


function toKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatCountdown(ms) {
  if (ms <= 0) return { d: 0, h: 0, m: 0, s: 0 };
  const s = Math.floor(ms / 1000) % 60;
  const m = Math.floor(ms / 60000) % 60;
  const h = Math.floor(ms / 3600000) % 24;
  const d = Math.floor(ms / 86400000);
  return { d, h, m, s };
}

const MOTIVATION_QUOTES = [
  "הגוף מגיע עד לאן שהראש לוקח אותו.",
  "מי שמתאמן לבד היום, מוביל מחר.",
  "כאב הוא זמני. לוותר הוא לתמיד.",
  "כל אימון שאתה עושה עכשיו, מישהו אחר לא עושה.",
  "לא צריך להיות מושלם. צריך להיות עקבי.",
  "היום הקשה שלך הוא בדיוק מה שיבנה אותך.",
  "מי שרוצה - מוצא דרך. מי שלא - מוצא תירוץ.",
  "העילית לא נולדת ככה. היא בונה את עצמה, אימון אחרי אימון.",
];
function quoteOfDay() {
  const day = Math.floor(Date.now() / 86400000);
  return MOTIVATION_QUOTES[day % MOTIVATION_QUOTES.length];
}

// ---- Fitness test scoring tables (0-100 scale, per exact spec given) ----
const SCORE_TABLE_PULLUPS = [[0,0],[1,5],[2,10],[3,15],[4,20],[5,25],[6,35],[7,45],[8,50],[9,60],[10,65],[11,68],[12,72],[13,75],[14,80],[15,85],[16,85],[17,88],[18,92],[19,95],[20,100]];
const SCORE_TABLE_PULLUPS_WEIGHTED = [[0,0],[1,10],[2,20],[3,35],[4,50],[5,65],[6,75],[7,82],[8,87],[9,94],[10,98],[11,100]];
const SCORE_TABLE_DIPS = [[0,0],[1,6],[2,12],[3,20],[4,27],[5,35],[6,40],[7,50],[8,60],[9,65],[10,70],[11,74],[12,80],[13,85],[14,90],[15,93],[16,95],[17,97],[18,100]];
const SCORE_TABLE_RUN_1000 = [[185,100],[190,95],[195,90],[200,86],[205,82],[210,78],[215,74],[220,70],[225,65],[230,60],[235,55],[240,50],[248,42],[256,34],[264,25],[272,15],[280,5]];
const SCORE_TABLE_RUN_2000 = [[420,100],[430,95],[440,90],[450,86],[460,82],[470,78],[480,74],[490,70],[500,65],[510,60],[520,55],[530,50],[545,42],[560,34],[575,25],[590,15],[605,5]];
const SCORE_TABLE_RUN_3000 = SCORE_TABLE_RUN_2000;
const SCORE_TABLE_RUN_5000 = [[1100,100],[1120,96],[1140,92],[1160,88],[1180,84],[1200,80],[1220,76],[1240,72],[1260,68],[1280,64],[1300,60],[1320,56],[1350,50],[1380,44],[1410,38],[1440,32],[1470,24],[1500,16],[1530,8],[1560,3]];

function scoreFromTimeTable(table, seconds) {
  if (seconds <= table[0][0]) return table[0][1];
  if (seconds >= table[table.length - 1][0]) return table[table.length - 1][1];
  for (let i = 0; i < table.length - 1; i++) {
    const [t1, s1] = table[i], [t2, s2] = table[i + 1];
    if (seconds >= t1 && seconds <= t2) {
      const frac = (seconds - t1) / (t2 - t1);
      return Math.round(s1 + frac * (s2 - s1));
    }
  }
  return table[table.length - 1][1];
}
function scoreFromRepsTable(table, reps) {
  if (reps <= 0) return 0;
  const maxEntry = table[table.length - 1];
  if (reps >= maxEntry[0]) return 100;
  const exact = table.find(([r]) => r === reps);
  if (exact) return exact[1];
  for (let i = 0; i < table.length - 1; i++) {
    const [r1, s1] = table[i], [r2, s2] = table[i + 1];
    if (reps >= r1 && reps <= r2) {
      const frac = (reps - r1) / (r2 - r1);
      return Math.round(s1 + frac * (s2 - s1));
    }
  }
  return 0;
}
function scoreForTest(testId, value) {
  switch (testId) {
    case "run_1000": return scoreFromTimeTable(SCORE_TABLE_RUN_1000, value);
    case "run_2000": return scoreFromTimeTable(SCORE_TABLE_RUN_2000, value);
    case "run_3000": return scoreFromTimeTable(SCORE_TABLE_RUN_3000, value);
    case "run_5000": return scoreFromTimeTable(SCORE_TABLE_RUN_5000, value);
    case "pullups": return scoreFromRepsTable(SCORE_TABLE_PULLUPS, value);
    case "pullups_weighted": return scoreFromRepsTable(SCORE_TABLE_PULLUPS_WEIGHTED, value);
    case "dips": return scoreFromRepsTable(SCORE_TABLE_DIPS, value);
    case "pushups": return Math.min(Math.round(value), 100);
    default: return 0;
  }
}
const DIFFICULTY_STYLE = {
  "מתחיל": { hex: "#10b981", bg: "bg-emerald-500/15", text: "text-emerald-400", border: "border-emerald-500/40" },
  "בסיסי": { hex: "#38bdf8", bg: "bg-sky-500/15", text: "text-sky-400", border: "border-sky-500/40" },
  "מתקדם": { hex: "#f59e0b", bg: "bg-amber-500/15", text: "text-amber-400", border: "border-amber-500/40" },
  "מתקדם מאוד": { hex: "#ef4444", bg: "bg-red-500/15", text: "text-red-400", border: "border-red-500/40" },
};

function scoreColor(score) {
  if (score >= 90) return "#dc2626";
  if (score >= 75) return "#ef4444";
  if (score >= 60) return "#f97316";
  if (score >= 40) return "#fb923c";
  if (score >= 20) return "#facc15";
  return "#fde047";
}
function scoreRank(score) {
  if (score >= 90) return "עילית";
  if (score >= 75) return "מתקדם מאוד";
  if (score >= 60) return "מתקדם";
  if (score >= 40) return "בינוני";
  if (score >= 20) return "בסיסי";
  return "מתחיל";
}

const FITNESS_TESTS = [
  { id: "run_1000", label: "ריצת 1000 מטר", unit: "time", icon: Timer, hex: "#10b981" },
  { id: "run_2000", label: "ריצת 2000 מטר", unit: "time", icon: Timer, hex: "#10b981" },
  { id: "run_3000", label: "ריצת 3000 מטר", unit: "time", icon: Timer, hex: "#10b981" },
  { id: "run_5000", label: "ריצת 5000 מטר", unit: "time", icon: Timer, hex: "#10b981" },
  { id: "pullups", label: "מתח", unit: "reps", icon: Dumbbell, hex: "#10b981" },
  { id: "pullups_weighted", label: "מתח עם 6 ק״ג", unit: "reps", icon: Dumbbell, hex: "#10b981" },
  { id: "pushups", label: "שכיבות סמיכה", unit: "reps", icon: Zap, hex: "#10b981" },
  { id: "dips", label: "מקבילים", unit: "reps", icon: Zap, hex: "#10b981" },
];
const TEST_TO_BANK_CATEGORY = {
  run_1000: "כושר קרבי כללי", run_2000: "כושר קרבי כללי", run_3000: "יום סיירות", run_5000: "יום סיירות",
  pullups: "כוח פלג גוף עליון", pullups_weighted: "פלג גוף עליון קליסטניקס",
  pushups: "אימונים ללא ציוד", dips: "כוח פלג גוף עליון",
};
// Lower is better for time-based tests (running), higher is better for rep-based tests.
function isImprovement(unit, newVal, oldVal) {
  return unit === "time" ? newVal < oldVal : newVal > oldVal;
}
function formatTestValue(unit, val) {
  if (unit === "time") {
    const m = Math.floor(val / 60);
    const s = Math.round(val % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }
  return `${val}`;
}

function greetingByHour() {
  const h = new Date().getHours();
  if (h < 5) return "לילה טוב";
  if (h < 12) return "בוקר טוב";
  if (h < 17) return "צהריים טובים";
  if (h < 21) return "ערב טוב";
  return "לילה טוב";
}


function hexToRgba(hex, alpha) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// A pulsing, clear-water-like colored glow that surrounds a solid black button —
// the button interior stays black; the light lives in the box-shadow halo around it.
// hex2, when given, tints the outer/soft ring for a two-tone glow.
function glowVars(hex, hex2) {
  return {
    "--glow-strong": hexToRgba(hex, 0.75),
    "--glow-soft": hexToRgba(hex2 || hex, 0.4),
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

// Real Supabase Auth (GoTrue) over plain REST — no SDK needed. Used only when
// CONFIG.SUPABASE_URL / SUPABASE_ANON_KEY are filled in. Supabase sends the actual
// confirmation email and refuses to log in an unconfirmed account — this is the real
// verification client-side code alone cannot do.
async function supabaseSignUp(email, password, meta) {
  let res;
  try {
    res = await fetch(`${CONFIG.SUPABASE_URL.replace(/\/$/, "")}/auth/v1/signup`, {
      method: "POST",
      headers: { apikey: CONFIG.SUPABASE_ANON_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, data: meta }),
    });
  } catch (e) {
    throw new Error(`לא ניתן להתחבר לשרת [${e?.name || "?"}: ${e?.message || "unknown"}] - בדקו כתובת/פרויקט מושהה`);
  }
  const data = await res.json();
  if (!res.ok) throw new Error(data?.msg || data?.error_description || data?.error || "שגיאה בהרשמה");
  return data;
}

async function supabaseLogin(email, password) {
  let res;
  try {
    res = await fetch(`${CONFIG.SUPABASE_URL.replace(/\/$/, "")}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: CONFIG.SUPABASE_ANON_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch (e) {
    throw new Error(`לא ניתן להתחבר לשרת [${e?.name || "?"}: ${e?.message || "unknown"}] - בדקו כתובת/פרויקט מושהה`);
  }
  const data = await res.json();
  if (!res.ok) throw new Error(data?.msg || data?.error_description || "אימייל או סיסמה שגויים, או שהמייל טרם אומת");
  return data;
}

/* ============================== DATA LAYER ==============================
 * Every domain function below works against real Supabase tables when
 * CONFIG.SUPABASE_URL / SUPABASE_ANON_KEY are filled in, and transparently
 * falls back to Claude's local demo storage otherwise. Nothing else in the
 * app needs to know or care which mode is active.
 */

// Holds the real Supabase access token after login — required so Postgres'
// auth.uid() resolves correctly inside Row Level Security policies.
const session = { accessToken: null, refreshToken: null, expiresAt: null };
const SESSION_STORAGE_KEY = "sayert_session_v1";
const SESSION_MAX_IDLE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days without opening the app
const TOKEN_REFRESH_MARGIN_MS = 5 * 60 * 1000; // refresh a bit before actual expiry, not right at the edge

function persistSession(authData) {
  session.accessToken = authData.access_token;
  session.refreshToken = authData.refresh_token || session.refreshToken;
  session.expiresAt = authData.expires_in ? Date.now() + authData.expires_in * 1000 : session.expiresAt;
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      expiresAt: session.expiresAt,
      lastActiveAt: Date.now(),
    }));
  } catch (e) {}
}
function touchSessionActivity() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    parsed.lastActiveAt = Date.now();
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(parsed));
  } catch (e) {}
}
function clearPersistedSession() {
  session.accessToken = null;
  session.refreshToken = null;
  try { localStorage.removeItem(SESSION_STORAGE_KEY); } catch (e) {}
}
async function refreshAccessToken(refreshToken) {
  const res = await fetch(`${CONFIG.SUPABASE_URL.replace(/\/$/, "")}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: { apikey: CONFIG.SUPABASE_ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.msg || "רענון החיבור נכשל");
  return data;
}
// Called before every authenticated request (REST call, RPC, or AI call). A
// long-lived screen - like slowly filling out the training-plan questionnaire,
// or just leaving a tab open - can easily outlast the access token's normal
// lifetime; without this, the *first* request after that point fails outright
// instead of quietly refreshing first. Never throws: if refresh fails, the
// caller proceeds with whatever token it has and lets the real request surface
// the actual error, rather than blocking on a network hiccup here.
async function ensureFreshToken() {
  if (!session.accessToken || !session.refreshToken) return;
  if (session.expiresAt && Date.now() < session.expiresAt - TOKEN_REFRESH_MARGIN_MS) return;
  try {
    const authData = await refreshAccessToken(session.refreshToken);
    persistSession(authData);
  } catch (e) {
    // leave the existing (possibly stale) token in place - the request itself will surface any real failure
  }
}
// Called once when the app boots: if a session was saved within the last 7
// days of actual use, silently restore it (refreshing the access token if
// needed) instead of showing the login screen. Anything older, or missing,
// falls through to a normal login prompt.
async function restorePersistedSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.refreshToken) return null;
    if (Date.now() - (parsed.lastActiveAt || 0) > SESSION_MAX_IDLE_MS) {
      clearPersistedSession();
      return null;
    }
    const authData = await refreshAccessToken(parsed.refreshToken);
    persistSession(authData);
    return authData;
  } catch (e) {
    clearPersistedSession();
    return null;
  }
}

function useSupabase() {
  return Boolean(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY);
}

async function sbRequest(method, table, { query = "", body } = {}) {
  await ensureFreshToken();
  const res = await fetch(`${CONFIG.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/${table}${query}`, {
    method,
    headers: {
      apikey: CONFIG.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${session.accessToken || CONFIG.SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      ...(method !== "GET" ? { Prefer: "return=representation" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(t || "שגיאת שרת");
  }
  if (res.status === 204) return [];
  return res.json();
}

// Uploads a real image file to Supabase Storage (the 'unit-images' bucket) and
// returns a public URL pointing to that now-hosted copy - this is the coach's own
// file, uploaded to their own project, not a pasted link to someone else's image.
async function uploadUnitImage(file) {
  const base = CONFIG.SUPABASE_URL.replace(/\/$/, "");
  const path = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const res = await fetch(`${base}/storage/v1/object/unit-images/${path}`, {
    method: "POST",
    headers: {
      apikey: CONFIG.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${session.accessToken || CONFIG.SUPABASE_ANON_KEY}`,
      "Content-Type": file.type || "application/octet-stream",
    },
    body: file,
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(t || "העלאת התמונה נכשלה");
  }
  return `${base}/storage/v1/object/public/unit-images/${path}`;
}


// If you paste a key directly into CONFIG.GEMINI_API_KEY below, that's used straight
// away — simplest option, works immediately. If you leave it empty and later deploy
// the gemini-chat Edge Function, the app automatically switches to that instead (the
// key then never reaches the browser at all). Either way nothing else needs to change.
async function aiChat(systemPrompt, userText, history = []) {
  if (CONFIG.GEMINI_API_KEY) return callGemini(CONFIG.GEMINI_API_KEY, systemPrompt, userText, history);
  if (useSupabase()) {
    await ensureFreshToken();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 110000);
    let res;
    try {
      res = await fetch(`${CONFIG.SUPABASE_URL.replace(/\/$/, "")}/functions/v1/gemini-chat`, {
        method: "POST",
        headers: {
          apikey: CONFIG.SUPABASE_ANON_KEY,
          Authorization: `Bearer ${session.accessToken || CONFIG.SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ systemPrompt, userText, history }),
        signal: controller.signal,
      });
    } catch (e) {
      if (e.name === "AbortError") throw new Error("הבקשה ארכה יותר מדי זמן - בדוק/י חיבור לאינטרנט");
      throw new Error("שגיאת רשת - בדוק/י חיבור לאינטרנט");
    } finally {
      clearTimeout(timeoutId);
    }
    if (!res.ok) {
      const errBody = await res.json().catch(() => null);
      throw new Error(errBody?.error || `AI request failed (${res.status})`);
    }
    const data = await res.json();
    return data.text || "לא התקבלה תשובה מהמאמן.";
  }
  throw new Error("no AI configured");
}

// health_issues is stored as one text column, not an array — these convert between
// that and the chip-based multi-select UI. The round-trip is a best-effort parse
// based on matching known HEALTH_OPTIONS substrings, not a lossless format.
function healthIssuesToText(issues, otherNote) {
  const parts = (issues || []).filter((i) => i !== "אחר");
  if ((issues || []).includes("אחר")) parts.push(otherNote?.trim() ? `אחר: ${otherNote.trim()}` : "אחר");
  return parts.join(", ");
}
function healthIssuesFromText(text) {
  if (!text) return { issues: [], otherNote: "" };
  const issues = HEALTH_OPTIONS.filter((opt) => opt !== "אחר" && text.includes(opt));
  const otherMatch = text.match(/אחר:\s*(.*)$/);
  if (otherMatch || text.includes("אחר")) issues.push("אחר");
  return { issues, otherNote: otherMatch ? otherMatch[1].trim() : "" };
}

// Maps between the app's internal nested `profile` object (used throughout the UI)
// and the real flat columns on the `profiles` table.
// Note: needs these columns added once Supabase is reconnected (not in the original schema):
// alter table profiles add column if not exists gibush_date date;
// alter table profiles add column if not exists gibush_type text;
// alter table profiles add column if not exists war_mode boolean default false;
// alter table profiles add column if not exists light_mode boolean default false;
function profileToDb(user) {
  const p = user.profile || {};
  return {
    full_name: p.fullName || null,
    role: user.role,
    team_id: p.teamCode ? Number(p.teamCode) : null,
    age: p.age ?? null,
    height: p.height ?? null,
    weight: p.weight ?? null,
    is_healthy: p.healthy ?? true,
    health_issues: healthIssuesToText(p.healthIssues || [], p.healthOtherNote || ""),
    target_unit: p.targetUnit || null,
    fitness_level: p.level || null,
    onboarded: user.onboarded,
    network: user.network || null,
    payment_status: user.paymentStatus || null,
    gibush_date: p.gibushDate || null,
    gibush_type: p.gibushType || null,
    war_mode: Boolean(p.warMode),
    light_mode: Boolean(p.lightMode),
    streak_value: p.streakValue ?? 0,
    streak_last_date: p.streakLastDate || null,
    photo_url: p.photoUrl || null,
    custom_bg_url: p.customBgUrl || null,
    phone: p.phone || null,
    city: p.city || null,
    grade: p.grade || null,
    custom_bg_enabled: Boolean(p.customBgEnabled),
  };
}
function profileFromDb(r) {
  const unitObj = UNITS.find((u) => u.id === r.target_unit);
  const { issues, otherNote } = healthIssuesFromText(r.health_issues);
  const hasProfile = r.age != null || r.fitness_level || r.target_unit;
  const profile = hasProfile
    ? {
        fullName: r.full_name || "",
        age: r.age, height: r.height, weight: r.weight,
        healthy: r.is_healthy,
        healthIssues: issues, healthOtherNote: otherNote,
        level: r.fitness_level || "",
        targetUnit: r.target_unit || "",
        targetUnitName: unitObj ? unitObj.name : "",
        teamCode: r.team_id != null ? String(r.team_id) : "",
        gibushDate: r.gibush_date || "",
        gibushType: r.gibush_type || "",
        warMode: Boolean(r.war_mode),
        lightMode: Boolean(r.light_mode),
        streakValue: r.streak_value ?? 0,
        streakLastDate: r.streak_last_date || "",
        photoUrl: r.photo_url || "",
        customBgUrl: r.custom_bg_url || "",
        phone: r.phone || "",
        city: r.city || "",
        grade: r.grade || "",
        customBgEnabled: Boolean(r.custom_bg_enabled),
      }
    : null;
  return { id: r.id, email: r.email, role: r.role, network: r.network, onboarded: Boolean(r.onboarded), accountType: r.account_type || "individual", tier: r.tier || null, routePercentage: Number(r.route_percentage) || 0, requiresPayment: Boolean(r.requires_payment), paymentStatus: r.payment_status || null, profile };
}

async function fetchOwnProfile(uid) {
  const rows = await sbRequest("GET", "profiles", { query: `?id=eq.${uid}&select=*` });
  const r = rows[0];
  if (!r) return null;
  return profileFromDb(r);
}





async function saveUserProfile(user) {
  if (useSupabase()) {
    await sbRequest("PATCH", "profiles", { query: `?id=eq.${user.id}`, body: profileToDb(user) });
    return;
  }
  const users = await storageGetList("app_users");
  await storageSetList("app_users", users.map((u) => (u.id === user.id ? user : u)));
}


// ---- Articles (עיתון טיפים) — stored in app_content as category='tip_article' ----
// Note: image_url needs `alter table app_content add column if not exists image_url text;`
// added to the schema for this to persist once Supabase is connected.
async function loadArticlesRemote() {
  if (useSupabase()) {
    const rows = await sbRequest("GET", "app_content", { query: "?select=*&category=eq.tip_article&order=created_at.desc" });
    return rows.map((r) => ({ id: r.id, title: r.title, excerpt: r.body, unit: r.subcategory || "כללי", author: "", imageUrl: r.image_url || "" }));
  }
  return storageGetList("articles");
}

// ---- Training bank & Hub units/gibushim/unit-tips content — app_content in real
// Supabase mode, a local storage key in local mode. Starts empty either way,
// populated only by an admin (via Management tab) or, once reconnected, via
// Supabase directly.
// Convention: category='training_pool' with subcategory one of the 7 TRAINING_BANK ids;
// category='unit_info' with subcategory in ('יחידות','גיבושים','ערכים');
// category='unit_tips' with subcategory = one of the UNITS ids (e.g. 'shayetet') -
// shown only to trainees whose profile.targetUnit matches that same id.
// dateLabel is only meaningful for גיבושים content (the מועד shown on tap) - needs
// `alter table app_content add column if not exists date_label text;` in Supabase.
// ---- Fitness tests (running times, pull-ups, push-ups, dips - tracked over time) ----
function fitnessTestFromDb(r) {
  return { id: r.id, testType: r.test_type, value: Number(r.value), date: r.test_date };
}
async function loadFitnessTests(userId, testType) {
  if (useSupabase()) {
    const rows = await sbRequest("GET", "fitness_tests", { query: `?select=*&user_id=eq.${userId}&test_type=eq.${testType}&order=test_date.asc` });
    return rows.map(fitnessTestFromDb);
  }
  const all = await storageGetList(`fitness:${userId}`);
  return all.filter((t) => t.testType === testType);
}
async function loadAllFitnessTests(userId) {
  if (useSupabase()) {
    const rows = await sbRequest("GET", "fitness_tests", { query: `?select=*&user_id=eq.${userId}&order=test_date.asc` });
    return rows.map(fitnessTestFromDb);
  }
  return storageGetList(`fitness:${userId}`);
}
async function addFitnessTest(userId, entry) {
  if (useSupabase()) {
    const rows = await sbRequest("POST", "fitness_tests", { body: { user_id: userId, test_type: entry.testType, value: entry.value, test_date: entry.date } });
    return fitnessTestFromDb(rows[0]);
  }
  const all = await storageGetList(`fitness:${userId}`);
  const saved = { id: `local_${Date.now()}`, ...entry };
  await storageSetList(`fitness:${userId}`, [...all, saved]);
  return saved;
}
async function updateFitnessTest(id, value, date) {
  if (useSupabase()) {
    await sbRequest("PATCH", "fitness_tests", { query: `?id=eq.${id}`, body: { value, test_date: date } });
    return;
  }
}
async function deleteFitnessTest(userId, id) {
  if (useSupabase()) {
    await sbRequest("DELETE", "fitness_tests", { query: `?id=eq.${id}` });
    return;
  }
  const all = await storageGetList(`fitness:${userId}`);
  await storageSetList(`fitness:${userId}`, all.filter((t) => t.id !== id));
}

async function loadValueReflection(userId, contentId) {
  if (useSupabase()) {
    const rows = await sbRequest("GET", "value_reflections", { query: `?select=reflection_text&user_id=eq.${userId}&content_id=eq.${contentId}` });
    return rows[0]?.reflection_text || "";
  }
  return "";
}
async function saveValueReflection(userId, contentId, text) {
  if (useSupabase()) {
    const existing = await sbRequest("GET", "value_reflections", { query: `?select=id&user_id=eq.${userId}&content_id=eq.${contentId}` });
    if (existing.length > 0) {
      await sbRequest("PATCH", "value_reflections", { query: `?id=eq.${existing[0].id}`, body: { reflection_text: text } });
    } else {
      await sbRequest("POST", "value_reflections", { body: { user_id: userId, content_id: contentId, reflection_text: text } });
    }
  }
}

async function loadFitnessGoals(userId) {
  if (useSupabase()) {
    const rows = await sbRequest("GET", "fitness_goals", { query: `?select=*&user_id=eq.${userId}` });
    const map = {};
    for (const r of rows) map[r.test_type] = Number(r.target_value);
    return map;
  }
  return (await storageGetList(`fitness_goals:${userId}`)).reduce((m, g) => ({ ...m, [g.testType]: g.targetValue }), {});
}
async function saveFitnessGoal(userId, testType, targetValue) {
  if (useSupabase()) {
    const existing = await sbRequest("GET", "fitness_goals", { query: `?select=id&user_id=eq.${userId}&test_type=eq.${testType}` });
    if (existing.length > 0) {
      await sbRequest("PATCH", "fitness_goals", { query: `?id=eq.${existing[0].id}`, body: { target_value: targetValue } });
    } else {
      await sbRequest("POST", "fitness_goals", { body: { user_id: userId, test_type: testType, target_value: targetValue } });
    }
    return;
  }
  const all = await storageGetList(`fitness_goals:${userId}`);
  await storageSetList(`fitness_goals:${userId}`, [...all.filter((g) => g.testType !== testType), { testType, targetValue }]);
}

async function loadContentRemote(category, subcategory) {
  if (useSupabase()) {
    let query = `?select=*&category=eq.${category}&order=created_at.desc`;
    if (subcategory) query += `&subcategory=eq.${encodeURIComponent(subcategory)}`;
    const rows = await sbRequest("GET", "app_content", { query });
    return rows.map((r) => ({ id: r.id, title: r.title, body: r.body, subcategory: r.subcategory, dateLabel: r.date_label || "", imageUrl: r.image_url || "", difficulty: r.difficulty || "", createdAt: r.created_at }));
  }
  const all = await storageGetList("app_content_local");
  return all.filter((c) => c.category === category && (!subcategory || c.subcategory === subcategory));
}


// ---- Personal training logs (per-user calendar entries) ----
function logFromDb(r) {
  return { id: r.id, date: r.date, time: r.time, endTime: r.end_time, title: r.title, detail: r.detail, category: r.category || "", location: r.location || "", partnerOptIn: Boolean(r.partner_opt_in) };
}
async function loadPersonalLogsRemote(userId) {
  if (useSupabase()) {
    const rows = await sbRequest("GET", "personal_logs", { query: `?select=*&user_id=eq.${userId}&order=date.desc` });
    return rows.map(logFromDb);
  }
  return storageGetList(`logs:${userId}`);
}
async function addPersonalLogRemote(userId, entry) {
  if (useSupabase()) {
    const rows = await sbRequest("POST", "personal_logs", { body: { user_id: userId, date: entry.date, time: entry.time, end_time: entry.endTime || null, title: entry.title, detail: entry.detail, category: entry.category || null, location: entry.location || null } });
    return logFromDb(rows[0]);
  }
  const logs = await storageGetList(`logs:${userId}`);
  await storageSetList(`logs:${userId}`, [entry, ...logs]);
  return entry;
}
async function updatePersonalLogRemote(userId, id, patch) {
  if (useSupabase()) {
    await sbRequest("PATCH", "personal_logs", { query: `?id=eq.${id}`, body: patch });
    return;
  }
  const logs = await storageGetList(`logs:${userId}`);
  await storageSetList(`logs:${userId}`, logs.map((l) => (l.id === id ? { ...l, ...patch } : l)));
}
async function removePersonalLogRemote(userId, id) {
  if (useSupabase()) {
    await sbRequest("DELETE", "personal_logs", { query: `?id=eq.${id}` });
    return;
  }
  const logs = await storageGetList(`logs:${userId}`);
  await storageSetList(`logs:${userId}`, logs.filter((l) => l.id !== id));
}

async function loadReflectionsRemote(userId) {
  if (useSupabase()) {
    const rows = await sbRequest("GET", "training_reflections", { query: `?select=*&user_id=eq.${userId}&order=created_at.desc` });
    return rows.map((r) => ({
      id: r.id, trainingRefId: r.training_ref_id, title: r.training_title, date: r.training_date, group: r.is_group,
      keep1: r.keep1, keep2: r.keep2, improve1: r.improve1, improve2: r.improve2, aiTips: r.ai_tips,
    }));
  }
  return storageGetList(`reflections:${userId}`);
}
async function addReflectionRemote(userId, entry) {
  if (useSupabase()) {
    const rows = await sbRequest("POST", "training_reflections", {
      body: { user_id: userId, training_ref_id: entry.trainingRefId, training_title: entry.title, training_date: entry.date, is_group: entry.group, keep1: entry.keep1, keep2: entry.keep2, improve1: entry.improve1, improve2: entry.improve2, ai_tips: entry.aiTips },
    });
    const r = rows[0];
    return { id: r.id, trainingRefId: r.training_ref_id, title: r.training_title, date: r.training_date, group: r.is_group, keep1: r.keep1, keep2: r.keep2, improve1: r.improve1, improve2: r.improve2, aiTips: r.ai_tips };
  }
  const list = await storageGetList(`reflections:${userId}`);
  const saved = { id: `local_${Date.now()}`, ...entry };
  await storageSetList(`reflections:${userId}`, [saved, ...list]);
  return saved;
}



// ---- "המסלול שלי" - AI-generated training plans for independent trainees ----

// ---- Values consultation: each core value has its own tracking page. A trainee
// writes daily entries touching that value and gets an AI response per entry.
// Stories are separate read-only content tied to the same value by title. ----
const VALUE_META = {
  "שאיפה למצוינות": { icon: Trophy, hex: "#eab308" },
  "רעות": { icon: Users, hex: "#38bdf8" },
  "נחישות": { icon: Flame, hex: "#f97316" },
  "יוזמה והנהגה": { icon: Compass, hex: "#06b6d4" },
  "משמעת": { icon: Shield, hex: "#10b981" },
  "נתינה למען האחר": { icon: Heart, hex: "#84cc16" },
  "אחריות": { icon: Anchor, hex: "#3b82f6" },
  "אמינות": { icon: ClipboardCheck, hex: "#14b8a6" },
};
async function deleteValueEntry(entryId) {
  if (!useSupabase()) return;
  await sbRequest("DELETE", "value_entries", { query: `?id=eq.${entryId}` });
}
async function loadCoreValues() {
  if (!useSupabase()) return [];
  const rows = await sbRequest("GET", "app_content", { query: "?select=id,title,body&category=eq.unit_info&subcategory=eq.ערכי_ליבה&order=created_at.asc" });
  return rows.map((r) => ({ id: r.id, title: r.title, body: r.body }));
}
async function loadValueStory(valueTitle) {
  if (!useSupabase()) return null;
  const rows = await sbRequest("GET", "app_content", { query: `?select=body&category=eq.unit_info&subcategory=eq.סיפורי_ערכים&title=eq.${encodeURIComponent(valueTitle)}` });
  return rows[0]?.body || null;
}
async function loadValueEntries(userId, valueId) {
  if (!useSupabase()) return [];
  const rows = await sbRequest("GET", "value_entries", { query: `?select=*&user_id=eq.${userId}&value_id=eq.${valueId}&order=created_at.desc` });
  return rows.map((r) => ({ id: r.id, entryText: r.entry_text, aiResponse: r.ai_response, createdAt: r.created_at }));
}
async function loadAllValueEntriesForWeek(userId, sinceIso) {
  if (!useSupabase()) return [];
  const rows = await sbRequest("GET", "value_entries", { query: `?select=*&user_id=eq.${userId}&created_at=gte.${sinceIso}&order=created_at.desc` });
  return rows.map((r) => ({ id: r.id, valueId: r.value_id, entryText: r.entry_text, aiResponse: r.ai_response, createdAt: r.created_at }));
}
async function saveValueEntry(userId, valueId, entryText, aiResponse) {
  if (!useSupabase()) return null;
  const rows = await sbRequest("POST", "value_entries", { body: { user_id: userId, value_id: valueId, entry_text: entryText, ai_response: aiResponse } });
  return rows[0];
}


async function loadTrainingPlan(userId) {
  if (!useSupabase()) return null;
  const rows = await sbRequest("GET", "training_plans", { query: `?select=*&user_id=eq.${userId}` });
  if (rows.length === 0) return null;
  const r = rows[0];
  return {
    id: r.id, title: r.title, unitId: r.unit_id, unitName: r.unit_name, level: r.level,
    weeklyPlan: r.weekly_plan || [], dimensionProgress: r.dimension_progress || {}, chatHistory: r.chat_history || [],
    athleteProfile: r.athlete_profile || null,
    createdAt: r.created_at, updatedAt: r.updated_at,
  };
}
async function saveTrainingPlan(userId, plan) {
  if (!useSupabase()) return plan;
  const body = {
    user_id: userId, title: plan.title, unit_id: plan.unitId, unit_name: plan.unitName, level: plan.level,
    weekly_plan: plan.weeklyPlan, dimension_progress: plan.dimensionProgress, chat_history: plan.chatHistory,
    athlete_profile: plan.athleteProfile || null,
    updated_at: new Date().toISOString(),
  };
  if (plan.id) {
    await sbRequest("PATCH", "training_plans", { query: `?id=eq.${plan.id}`, body });
    return plan;
  }
  const rows = await sbRequest("POST", "training_plans", { body });
  return { ...plan, id: rows[0].id };
}
async function addPlanCalendarItem(userId, planId, entry) {
  if (!useSupabase()) return;
  await sbRequest("POST", "plan_calendar_items", {
    body: { user_id: userId, plan_id: planId, title: entry.title, category: entry.category, date: entry.date, start_time: entry.startTime, end_time: entry.endTime },
  });
}



async function hashPassword(pw) {
  const enc = new TextEncoder().encode(pw);
  const buf = await window.crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function storageGetList(key) {
  try {
    if (typeof window !== "undefined" && window.storage) {
      const res = await window.storage.get(key, true);
      return res && res.value ? JSON.parse(res.value) : [];
    }
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

async function storageSetList(key, list) {
  try {
    if (typeof window !== "undefined" && window.storage) {
      await window.storage.set(key, JSON.stringify(list), true);
      return;
    }
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) {
    console.error("storage set failed", key, e);
  }
}

async function callGemini(apiKey, systemPrompt, userText, history = []) {
  const contents = [
    ...history.map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] })),
    { role: "user", parts: [{ text: userText }] },
  ];
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
      }),
    }
  );
  if (!res.ok) {
    const errBody = await res.json().catch(() => null);
    throw new Error(errBody?.error?.message || `Gemini request failed (${res.status})`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || "לא התקבלה תשובה מהמאמן.";
}

function localCoachReply(text) {
  const t = text.toLowerCase();
  if (t.includes("שינה")) return "שאפו ל-7-9 שעות שינה בלילה. שינה היא חלק מהאימון עצמו - היא הזמן שבו הגוף בונה כוח ומתאושש.";
  if (t.includes("תזונה") || t.includes("אוכל")) return "לפני אימון קשה - פחמימות קלות לעיכול ומעט חלבון. אחרי אימון - חלבון + פחמימה תוך 60 דקות לשיקום מהיר.";
  if (t.includes("שין ספלינט") || t.includes("שוקיים")) return "כאב בשוקיים דורש הפחתת עומס ריצה מיידית ומעבר לאימון קרוס (שחייה/אופניים) לכמה ימים. אם הכאב נמשך, פנו לפיזיותרפיסט.";
  if (t.includes("פציעה") || t.includes("כואב")) return "אל תתאמנו דרך כאב חד. מנוחה יחסית, קרח ב-48 השעות הראשונות, ופנייה לאיש מקצוע אם אין שיפור תוך 3-4 ימים.";
  return "שאלה טובה. בגדול - התמידו, בנו עומס בהדרגה, ותנו לגוף להתאושש.";
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl bg-zinc-900/70 backdrop-blur-md border border-zinc-800/60 shadow-2xl shadow-black/50 ring-1 ring-white/[0.03] transition-all duration-300 ease-out hover:border-emerald-500/40 hover:shadow-emerald-500/10 ${className}`}>
      {children}
    </div>
  );
}


class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("SayertTracking crash caught by ErrorBoundary:", error, info?.componentStack);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center" dir="rtl">
          <div className="w-14 h-14 rounded-2xl bg-red-500/15 border-2 border-red-500/40 flex items-center justify-center mb-4">
            <AlertTriangle size={26} className="text-red-400" />
          </div>
          <div className="text-lg font-black text-zinc-100 mb-1.5">משהו השתבש</div>
          <div className="text-[13px] text-zinc-500 mb-5 max-w-xs leading-relaxed">
            קרתה תקלה לא צפויה במסך הזה. אפשר לנסות שוב, וזה בדרך כלל נפתר.
          </div>
          <div className="flex flex-col gap-2 w-full max-w-[220px]">
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="rounded-xl py-2.5 text-sm font-bold bg-emerald-500 text-black active:scale-95 transition"
            >
              נסה שוב
            </button>
            <button
              onClick={() => window.location.reload()}
              className="rounded-xl py-2.5 text-sm font-bold bg-zinc-800 text-zinc-300 active:scale-95 transition"
            >
              רענן את האפליקציה
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Reusable "this feature needs premium" screen - shown in place of a gated
// feature's real content, with a clear path to the upgrade flow.
function PremiumStatusToggle({ isPremium, size = "normal" }) {
  const isSmall = size === "small";
  return (
    <div className="flex items-center gap-2">
      <div className={`relative ${isSmall ? "w-9 h-5" : "w-12 h-6.5"} rounded-full transition-colors duration-300`} style={{ backgroundColor: isPremium ? "#10b981" : "#3f3f46" }}>
        <div
          className={`absolute top-0.5 ${isSmall ? "w-4 h-4" : "w-5 h-5"} rounded-full bg-white transition-all duration-300`}
          style={{ [isPremium ? "left" : "right"]: 2 }}
        />
      </div>
      <span className={`${isSmall ? "text-[9px]" : "text-[11px]"} font-black uppercase`} style={{ color: isPremium ? "#10b981" : "#71717a" }}>
        {isPremium ? "ON" : "OFF"}
      </span>
    </div>
  );
}

function PremiumLock({ title, description, icon: Icon = Lock }) {
  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border-2 border-amber-500/50 flex items-center justify-center mb-4">
        <Icon size={28} className="text-amber-400" />
      </div>
      <div className="text-lg font-black text-zinc-100 mb-2">{title}</div>
      <div className="text-[13px] text-zinc-500 mb-6 max-w-xs leading-relaxed">{description}</div>
      <div className="rounded-2xl px-5 py-3.5 flex flex-col items-center gap-2" style={{ background: "var(--card-base-alt)", boxShadow: "0 0 0 1.5px #3f3f4680 inset" }}>
        <span className="text-[13px] font-bold text-zinc-400">אינך מנוי</span>
        <PremiumStatusToggle isPremium={false} />
      </div>
    </div>
  );
}

function SectionTitle({ icon: Icon, children, tone = "emerald" }) {
  const toneMap = {
    emerald: { text: "text-emerald-400", hex: "#10b981" },
    amber: { text: "text-amber-400", hex: "#f59e0b" },
    red: { text: "text-red-400", hex: "#ef4444" },
  };
  const t = toneMap[tone];
  return (
    <div className="flex items-center gap-2.5 mb-3">
      {Icon && (
        <div className="w-7 h-7 rounded-lg bg-black/40 border flex items-center justify-center shrink-0" style={{ borderColor: `${t.hex}40`, boxShadow: `0 0 10px ${t.hex}25` }}>
          <Icon size={14} className={t.text} />
        </div>
      )}
      <h3 className="text-base font-bold tracking-wide text-zinc-100"><span className="hb-underline" style={{ "--ul": t.hex }}>{children}</span></h3>
    </div>
  );
}


function GlowButton({ children, onClick, tone = "emerald", icon: Icon, className = "", disabled }) {
  const toneMap = {
    emerald: "bg-gradient-to-l from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 text-black font-black shadow-emerald-500/40 hover:shadow-emerald-400/60 hover:shadow-xl hover:scale-[1.02]",
    amber: "bg-amber-500 hover:bg-amber-400 text-black shadow-amber-500/30 hover:shadow-amber-400/50 hover:shadow-xl hover:scale-[1.02]",
    red: "bg-red-600 hover:bg-red-500 text-white shadow-red-600/30 hover:shadow-red-500/50 hover:shadow-xl hover:scale-[1.02]",
    ghost: "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 shadow-none border border-zinc-700",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-base font-bold shadow-lg transition-all duration-300 ease-out active:scale-95 disabled:opacity-40 disabled:active:scale-100 disabled:hover:shadow-lg disabled:hover:scale-100 ${toneMap[tone]} ${className}`}
    >
      {Icon && <Icon size={16} className={Icon === Loader2 ? "animate-spin" : ""} />}
      {children}
    </button>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  const toneMap = {
    success: "bg-emerald-500 text-black",
    error: "bg-red-600 text-white",
    info: "bg-zinc-800 text-zinc-100 border border-zinc-700",
  };
  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 max-w-[85%] px-1 py-1 rounded-xl text-base font-bold">
      <div className={`px-4 py-2.5 rounded-xl shadow-2xl ${toneMap[toast.tone]}`}>{toast.msg}</div>
    </div>
  );
}

/* ============================== RATING BUTTONS (1-5) ============================== */


/* ============================== INTRO CAROUSEL ============================== */

/* ============================== ENTRY + AUTH (visual system "au*") ============================== */

const AU_CSS = `
@keyframes auSpin { to { transform: rotate(360deg); } }
@keyframes auSpinRev { to { transform: rotate(-360deg); } }
@keyframes auRise { from { opacity: 0; transform: translateY(14px) scale(0.985); } to { opacity: 1; transform: none; } }
@keyframes auPulse { 0%,100% { opacity: .55; transform: scale(1); } 50% { opacity: 1; transform: scale(1.06); } }
@keyframes auSweep { 0% { transform: translateY(-120%); } 100% { transform: translateY(900%); } }
@keyframes auShimmer { 0% { transform: translateX(-120%) skewX(-18deg); } 100% { transform: translateX(380%) skewX(-18deg); } }
@keyframes auGrad { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
@keyframes auTwinkle { 0%,100% { opacity: .15; transform: scale(.8); } 50% { opacity: .9; transform: scale(1.3); } }
@keyframes auPing { 0% { box-shadow: 0 0 0 0 rgba(16,185,129,.45); } 100% { box-shadow: 0 0 0 14px rgba(16,185,129,0); } }
@keyframes auTag { 0% { opacity: 0; transform: translateY(6px); } 14% { opacity: 1; transform: none; } 86% { opacity: 1; } 100% { opacity: 0; } }
@keyframes auDraw { from { stroke-dashoffset: var(--len); } to { stroke-dashoffset: 0; } }
@keyframes auBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes auShake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-6px); } 40% { transform: translateX(6px); } 60% { transform: translateX(-4px); } 80% { transform: translateX(4px); } }
@keyframes auFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
.au-field { transition: box-shadow .25s, border-color .25s, background .25s; }
.au-field:focus-within { border-color: #10b981 !important; box-shadow: 0 0 0 3px rgba(16,185,129,.16), 0 0 22px rgba(16,185,129,.18); background: rgba(16,185,129,.05); }
`;

function AuBackdrop({ hex = "#10b981", hex2 = "#a855f7", hex3 = "#38bdf8", strong = false }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      <style>{AU_CSS}</style>
      <FxStyles />
      <FxAmbience hex={hex} hex2={hex2} hex3={hex3} icons={[Shield, Target, Crosshair]} particles={6} dots />
      <div className="absolute inset-0 tech-grid opacity-30" />
      {strong && <div className="absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ opacity: 0.07 }}><Crosshair size={360} strokeWidth={0.6} style={{ color: hex }} /></div>}
      <div className="absolute inset-x-0 h-28" style={{ background: `linear-gradient(180deg, transparent, ${hex}22, transparent)`, animation: "auSweep 7s linear infinite", opacity: 0.5 }} />
      {Array.from({ length: 14 }).map((_, i) => (
        <span key={i} className="absolute rounded-full" style={{ width: 2 + (i % 3), height: 2 + (i % 3), left: `${(i * 37 + 7) % 96}%`, top: `${(i * 53 + 5) % 92}%`, background: i % 3 === 0 ? hex2 : hex, animation: `auTwinkle ${3 + (i % 5)}s ease-in-out ${(i % 7) * 0.5}s infinite` }} />
      ))}
      {[["top-3 right-3", "border-t-2 border-r-2"], ["top-3 left-3", "border-t-2 border-l-2"], ["bottom-3 right-3", "border-b-2 border-r-2"], ["bottom-3 left-3", "border-b-2 border-l-2"]].map(([pos, b], i) => (
        <div key={i} className={`absolute ${pos} w-5 h-5 ${b} border-emerald-500/40`} style={{ animation: `auPulse 3s ease-in-out ${i * 0.4}s infinite` }} />
      ))}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 55%, rgba(0,0,0,.6) 100%)" }} />
    </div>
  );
}

function AuLogo({ size = 132, badge = true }) {
  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <div className="absolute -inset-3 rounded-full" style={{ background: "conic-gradient(from 0deg, #10b981, transparent 28%, transparent 62%, #a855f7 80%, #10b981)", opacity: 0.45, animation: "auSpin 9s linear infinite", WebkitMask: "radial-gradient(circle, transparent 62%, #000 63%)", mask: "radial-gradient(circle, transparent 62%, #000 63%)" }} />
      <div className="absolute -inset-6 rounded-full border border-dashed border-emerald-500/25" style={{ animation: "auSpinRev 22s linear infinite" }} />
      <div className="absolute inset-0 rounded-full" style={{ animation: "auPing 2.8s ease-out infinite" }} />
      <img src={logoImg} alt="SayertTracking" className="relative w-full h-full object-cover rounded-full" style={{ boxShadow: "0 0 26px rgba(16,185,129,.4)", animation: "auFloat 6s ease-in-out infinite" }} />
      {badge && (
        <div className="absolute -top-1 -left-1 w-8 h-8 rounded-full bg-black border-2 border-emerald-500/60 flex items-center justify-center" style={{ animation: "auPulse 3s ease-in-out infinite" }}>
          <Shield size={14} className="text-emerald-400" />
        </div>
      )}
    </div>
  );
}

function AuBrand({ tagline = true, idx = 0 }) {
  const TAGS = ["כל אימון מקרב אותך למטרה", "מי שמתאמן היום, מוביל מחר", "הדרך ליחידות העילית מתחילה כאן", "עקביות מנצחת כישרון"];
  return (
    <div className="text-center">
      <div className="text-[28px] font-black tracking-wide bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#10b981,#a7f3d0,#a855f7,#10b981)", backgroundSize: "250% auto", animation: "auGrad 6s ease-in-out infinite" }}>SayertTracking</div>
      <div className="mx-auto w-12 h-1 rounded-full my-1.5" style={{ backgroundImage: "linear-gradient(90deg,#10b981,#a855f7,#10b981)", backgroundSize: "300% auto", animation: "auGrad 5s ease-in-out infinite" }} />
      <div className="text-[12px] text-zinc-500 tracking-[0.25em] font-bold">המעטפת לסיירת</div>
      {tagline && (
        <div className="h-6 mt-2.5 flex items-center justify-center overflow-hidden">
          <div key={idx} className="text-[13px] text-emerald-400/90 font-semibold" style={{ animation: "auTag 3.4s ease-in-out" }}>{TAGS[idx % TAGS.length]}</div>
        </div>
      )}
    </div>
  );
}

function AuField({ label, icon: Icon, valid, children, hint, shake }) {
  return (
    <div style={shake ? { animation: "auShake .4s" } : undefined}>
      <label className="text-[12px] text-zinc-400 font-bold flex items-center gap-1.5 mb-1">
        {Icon && <Icon size={12} className="text-emerald-500" />} {label}
        {valid === true && <CheckCircle2 size={13} className="text-emerald-400 mr-auto" />}
      </label>
      <div className="au-field relative rounded-xl border-2 border-zinc-800 bg-black/50">{children}</div>
      {hint && <div className="text-[11px] text-zinc-500 mt-1 leading-snug">{hint}</div>}
    </div>
  );
}

function AuPasswordMeter({ password }) {
  const checks = [
    { ok: password.length >= 6, t: "6+ תווים" },
    { ok: /[A-Za-z֐-׿]/.test(password) && /\d/.test(password), t: "אות ומספר" },
    { ok: password.length >= 10, t: "10+ תווים" },
  ];
  const score = checks.filter((c) => c.ok).length;
  const col = ["#3f3f46", "#ef4444", "#f59e0b", "#10b981"][score];
  return (
    <div className="mt-1.5">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => <div key={i} className="flex-1 h-1 rounded-full overflow-hidden bg-zinc-800"><div className="h-full rounded-full" style={{ width: score > i ? "100%" : "0%", background: col, transition: "width .3s, background .3s", boxShadow: score > i ? `0 0 8px ${col}` : "none" }} /></div>)}
      </div>
      <div className="flex gap-1.5 mt-1.5 flex-wrap">
        {checks.map((c) => <span key={c.t} className={`text-[10px] font-bold rounded-full px-2 py-0.5 border ${c.ok ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10" : "border-zinc-800 text-zinc-600"}`}>{c.ok ? "✓ " : ""}{c.t}</span>)}
      </div>
    </div>
  );
}

function AuSteps({ current = 0 }) {
  const steps = ["חשבון", "פרטים", "כושר", "יעד"];
  return (
    <div className="flex items-center justify-between mb-4" dir="rtl">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div className="flex flex-col items-center gap-1">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black border-2" style={i === current ? { borderColor: "#10b981", color: "#10b981", background: "#10b98118", boxShadow: "0 0 14px #10b98188", animation: "auPing 2.4s ease-out infinite" } : { borderColor: "#27272a", color: "#52525b" }}>{i + 1}</div>
            <span className={`text-[10px] font-bold ${i === current ? "text-emerald-400" : "text-zinc-600"}`}>{s}</span>
          </div>
          {i < steps.length - 1 && <div className="flex-1 h-px mx-1 -mt-4 bg-zinc-800" />}
        </React.Fragment>
      ))}
    </div>
  );
}

function IntroCarousel({ onDone }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);
  function finish() {
    try { localStorage.setItem("sayert_intro_seen", "true"); } catch (e) {}
    onDone();
  }
  const SLIDES = [
    { icon: Crosshair, hex: "#10b981", kicker: "המסלול שלי", title: "שבוע אימונים שנבנה בשבילך", desc: "אימון אחד ביום, מהמאגר בלבד, מותאם ליעד ולגיבוש שלך. אפשר גם לבנות לבד ולקבל ציון חי מתוך 100.",
      preview: (hex) => (
        <svg viewBox="0 0 120 120" className="w-28 h-28">
          <circle cx="60" cy="60" r="48" fill="none" stroke="#27272a" strokeWidth="9" />
          <circle cx="60" cy="60" r="48" fill="none" stroke={hex} strokeWidth="9" strokeLinecap="round" strokeDasharray="301" style={{ "--len": 301, strokeDashoffset: 80, animation: "auDraw 1.4s ease-out", filter: `drop-shadow(0 0 6px ${hex})` }} transform="rotate(-90 60 60)" />
          <text x="60" y="66" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff">73</text>
          <text x="60" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fill={hex}>/100</text>
        </svg>
      ) },
    { icon: Shield, hex: "#f59e0b", kicker: "המאגר", title: "26 יחידות עילית במקום אחד", desc: "תמונת סיכה, תכונות להתאמה, דרכי הגעה, וגם גיבושים, עיתון טיפים ותוכן ערכי.",
      preview: (hex) => (
        <div className="flex gap-1.5">{[0, 1, 2, 3].map((k) => <div key={k} className="w-12 h-16 rounded-xl border flex items-center justify-center" style={{ borderColor: `${hex}${k % 2 ? "55" : "88"}`, background: `linear-gradient(160deg, ${hex}22, #0a0a0a)`, animation: `auFloat ${4 + k}s ease-in-out ${k * 0.3}s infinite` }}><Shield size={18} style={{ color: hex }} /></div>)}</div>
      ) },
    { icon: Heart, hex: "#ec4899", kicker: "עבודה ערכית", title: "8 ערכים שבונים לוחם", desc: "שאיפה למצוינות, רעות, נחישות, אחריות ועוד. סיפור, תרגול והתבוננות אישית עם משוב.",
      preview: (hex) => (
        <div className="flex flex-wrap gap-1.5 justify-center max-w-[210px]">{["מצוינות", "רעות", "נחישות", "משמעת", "אחריות", "אמינות"].map((t, k) => <span key={t} className="text-[11px] font-black rounded-full px-2.5 py-1 border" style={{ borderColor: `${hex}66`, color: hex, background: `${hex}14`, animation: `auRise .5s ease-out ${k * 0.08}s both` }}>{t}</span>)}</div>
      ) },
    { icon: TrendingUp, hex: "#38bdf8", kicker: "מד הכושר", title: "רואים את ההתקדמות במספרים", desc: "8 מדדים עם ציון 0 עד 100, שיא אישי, יעדים ועצה אישית מה-AI.",
      preview: (hex) => (
        <svg viewBox="0 0 160 70" className="w-40 h-[70px]"><polyline points="4,60 30,52 55,54 80,36 105,30 130,16 156,8" fill="none" stroke={hex} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="220" style={{ "--len": 220, animation: "auDraw 1.6s ease-out", filter: `drop-shadow(0 0 5px ${hex})` }} />{[[4, 60], [30, 52], [55, 54], [80, 36], [105, 30], [130, 16], [156, 8]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="3.5" fill="#000" stroke={hex} strokeWidth="2" />)}</svg>
      ) },
  ];
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((x) => (x + 1) % SLIDES.length), 5200);
    return () => clearTimeout(id);
  }, [i, paused]);
  const s = SLIDES[i];
  const isLast = i === SLIDES.length - 1;
  function go(d) { setI((x) => Math.min(SLIDES.length - 1, Math.max(0, x + d))); }
  return (
    <div className="flex-1 flex flex-col p-5 relative overflow-hidden"
      onPointerDown={(e) => { touch.current = e.clientX; setPaused(true); }}
      onPointerUp={(e) => { if (touch.current != null) { const dx = e.clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); } touch.current = null; setPaused(false); }}>
      <AuBackdrop hex={s.hex} hex2="#a855f7" hex3="#38bdf8" />
      <div className="relative z-10 flex items-center gap-1.5 pt-1" dir="ltr">
        {SLIDES.map((_, k) => (
          <button key={k} aria-label={`שקף ${k + 1}`} onClick={() => setI(k)} className="flex-1 h-1.5 rounded-full overflow-hidden bg-zinc-800">
            <div key={`${k}-${i}`} className="h-full rounded-full origin-left" style={{ background: s.hex, width: "100%", transform: k < i ? "scaleX(1)" : k === i ? undefined : "scaleX(0)", animation: k === i && !paused ? "auBar 5.2s linear forwards" : undefined, boxShadow: `0 0 8px ${s.hex}` }} />
          </button>
        ))}
      </div>
      <button onClick={finish} className="relative z-10 self-start mt-3 text-[12px] font-bold text-zinc-500 hover:text-zinc-300">דלג</button>
      <div key={i} className="relative z-10 flex-1 flex flex-col items-center justify-center text-center" style={{ animation: "auRise .5s ease-out" }}>
        <div className="relative mb-6" style={{ width: 150, height: 150 }}>
          <div className="absolute inset-0 rounded-full" style={{ background: `conic-gradient(from 0deg, ${s.hex}, transparent 35%, transparent 65%, ${s.hex})`, opacity: 0.5, animation: "auSpin 8s linear infinite", WebkitMask: "radial-gradient(circle, transparent 66%, #000 67%)", mask: "radial-gradient(circle, transparent 66%, #000 67%)" }} />
          <div className="absolute inset-3 rounded-full border border-dashed" style={{ borderColor: `${s.hex}44`, animation: "auSpinRev 18s linear infinite" }} />
          <div className="absolute inset-6 rounded-full flex items-center justify-center" style={{ background: `radial-gradient(circle, ${s.hex}30, #000 75%)`, boxShadow: `0 0 40px ${s.hex}55, inset 0 0 20px ${s.hex}22` }}>
            <s.icon size={46} style={{ color: s.hex, filter: `drop-shadow(0 0 10px ${s.hex})` }} />
          </div>
        </div>
        <div className="text-[11px] font-black tracking-[0.3em] mb-1.5" style={{ color: s.hex }}>{s.kicker}</div>
        <div className="text-[24px] leading-tight font-black text-zinc-50 mb-2 max-w-[300px]">{s.title}</div>
        <div className="text-[14px] text-zinc-400 leading-relaxed max-w-[310px] mb-6">{s.desc}</div>
        <div className="rounded-2xl border p-4 flex items-center justify-center min-h-[130px] w-full max-w-[300px] relative overflow-hidden" style={{ borderColor: `${s.hex}33`, background: `linear-gradient(160deg, ${s.hex}12, rgba(0,0,0,.5))`, boxShadow: `0 0 30px ${s.hex}18` }}>
          <div className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent)", animation: "auShimmer 4s ease-in-out infinite" }} />
          <div className="relative">{s.preview(s.hex)}</div>
        </div>
      </div>
      <div className="relative z-10 pt-4">
        <GlowButton tone="emerald" className="w-full" icon={ChevronLeft} onClick={isLast ? finish : () => go(1)}>
          {isLast ? "בואו נתחיל" : "הבא"}
        </GlowButton>
      </div>
    </div>
  );
}

function AuthScreen({ onAuthed, showToast }) {
  const [screen, setScreen] = useState("choice"); // 'choice' | 'login' | 'signup'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [taglineIdx, setTaglineIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTaglineIdx((n) => n + 1), 3400);
    return () => clearInterval(id);
  }, []);

  const useRealAuth = Boolean(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY);
  const emailOk = EMAIL_RE.test(email.trim());
  const confirmOk = confirm.length > 0 && confirm === password;
  function fail(msg) { setError(msg); setShakeKey((k) => k + 1); }

  async function submit() {
    setError("");
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) { fail("נא למלא אימייל וסיסמה"); return; }
    if (!EMAIL_RE.test(cleanEmail)) { fail("כתובת האימייל לא תקינה"); return; }
    setLoading(true);
    try {
      if (screen === "signup") {
        if (password.length < 6) throw new Error("הסיסמה חייבת להכיל לפחות 6 תווים");
        if (password !== confirm) throw new Error("הסיסמאות אינן תואמות");
        if (useRealAuth) {
          const authData = await supabaseSignUp(cleanEmail, password, { role: "trainee", account_type: "individual" });
          if (authData.access_token) {
            persistSession(authData);
            const appUser = await fetchOwnProfile(authData.user?.id);
            if (!appUser) throw new Error("נרשמת אך הפרופיל טרם נוצר, נסה/י להתחבר בעוד רגע");
            showToast("נרשמת בהצלחה!", "success");
            onAuthed(appUser);
          } else {
            showToast("נרשמת בהצלחה - כעת ניתן להתחבר", "success");
            setScreen("login"); setPassword(""); setConfirm("");
          }
        } else {
          const users = await storageGetList("app_users");
          if (users.some((u) => u.email.toLowerCase() === cleanEmail.toLowerCase())) throw new Error("כבר קיים משתמש עם אימייל זה");
          const passwordHash = await hashPassword(password);
          const newUser = {
            id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            email: cleanEmail, passwordHash, network: null, accountType: "individual",
            role: "trainee", createdAt: new Date().toISOString(), onboarded: false, profile: null,
          };
          await storageSetList("app_users", [...users, newUser]);
          showToast("נרשמת בהצלחה!", "success");
          onAuthed(newUser);
        }
      } else if (useRealAuth) {
        const authData = await supabaseLogin(cleanEmail, password);
        persistSession(authData);
        const appUser = await fetchOwnProfile(authData.user?.id);
        if (!appUser) throw new Error("משתמש לא נמצא במערכת");
        showToast(`ברוך שובך, ${appUser.email.split("@")[0]}`, "success");
        onAuthed(appUser);
      } else {
        const users = await storageGetList("app_users");
        const user = users.find((u) => u.email.toLowerCase() === cleanEmail.toLowerCase());
        if (!user) throw new Error("משתמש לא נמצא");
        const hash = await hashPassword(password);
        if (hash !== user.passwordHash) throw new Error("סיסמה שגויה");
        showToast(`ברוך שובך, ${user.email.split("@")[0]}`, "success");
        onAuthed(user);
      }
    } catch (e) {
      fail(e.message || "שגיאה, נסה שוב");
    } finally {
      setLoading(false);
    }
  }

  const back = (
    <button onClick={() => { setScreen("choice"); setError(""); }} className="relative flex items-center gap-1.5 text-zinc-500 hover:text-emerald-400 text-sm font-bold mb-3">
      <ChevronRight size={14} /> חזרה
    </button>
  );
  const pwInput = (value, setValue, show, setShow, placeholder, autoComplete) => (
    <>
      <input dir="ltr" type={show ? "text" : "password"} autoComplete={autoComplete} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} placeholder={placeholder} className="w-full bg-transparent rounded-xl pl-11 pr-3 py-3 text-base text-zinc-100 placeholder-zinc-600 outline-none" />
      <button aria-label={show ? "הסתר" : "הצג"} type="button" onClick={() => setShow((x) => !x)} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-emerald-400 transition">
        {show ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </>
  );
  const emailInput = (
    <input dir="ltr" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()} placeholder="name@example.com" className="w-full bg-transparent rounded-xl px-3 py-3 text-base text-zinc-100 placeholder-zinc-600 outline-none" />
  );
  const errBox = error && (
    <div key={shakeKey} className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-xl px-3 py-2.5 flex items-start gap-2" style={{ animation: "auShake .4s" }}>
      <AlertTriangle size={15} className="shrink-0 mt-0.5 text-red-400" /> <span>{error}</span>
    </div>
  );

  if (screen === "choice") {
    return (
      <div key="choice" className="flex-1 flex flex-col items-center p-5 relative overflow-y-auto overflow-x-hidden" style={{ justifyContent: "safe center" }}>
        <AuBackdrop strong />
        <div className="w-full max-w-xs relative z-10" style={{ animation: "auRise .5s ease-out both" }}>
          <div className="mb-5"><AuLogo size={128} /></div>
          <AuBrand idx={taglineIdx} />

          <div className="grid grid-cols-3 gap-2 mt-5" style={{ animation: "auRise .5s ease-out .15s both" }}>
            {[["26", "יחידות עילית", Shield, "#f59e0b"], ["8", "ערכי ליבה", Heart, "#ec4899"], ["35", "אימונים במאגר", Dumbbell, "#10b981"]].map(([n, l, Ico, hx]) => (
              <div key={l} className="rounded-2xl border p-2.5 text-center relative overflow-hidden" style={{ borderColor: `${hx}38`, background: `linear-gradient(170deg, ${hx}14, rgba(0,0,0,.55))` }}>
                <Ico size={14} className="mx-auto mb-1" style={{ color: hx }} />
                <div className="text-xl font-black text-zinc-50 leading-none">{n}</div>
                <div className="text-[10px] text-zinc-500 font-bold mt-1">{l}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2.5" style={{ animation: "auRise .5s ease-out .25s both" }}>
            <button onClick={() => setScreen("signup")} className="relative w-full flex items-center justify-center gap-2 rounded-2xl py-4 font-black text-black overflow-hidden active:scale-[0.97] transition" style={{ background: "linear-gradient(135deg,#10b981,#34d399)", boxShadow: "0 0 28px rgba(16,185,129,.45)" }}>
              <span className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent)", animation: "auShimmer 3.2s ease-in-out infinite" }} />
              <Crosshair size={18} className="relative" /> <span className="relative text-[16px]">התחל את המסלול שלי</span> <ChevronLeft size={17} className="relative" />
            </button>
            <button onClick={() => setScreen("login")} className="w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 font-black text-emerald-300 border-2 border-emerald-500/35 bg-black/50 hover:bg-emerald-500/10 active:scale-[0.97] transition">
              יש לי כבר חשבון - התחברות
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 mt-5 text-[11px] text-zinc-500" style={{ animation: "auRise .5s ease-out .35s both" }}>
            <div className="flex items-center gap-1.5"><Bot size={12} className="text-emerald-500" /> מאמן AI</div>
            <div className="flex items-center gap-1.5"><TrendingUp size={12} className="text-emerald-500" /> מעקב התקדמות</div>
            <div className="flex items-center gap-1.5"><Lock size={12} className="text-emerald-500" /> מאובטח</div>
          </div>
        </div>
      </div>
    );
  }

  const isSignup = screen === "signup";
  return (
    <div key={screen} className="flex-1 flex flex-col items-center p-5 relative overflow-y-auto overflow-x-hidden" style={{ justifyContent: "safe center" }}>
      <AuBackdrop hex={isSignup ? "#a855f7" : "#10b981"} hex2={isSignup ? "#10b981" : "#a855f7"} />
      <div className="w-full max-w-xs relative z-10" style={{ animation: "auRise .45s ease-out both" }}>
        <div className="mb-3"><AuLogo size={isSignup ? 84 : 104} badge={false} /></div>
        <div className="text-center mb-4">
          <div className="text-[22px] font-black text-zinc-50">{isSignup ? "פותחים חשבון" : "ברוך שובך"}</div>
          <div className="text-[12px] text-zinc-500 mt-0.5">{isSignup ? "דקה אחת, ואחר כך המסלול שלך נבנה" : "ממשיכים מאיפה שעצרת"}</div>
        </div>
        <Card className="p-5 relative overflow-hidden" style={{ backdropFilter: "blur(8px)" }}>
          <FxFrame hex={isSignup ? "#a855f7" : "#10b981"} hex2={isSignup ? "#10b981" : "#a855f7"} radius="1rem" />
          <HudCorners hex={isSignup ? "#a855f7" : "#10b981"} corners={2} inset={7} />
          <div className="absolute inset-y-0 w-1/4 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent)", animation: "auShimmer 5.5s ease-in-out 1s infinite" }} />
          {back}
          {isSignup && <AuSteps current={0} />}
          <div className="relative space-y-3.5">
            <AuField label="אימייל" icon={Mail} valid={email ? emailOk : undefined}>{emailInput}</AuField>
            <AuField label="סיסמה" icon={Lock}>{pwInput(password, setPassword, showPassword, setShowPassword, "••••••••", isSignup ? "new-password" : "current-password")}</AuField>
            {isSignup && <AuPasswordMeter password={password} />}
            {isSignup && (
              <AuField label="אימות סיסמה" icon={Lock} valid={confirm ? confirmOk : undefined} hint={confirm && !confirmOk ? "הסיסמאות עדיין לא תואמות" : undefined}>
                {pwInput(confirm, setConfirm, showConfirm, setShowConfirm, "••••••••", "new-password")}
              </AuField>
            )}
            {errBox}
            <button onClick={submit} disabled={loading} className="relative w-full flex items-center justify-center gap-2 rounded-xl py-3.5 font-black text-black overflow-hidden active:scale-[0.97] transition disabled:opacity-50" style={{ background: "linear-gradient(135deg,#10b981,#34d399)", boxShadow: "0 0 22px rgba(16,185,129,.4)" }}>
              <span className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.4),transparent)", animation: "auShimmer 3.4s ease-in-out infinite" }} />
              {loading ? <Loader2 size={17} className="relative animate-spin" /> : isSignup ? <Check size={17} className="relative" /> : <ChevronLeft size={17} className="relative" />}
              <span className="relative">{loading ? "רגע..." : isSignup ? "הרשם והמשך" : "התחבר"}</span>
            </button>
          </div>
        </Card>
        <button onClick={() => { setScreen(isSignup ? "login" : "signup"); setError(""); }} className="w-full text-center mt-4 text-[13px] font-bold text-zinc-400 hover:text-emerald-400 transition">
          {isSignup ? "כבר יש לך חשבון? התחברות" : "חדש/ה כאן? פתיחת חשבון"}
        </button>
        {isSignup && (
          <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-zinc-500">
            <div className="flex items-center gap-1.5"><Target size={12} className="text-emerald-500" /> יעד קרבי אישי</div>
            <div className="flex items-center gap-1.5"><Bot size={12} className="text-emerald-500" /> AI אישי</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================== ONBOARDING FLOW ============================== */

function OnboardingFlow({ user, onDone, showToast }) {
  const draftRaw = (() => {
    try { return JSON.parse(localStorage.getItem("sayert_onboarding_draft") || "null"); } catch (e) { return null; }
  })();
  const [step, setStep] = useState(draftRaw?.step || 0);
  const [fullName, setFullName] = useState(draftRaw?.fullName || "");
  const [phone, setPhone] = useState(draftRaw?.phone || "");
  const [city, setCity] = useState(draftRaw?.city || "");
  const [grade, setGrade] = useState(draftRaw?.grade || "");
  const [age, setAge] = useState(draftRaw?.age || 17);
  const [height, setHeight] = useState(draftRaw?.height || 175);
  const [weight, setWeight] = useState(draftRaw?.weight || 68);
  const [healthy, setHealthy] = useState(draftRaw?.healthy ?? true);
  const [issues, setIssues] = useState(draftRaw?.issues || []);
  const [otherNote, setOtherNote] = useState(draftRaw?.otherNote || "");
  const [level, setLevel] = useState(draftRaw?.level || "");
  const [unit, setUnit] = useState(() => {
    if (!draftRaw?.unitId) return null;
    return INDIVIDUAL_UNITS.find((u) => u.id === draftRaw.unitId) || null;
  });
  const [saving, setSaving] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    const draft = { step, fullName, phone, city, grade, age, height, weight, healthy, issues, otherNote, level, unitId: unit?.id || null };
    try { localStorage.setItem("sayert_onboarding_draft", JSON.stringify(draft)); } catch (e) {}
  }, [step, fullName, phone, city, grade, age, height, weight, healthy, issues, otherNote, level, unit]);
  // Celebrate the exact moment step 0's fields all become valid.
  const step0Complete = fullName.trim().length >= 2 && phone.trim().length >= 9 && city.trim().length >= 2 && age > 0 && height > 0 && weight > 0 && Boolean(grade);
  const prevStep0CompleteRef = useRef(false);
  useEffect(() => {
    if (step0Complete && !prevStep0CompleteRef.current) fxConfetti(["#10b981", "#34d399", "#ffffff"], { count: 24 });
    prevStep0CompleteRef.current = step0Complete;
  }, [step0Complete]);

  function toggleIssue(opt) {
    setIssues((list) => (list.includes(opt) ? list.filter((x) => x !== opt) : [...list, opt]));
  }

  function handleBack() {
    setStep((s) => Math.max(0, s - 1));
  }

  async function finish() {
    setSaving(true);
    try {
      const profile = {
        fullName, phone: phone.trim(), city: city.trim(), grade, age, height, weight, healthy,
        healthIssues: healthy ? [] : issues,
        healthOtherNote: healthy ? "" : otherNote,
        level, targetUnit: unit.id, targetUnitName: unit.name,
      };
      const updatedUser = { ...user, onboarded: true, profile };
      await saveUserProfile(updatedUser);
      setSaving(false);
      setCelebrating(true);
      try { localStorage.removeItem("sayert_onboarding_draft"); } catch (e) {}
      setTimeout(() => onDone(updatedUser), 2200);
      return;
    } catch (e) {
      showToast("שגיאה בשמירה, נסה שוב", "error");
    } finally {
      setSaving(false);
    }
  }

  const stepsMeta = ["פרטים אישיים", "רמת כושר", "יעד קרבי"];

  if (celebrating) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 16 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                width: 6 + (i % 3) * 3,
                height: 6 + (i % 3) * 3,
                left: `${(i * 37) % 100}%`,
                top: "-5%",
                backgroundColor: ["#10b981", "#34d399", "#6ee7b7", "#f59e0b"][i % 4],
                animation: `confettiFall ${2 + (i % 5) * 0.3}s ease-in ${(i % 6) * 0.15}s forwards`,
              }}
            />
          ))}
        </div>
        <style>{`
          @keyframes confettiFall {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(70vh) rotate(360deg); opacity: 0; }
          }
          @keyframes checkPop {
            0% { transform: scale(0); opacity: 0; }
            60% { transform: scale(1.15); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
        <div
          className="relative w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center mb-5"
          style={{ animation: "checkPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards", boxShadow: "0 0 40px 10px rgba(16,185,129,0.5)" }}
        >
          <Check size={48} className="text-black" strokeWidth={3} />
        </div>
        <div className="text-2xl font-black text-zinc-50 mb-1.5">מוכן/ה לצאת לדרך!</div>
        <div className="text-[14px] text-zinc-400 text-center max-w-xs">{fullName ? `ברוך/ה הבא/ה, ${fullName.split(" ")[0]}` : "הפרופיל שלך מוכן"} - מעכשיו הכל במקום אחד</div>
      </div>
    );
  }

  const STEP_ICONS = [User, GaugeIcon, Target];
  const STEP_HEX = ["#10b981", "#f59e0b", "#a855f7"];

  return (
    <div className="fx-root flex-1 flex flex-col p-4 overflow-y-auto relative tech-grid tech-corners" onPointerDown={(e) => fxTouchRing(e, STEP_HEX[step])}>
      <FxStyles />
      <FxAmbience hex={STEP_HEX[step]} hex2="#a855f7" hex3="#38bdf8" icons={[User, Target, Trophy]} particles={9} dots />
      <FxScrollBar hex={STEP_HEX[step]} />
      <style>{`
        @keyframes obDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(6px,-10px); opacity: 0.6; } }
        @keyframes obHalo { 0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.4); } 50% { box-shadow: 0 0 0 6px rgba(16,185,129,0); } }
        @keyframes obSlideIn { from { opacity: 0; transform: translateX(12px); } to { opacity: 1; transform: translateX(0); } }
      `}</style>
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute w-64 h-64 rounded-full blur-3xl opacity-[0.15]" style={{ top: "-10%", left: "-20%", backgroundColor: STEP_HEX[step] }} />
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="absolute rounded-full" style={{ width: 2, height: 2, backgroundColor: STEP_HEX[step], left: `${(i * 31 + 10) % 90}%`, top: `${(i * 23 + 6) % 70}%`, opacity: 0.35, animation: `obDust ${5 + (i % 3)}s ease-in-out ${i * 0.4}s infinite` }} />
        ))}
      </div>
      <div className="relative sticky top-0 z-10 pb-2 -mx-4 px-4" style={{ background: "linear-gradient(180deg, var(--card-base) 75%, transparent)" }}>
        <div className="flex items-center justify-between mb-2 mt-2 px-1">
          {stepsMeta.map((label, i) => {
            const StepIcon = STEP_ICONS[i];
            const isDone = i < step;
            const isCurrent = i === step;
            return (
              <React.Fragment key={i}>
                <button
                  onClick={() => isDone && setStep(i)}
                  disabled={!isDone}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-black border-2 transition-all duration-300 ${
                      isDone
                        ? "bg-emerald-500 border-emerald-500 text-black active:scale-90"
                        : isCurrent
                        ? "bg-black text-emerald-400"
                        : "bg-zinc-900 border-zinc-700 text-zinc-600"
                    }`}
                    style={isCurrent ? { borderColor: STEP_HEX[step], animation: "obHalo 1.8s ease-in-out infinite" } : undefined}
                  >
                    {isDone ? <Check size={16} /> : <StepIcon size={15} />}
                  </div>
                  <span className={`text-[10px] font-semibold whitespace-nowrap ${isCurrent ? "text-emerald-400" : isDone ? "text-zinc-400" : "text-zinc-600"}`}>{label}</span>
                </button>
                {i < stepsMeta.length - 1 && (
                  <div className="relative flex-1 h-0.5 mx-1 -mt-5 rounded-full overflow-hidden bg-zinc-800">
                    <div className="absolute inset-y-0 right-0 rounded-full transition-all duration-500" style={{ width: i < step ? "100%" : "0%", backgroundColor: "#10b981", boxShadow: "0 0 6px #10b981" }} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        <div className="flex items-center justify-center gap-2 text-[13px] text-zinc-600 font-semibold mb-1 mt-3 relative">
          <span>שלב {step + 1} מתוך {stepsMeta.length}</span>
          <span className="text-zinc-700">·</span>
          <span className="flex items-center gap-1"><Clock size={11} /> כ-{(stepsMeta.length - step) * 30} שניות נותרו</span>
        </div>
      </div>

      <div key={step} className="flex-1 relative" style={{ animation: "obSlideIn 0.3s ease-out" }}>
        {step === 0 && (
          <div className="space-y-4">
            <style>{`
              @keyframes obFieldFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
              @keyframes obCheckPop { 0% { transform: scale(0.5); opacity: 0; } 60% { transform: scale(1.2); } 100% { transform: scale(1); opacity: 1; } }
              @keyframes obRingPulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
            `}</style>
            {(() => {
              const fieldsFilled = [fullName.trim().length >= 2, phone.trim().length >= 9, city.trim().length >= 2, age > 0, height > 0, weight > 0, Boolean(grade)].filter(Boolean).length;
              const pct = Math.round((fieldsFilled / 7) * 100);
              return (
                <div className="flex items-center gap-3">
                  <div className="relative w-11 h-11 shrink-0" style={pct === 100 ? { animation: "obCheckPop 0.4s ease-out" } : undefined}>
                    <svg viewBox="0 0 44 44" className="-rotate-90">
                      <circle cx="22" cy="22" r="18" fill="none" stroke="#27272a" strokeWidth="4" />
                      <circle cx="22" cy="22" r="18" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray={`${(pct / 100) * 113} 113`} strokeLinecap="round" style={{ transition: "stroke-dasharray 0.5s ease-out" }} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-emerald-400">{pct}%</div>
                  </div>
                  <span className="relative">
                    <SectionTitle icon={User}>ספר/י לנו קצת עליך</SectionTitle>
                    <span aria-hidden="true" className="absolute -inset-1 rounded-full pointer-events-none" style={{ boxShadow: "0 0 0 0 #10b98150", animation: "fxGlow 2.4s ease-in-out infinite", "--gc": "#10b98180" }} />
                  </span>
                </div>
              );
            })()}

            {(fullName.trim() || age > 0 || height > 0 || weight > 0) && (
              <div {...fxTilt(5)} className="relative rounded-2xl overflow-hidden p-3 flex items-center gap-2 flex-wrap" style={{ ...fxTiltStyle, background: "linear-gradient(120deg, #10b98120, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1px #10b98135 inset", animation: "obFieldFadeUp 0.3s ease-out both" }}>
                <FxSpot radius="1rem" />
                <User size={14} className="relative text-emerald-400 shrink-0" />
                <span className="relative text-[13px] text-zinc-300 font-semibold">
                  {fullName.trim() || "השם שלך"}{age > 0 ? ` · ${age}` : ""}{height > 0 ? ` · ${height} ס״מ` : ""}{weight > 0 ? ` · ${weight} ק״ג` : ""}
                </span>
              </div>
            )}

            <div style={{ animation: "obFieldFadeUp 0.3s ease-out 0.04s both" }}>
              <div className="flex items-center justify-between">
                <label className="text-[13px] text-zinc-500 font-semibold">שם מלא</label>
                <span className="text-[10px] tabular-nums font-bold text-zinc-600">{fullName.length}/40</span>
              </div>
              <div className="relative mt-1">
                <User size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                <input aria-label="שם מלא" maxLength={40} value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pr-9 pl-9 py-2 text-base text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
                {fullName.trim().length >= 2 && <Check size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400" style={{ animation: "obCheckPop 0.3s ease-out" }} />}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2" style={{ animation: "obFieldFadeUp 0.3s ease-out 0.08s both" }}>
              <div>
                <label className="text-[13px] text-zinc-500 font-semibold">טלפון</label>
                <div className="relative mt-1">
                  <Phone size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                  <input dir="ltr" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="050-0000000" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pr-9 pl-9 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
                  {phone.trim().length >= 9 && <Check size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400" style={{ animation: "obCheckPop 0.3s ease-out" }} />}
                </div>
              </div>
              <div>
                <label className="text-[13px] text-zinc-500 font-semibold">עיר מגורים</label>
                <div className="relative mt-1">
                  <MapPin size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
                  <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="לדוגמה: חיפה" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pr-9 pl-9 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
                  {city.trim().length >= 2 && <Check size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400" style={{ animation: "obCheckPop 0.3s ease-out" }} />}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2" style={{ animation: "obFieldFadeUp 0.3s ease-out 0.12s both" }}>
              {[["גיל", age, setAge, 12, 25, "#10b981"], ["גובה (ס״מ)", height, setHeight, 130, 210, "#38bdf8"], ["משקל (ק״ג)", weight, setWeight, 30, 150, "#f59e0b"]].map(([label, val, setter, min, max, hx]) => (
                <div key={label} {...fxTilt(6)} className="relative" style={fxTiltStyle}>
                  <label className="text-[12px] text-zinc-500 font-semibold flex items-center gap-1">
                    {label} {val >= min && val <= max && <Check size={11} className="text-emerald-400" />}
                  </label>
                  <div className="flex items-center gap-1 mt-1">
                    <button type="button" onClick={() => setter(Math.max(min, (val || min) - 1))} className="w-7 h-8 rounded-lg bg-zinc-800 text-zinc-400 font-black shrink-0 flex items-center justify-center active:scale-90 transition">−</button>
                    <input type="number" aria-label={label} min={min} max={max} value={val} onChange={(e) => setter(Number(e.target.value))} className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-1 py-2 text-base text-zinc-100 text-center focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
                    <button type="button" onClick={() => setter(Math.min(max, (val || min) + 1))} className="w-7 h-8 rounded-lg bg-zinc-800 text-zinc-400 font-black shrink-0 flex items-center justify-center active:scale-90 transition">+</button>
                  </div>
                  <div className="h-1 rounded-full bg-zinc-800 overflow-hidden mt-1.5">
                    <div className="h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100))}%`, backgroundColor: hx, boxShadow: `0 0 5px ${hx}` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="relative rounded-xl p-2" style={{ animation: "obFieldFadeUp 0.3s ease-out 0.16s both" }}>
              <HudCorners hex="#10b981" corners={2} inset={2} />
              <label className="text-[13px] text-zinc-500 font-semibold mb-1.5 block">כיתה</label>
              <div className="grid grid-cols-3 gap-1.5">
                {["מתחת לט׳", "כיתה ט׳", "כיתה י׳", "כיתה י״א", "כיתה י״ב", "אחרי בית ספר"].map((g) => (
                  <button key={g} type="button" onClick={() => setGrade(g)} className={`rounded-lg py-2 text-[12px] font-bold border transition ${grade === g ? "bg-emerald-500/15 border-emerald-500 text-emerald-400" : "bg-zinc-900 border-zinc-700 text-zinc-400"}`}>
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ animation: "obFieldFadeUp 0.3s ease-out 0.2s both" }}>
              <label className="text-[13px] text-zinc-500 font-semibold mb-1.5 flex items-center gap-1.5"><Heart size={13} className="text-red-400" style={{ animation: "fxFloat 2.4s ease-in-out infinite" }} /> האם את/ה נוטה להיות בריא/ה?</label>
              <div className="flex gap-2">
                <button onClick={() => setHealthy(true)} className={`flex-1 rounded-xl py-2.5 text-base font-bold border transition ${healthy ? "bg-emerald-500/15 border-emerald-500 text-emerald-400" : "bg-zinc-900 border-zinc-800 text-zinc-500"}`}>כן</button>
                <button onClick={() => setHealthy(false)} className={`flex-1 rounded-xl py-2.5 text-base font-bold border transition ${!healthy ? "bg-red-500/15 border-red-500 text-red-400" : "bg-zinc-900 border-zinc-800 text-zinc-500"}`}>לא</button>
              </div>
            </div>

            {!healthy && (
              <div>
                <label className="text-[13px] text-zinc-500 font-semibold mb-1.5 block">מה הבעיה? (ניתן לבחור כמה)</label>
                <div className="flex flex-wrap gap-1.5">
                  {HEALTH_OPTIONS.map((opt) => (
                    <button key={opt} onClick={() => toggleIssue(opt)} className={`rounded-full px-3 py-1.5 text-sm font-bold border ${issues.includes(opt) ? "bg-red-500/15 border-red-500 text-red-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                      {opt}
                    </button>
                  ))}
                </div>
                {issues.includes("אחר") && (
                  <textarea value={otherNote} onChange={(e) => setOtherNote(e.target.value)} placeholder="פרט/י..." rows={2} className="w-full mt-2 bg-zinc-950 border border-red-500/30 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500/40 resize-none" />
                )}
              </div>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-2 fx-stagger">
            <style>{`
              @keyframes obShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
              @keyframes obFieldFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
              @keyframes obCheckPop { 0% { transform: scale(0.5); opacity: 0; } 60% { transform: scale(1.2); } 100% { transform: scale(1); opacity: 1; } }
              @keyframes obIconBounce { 0% { transform: scale(1); } 40% { transform: scale(1.25); } 100% { transform: scale(1.08); } }
            `}</style>
            <span className="relative inline-block">
              <SectionTitle icon={GaugeIcon} tone="amber">מה רמת הכושר הנוכחית שלך?</SectionTitle>
              <span aria-hidden="true" className="absolute -inset-1 rounded-full pointer-events-none" style={{ "--gc": "#f59e0b80", animation: "fxGlow 2.4s ease-in-out infinite" }} />
            </span>
            <div className="flex items-center gap-1.5 px-0.5 pb-1" aria-hidden="true">
              {TIERS.map((_, ti) => (
                <React.Fragment key={ti}>
                  <div className="flex-1 h-1 rounded-full overflow-hidden bg-zinc-800">
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: TIERS.indexOf(level) >= ti ? "100%" : "0%", backgroundColor: "#f59e0b", boxShadow: "0 0 6px #f59e0b" }} />
                  </div>
                </React.Fragment>
              ))}
            </div>
            {TIERS.map((t, ti) => {
              const TierIcon = [Footprints, Activity, Flame, Trophy][ti] || Activity;
              const selected = level === t;
              return (
                <button key={t} onClick={() => { setLevel(t); fxConfetti(["#f59e0b", "#fbbf24", "#ffffff"], { count: 20 }); }} {...fxTilt(6)} className={`relative w-full text-right rounded-xl px-4 py-3.5 text-base font-bold border transition flex items-center gap-3 overflow-hidden ${selected ? "bg-amber-500/15 border-amber-500 text-amber-400" : "bg-zinc-900 border-zinc-800 text-zinc-300"}`} style={{ ...fxTiltStyle, animation: `obFieldFadeUp 0.3s ease-out ${ti * 0.06}s both` }}>
                  {selected && <FxFrame hex="#f59e0b" hex2="#fbbf24" radius="0.75rem" />}
                  {selected && <HudCorners hex="#f59e0b" corners={2} inset={6} />}
                  <FxSpot radius="0.75rem" />
                  {selected && (
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg, transparent, rgba(245,158,11,0.15), transparent)", animation: "obShimmer 3s ease-in-out infinite" }} />
                    </div>
                  )}
                  <div className="relative w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: selected ? "#f59e0b25" : "#27272a", animation: selected ? "obIconBounce 0.4s ease-out" : undefined }}>
                    <TierIcon size={16} className={selected ? "text-amber-400" : "text-zinc-500"} />
                  </div>
                  <div className="relative flex-1 min-w-0">
                    <div>{t}</div>
                    <div className={`text-[10.5px] font-normal mt-0.5 ${selected ? "text-amber-400/70" : "text-zinc-600"}`}>{["בונים בסיס - התחלה נכונה ובטוחה", "עומס סדיר, מוכנים להעלות רמה", "שבועות אחרונים לפני יום המבחן", "ספרינט אחרון - חידוד ושמירה על כושר"][ti]}</div>
                  </div>
                  {selected && <Check size={18} className="relative text-amber-400 shrink-0" style={{ animation: "obCheckPop 0.3s ease-out" }} />}
                </button>
              );
            })}
          </div>
        )}

        {step === 2 && (
          <div>
            <style>{`@keyframes unitCardFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
            <span className="relative inline-block">
              <SectionTitle icon={Target}>לאיזו יחידה את/ה שואף/ת?</SectionTitle>
              <span aria-hidden="true" className="absolute -inset-1 rounded-full pointer-events-none" style={{ "--gc": "#a855f780", animation: "fxGlow 2.4s ease-in-out infinite" }} />
            </span>
            <div className="text-[13px] text-zinc-600 mb-3">שימו לב - לאחר האישור לא ניתן יהיה לשנות את היעד</div>

            {unit && (
              <div {...fxTilt(5)} className="relative rounded-2xl overflow-hidden p-3.5 mb-3 flex items-center gap-3" style={{ ...fxTiltStyle, background: `linear-gradient(120deg, ${unit.hex}25, transparent 75%), var(--card-base-alt)`, boxShadow: `0 0 0 1.5px ${unit.hex}50 inset` }}>
                <FxFrame hex={unit.hex} hex2="#a855f7" radius="1rem" />
                <FxSpot radius="1rem" />
                <div className="relative w-10 h-10 rounded-full bg-black border-2 flex items-center justify-center shrink-0" style={{ borderColor: unit.hex, animation: "obIconBounce 0.4s ease-out" }}>
                  <Shield size={18} style={{ color: unit.hex }} />
                </div>
                <div className="relative flex-1 min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wide" style={{ color: unit.hex }}>נבחר</div>
                  <div className={`text-[15px] font-black ${unit.text}`}>{unit.name}</div>
                </div>
                <Check size={18} className="relative" style={{ color: unit.hex }} />
              </div>
            )}

            <div className="flex items-center gap-1.5 text-[12px] text-emerald-500/80 font-semibold mb-3">
              <Crosshair size={12} /> 8 יעדים ממוקדים
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {INDIVIDUAL_UNITS.map((u, i) => {
                const selected = unit?.id === u.id;
                return (
                  <button
                    key={u.id}
                    onClick={() => { setUnit(u); fxConfetti([u.hex, "#ffffff", "#a855f7"], { count: 22 }); }}
                    {...fxTilt(7)}
                    style={{ ...(selected ? glowVars(u.hex) : {}), ...fxTiltStyle, animation: `unitCardFadeUp 0.35s ease-out ${i * 0.05}s both` }}
                    className={`relative rounded-2xl px-3 py-4 text-center transition active:scale-95 overflow-hidden ${selected ? `glow-btn border-2 ${u.border}` : `bg-zinc-950 border-2 ${u.border}`}`}
                  >
                    {u.image && (
                      <>
                        <img src={u.image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" style={{ filter: "grayscale(0.15)" }} />
                        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0.75) 65%), radial-gradient(ellipse at center, ${u.hex}25, transparent 70%)` }} />
                      </>
                    )}
                    {selected && <HudCorners hex={u.hex} corners={2} inset={5} />}
                    <FxSpot radius="1rem" />
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-black/50 text-[9px] font-black flex items-center justify-center z-10" style={{ color: u.hex }}>{i + 1}</span>
                    <div className={`relative text-base font-black ${u.image ? "text-white" : u.text}`} style={{ ...(selected ? { animation: "obIconBounce 0.35s ease-out" } : {}), textShadow: u.image ? "0 1px 4px rgba(0,0,0,0.8)" : undefined }}>{u.name}</div>
                    <div className="relative text-[12px] mt-0.5" style={{ color: u.image ? "#e4e4e7" : undefined }}>{u.tagline}</div>
                    {selected && u.req && (
                      <div className="relative text-[10px] mt-1.5 pt-1.5 border-t leading-relaxed" style={{ color: u.image ? "#d4d4d8" : "#71717a", borderColor: u.image ? "rgba(255,255,255,0.2)" : undefined }}>{u.req}</div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>

      <div className="flex gap-2 pt-4 pb-2">
        {step > 0 && (
          <GlowButton tone="ghost" className="flex-1" onClick={handleBack}>חזור</GlowButton>
        )}
        {step === 0 && (
          <GlowButton tone="emerald" className="flex-1" disabled={!fullName.trim()} onClick={() => setStep(1)}>המשך ל{stepsMeta[1]}</GlowButton>
        )}
        {step === 1 && (
          <GlowButton tone="emerald" className="flex-1" disabled={!level} onClick={() => setStep(2)}>המשך ל{stepsMeta[2]}</GlowButton>
        )}
        {step === 2 && unit && (
          <GlowButton tone="emerald" icon={saving ? Loader2 : Check} className="flex-1" disabled={saving} onClick={finish}>
            {saving ? "שומר..." : "סיום ההרשמה"}
          </GlowButton>
        )}
      </div>
    </div>
  );
}

/* ============================== HEADER ============================== */

function AppHeader({ user }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const hour = now.getHours();
  const greeting = hour >= 5 && hour < 12 ? "בוקר טוב" : hour >= 12 && hour < 17 ? "צהריים טובים" : hour >= 17 && hour < 21 ? "ערב טוב" : "לילה טוב";
  const displayName = user.profile?.fullName || user.email.split("@")[0];

  return (
    <div className="px-4 py-2.5 border-b border-zinc-800/80 bg-black/60 backdrop-blur">
      <div className="text-[11px] text-zinc-600 leading-none mb-1">
        {now.toLocaleDateString("he-IL", { day: "numeric", month: "long" })} · {now.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" })}
      </div>
      <div className="text-base font-black text-zinc-50 leading-none truncate max-w-[220px]">{greeting}, {displayName}</div>
    </div>
  );
}

/* ============================== BOTTOM NAV ============================== */

function BottomNav({ tabs, active, setActive, onSameTabClick }) {
  const MILITARY_BROWN = "#8a7355";
  const PATH_HEX = "#a855f7";
  return (
    <div className="border-t border-zinc-800/80 bg-black/80 backdrop-blur-xl flex items-end">
      {tabs.map((t) => {
        const isActive = active === t.id;
        const isChat = t.id === "chat";
        const isPath = t.id === "path";
        if (isChat) {
          return (
            <button key={t.id} onClick={() => { if (isActive) onSameTabClick?.(t.id); else setActive(t.id); }} className="relative flex-1 flex flex-col items-center gap-0.5 pb-1.5 transition-transform duration-300 ease-out active:scale-90">
              <div
                className="w-14 h-14 -mt-5 rounded-full flex items-center justify-center border-4 border-black transition-transform duration-300"
                style={{ background: `linear-gradient(150deg, ${MILITARY_BROWN}, #5c4d33)`, boxShadow: isActive ? `0 4px 18px ${MILITARY_BROWN}80` : "0 4px 14px rgba(0,0,0,0.4)" }}
              >
                <t.icon size={24} className="text-white" />
              </div>
              <span className="text-[10px] font-bold mt-0.5" style={{ color: isActive ? MILITARY_BROWN : "#71717a" }}>{t.label}</span>
            </button>
          );
        }
        if (isPath) {
          return (
            <button key={t.id} onClick={() => { if (isActive) onSameTabClick?.(t.id); else setActive(t.id); }} className="relative flex-1 flex flex-col items-center gap-0.5 pb-1.5 transition-transform duration-300 ease-out active:scale-90">
              <div
                className="w-14 h-14 -mt-5 rounded-full flex items-center justify-center border-4 border-black transition-transform duration-300"
                style={{ background: `linear-gradient(150deg, ${PATH_HEX}, #6b21a8)`, boxShadow: isActive ? `0 4px 18px ${PATH_HEX}90` : "0 4px 14px rgba(168,85,247,0.35)", animation: isActive ? "glowPulse 2.2s ease-in-out infinite" : undefined }}
              >
                <t.icon size={24} className="text-white" />
              </div>
              <span className="text-[10px] font-bold mt-0.5" style={{ color: isActive ? PATH_HEX : "#a78bfa" }}>{t.label}</span>
            </button>
          );
        }
        return (
          <button key={t.id} onClick={() => { if (isActive) onSameTabClick?.(t.id); else setActive(t.id); }} className="relative flex-1 flex flex-col items-center gap-0.5 py-1.5 transition-transform duration-300 ease-out active:scale-90">
            {isActive && <span className="absolute top-0 w-1 h-1 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(16,185,129,0.6)]" />}
            <t.icon size={15} className={`transition-all duration-300 ease-out ${isActive ? "text-emerald-400 scale-110" : "text-zinc-600"}`} />
            <span className={`text-[10px] font-bold transition-colors duration-300 ${isActive ? "text-emerald-400" : "text-zinc-600"}`}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ============================== HOME TAB ============================== */

function FitnessLineGraph({ points, unit, onPointClick }) {
  if (points.length === 0) return null;
  const W = 320, H = 170, PAD_X = 46, PAD_Y = 24, PAD_R = 14;
  const values = points.map((p) => p.value);
  let min = Math.min(...values), max = Math.max(...values);
  if (min === max) { min -= unit === "time" ? 5 : 1; max += unit === "time" ? 5 : 1; }
  const range = max - min;

  // For time-based tests, lower is better - invert the Y mapping so "up" always
  // visually means "improving," regardless of whether the metric is time or reps.
  const yFor = (v) => {
    const norm = (v - min) / range; // 0..1
    const visual = unit === "time" ? norm : 1 - norm;
    return PAD_Y + visual * (H - PAD_Y * 2);
  };
  const xFor = (i) => points.length === 1 ? (PAD_X + W - PAD_R) / 2 : PAD_X + (i / (points.length - 1)) * (W - PAD_R - PAD_X);

  const coords = points.map((p, i) => [xFor(i), yFor(p.value)]);
  const linePath = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1][0]} ${H - PAD_Y} L ${coords[0][0]} ${H - PAD_Y} Z`;

  // Axis labels: top value, middle value, bottom value - actual numbers (time or reps), not abstract.
  const axisSteps = [0, 0.5, 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxHeight: 190 }}>
      <defs>
        <linearGradient id="fitGraphFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
        <filter id="fitGraphGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {axisSteps.map((f) => {
        const y = PAD_Y + f * (H - PAD_Y * 2);
        // Visual top (f=0) = better; for time that's min, for reps that's max.
        const val = unit === "time" ? min + f * range : max - f * range;
        return (
          <g key={f}>
            <line x1={PAD_X} x2={W - PAD_R} y1={y} y2={y} stroke="#27272a" strokeWidth="1" strokeDasharray="3 4" />
            <text x={PAD_X - 8} y={y} textAnchor="end" dominantBaseline="middle" fontSize="10" fill="#71717a">{formatTestValue(unit, val)}</text>
          </g>
        );
      })}
      <path d={areaPath} fill="url(#fitGraphFill)" />
      <path d={linePath} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" filter="url(#fitGraphGlow)" />
      {coords.map(([x, y], i) => {
        const isLast = i === coords.length - 1;
        return (
          <g key={i} onClick={() => onPointClick?.(points[i])} style={{ cursor: onPointClick ? "pointer" : "default" }}>
            <circle cx={x} cy={y} r="14" fill="transparent" />
            <circle cx={x} cy={y} r={isLast ? 5 : 3.5} fill={isLast ? "#10b981" : "var(--card-base)"} stroke="#10b981" strokeWidth="2" />
            {isLast && <circle cx={x} cy={y} r="9" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.5" />}
          </g>
        );
      })}
    </svg>
  );
}

function AnimatedNumber({ value, className }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    const from = display;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span className={className}>{display}</span>;
}


function WarMiniTable({ rows }) {
  return (
    <div className="rounded-xl overflow-hidden border border-zinc-800 mb-2">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-red-500/10 border-b border-red-500/20">
            <th className="text-right font-bold text-red-400 py-1.5 px-2.5 text-[11px]">תרגיל</th>
            <th className="text-center font-bold text-red-400 py-1.5 px-1 text-[11px]">סטים</th>
            <th className="text-center font-bold text-red-400 py-1.5 px-1 text-[11px]">חזרות</th>
            <th className="text-center font-bold text-red-400 py-1.5 px-1 text-[11px]">מנוחה</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-zinc-950" : "bg-black"}>
              <td className="text-right py-2 px-2.5 font-bold text-zinc-200 text-[13px]">{r[0]}</td>
              <td className="text-center py-2 px-1 text-zinc-300 text-[13px] tabular-nums">{r[1]}</td>
              <td className="text-center py-2 px-1 text-zinc-300 text-[13px] tabular-nums">{r[2]}</td>
              <td className="text-center py-2 px-1 text-amber-400/90 text-[12px] tabular-nums">{r[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function WarWorkoutBlock({ workout }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="text-base font-black text-red-400 mb-2 flex items-center gap-1.5">
        <Flame size={15} /> {workout.name}
      </div>
      {workout.highlights?.length > 0 && (
        <div className="bg-amber-500/[0.07] border border-amber-500/25 rounded-lg p-2.5 mb-2.5 space-y-1">
          {workout.highlights.map((h, i) => (
            <div key={i} className="text-[12px] text-amber-300 leading-relaxed">{h}</div>
          ))}
        </div>
      )}
      {workout.blocks.map((b, bi) => (
        <div key={bi} className="mb-2.5 last:mb-0">
          {b.label && <div className="text-[13px] font-bold text-zinc-400 mb-1">{b.label}</div>}
          {b.rows && <WarMiniTable rows={b.rows} />}
          {b.note && <div className="text-[13px] text-zinc-400 bg-zinc-950 border border-zinc-800 rounded-lg p-2.5">{b.note}</div>}
        </div>
      ))}
    </div>
  );
}


function ReflectionHistoryRow({ r, isOpen, onToggle }) {
  return (
    <div className="relative rounded-2xl overflow-hidden border tech-corners" style={{ borderColor: isOpen ? "#0ea5e970" : "#0ea5e930", background: isOpen ? "linear-gradient(160deg, #0ea5e920, transparent 60%), #050709" : "linear-gradient(160deg, #0ea5e910, transparent 65%), #050709" }}>
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />
      {isOpen && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-x-0 h-8" style={{ background: "linear-gradient(180deg, transparent, rgba(14,165,233,0.12), transparent)", animation: "shimmerSlide 3s linear infinite", transform: "rotate(90deg) translateY(-50%)" }} />
        </div>
      )}
      <button onClick={onToggle} className="relative w-full flex items-center gap-3 px-4 py-3.5">
        <div className={`relative w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${r.group ? "bg-sky-500/10 border-sky-500/40" : "bg-black border-zinc-700"}`}>
          {r.group ? <Users size={16} className="text-sky-400" /> : <User size={16} className="text-zinc-400" />}
          <span className="absolute -top-1 -left-1 w-2.5 h-2.5 rounded-full bg-sky-400" style={{ boxShadow: "0 0 6px #38bdf8" }} />
        </div>
        <div className="flex-1 min-w-0 text-right">
          <div className="text-[14px] font-bold text-zinc-100 truncate">{r.title}</div>
          <div className="text-[11px] text-sky-500/70 font-mono tracking-wide flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-sky-500/60" /> {r.date}
          </div>
        </div>
        <ChevronDown size={16} className={`shrink-0 transition ${isOpen ? "rotate-180 text-sky-400" : "text-sky-600/60"}`} />
      </button>
      {isOpen && (
        <div className="px-4 pb-4 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-emerald-500/[0.08] border border-emerald-500/25 rounded-xl p-3">
              <div className="text-[11px] text-emerald-400 font-bold mb-1.5 flex items-center gap-1"><Check size={12} /> שימור</div>
              <div className="text-[12px] text-zinc-300 space-y-1 leading-relaxed">
                <div>{r.keep1}</div>
                <div>{r.keep2}</div>
              </div>
            </div>
            <div className="bg-amber-500/[0.08] border border-amber-500/25 rounded-xl p-3">
              <div className="text-[11px] text-amber-400 font-bold mb-1.5 flex items-center gap-1"><TrendingUp size={12} /> שיפור</div>
              <div className="text-[12px] text-zinc-300 space-y-1 leading-relaxed">
                <div>{r.improve1}</div>
                <div>{r.improve2}</div>
              </div>
            </div>
          </div>
          <div>
            <div className="text-[12px] text-sky-400 font-semibold mb-1.5 flex items-center gap-1"><Bot size={12} /> מה ה-AI המליץ</div>
            <div className="bg-sky-500/[0.06] border border-sky-500/20 rounded-xl p-3 text-[13px] text-zinc-300 leading-relaxed [&>*:last-child]:mb-0">
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p className="mb-1.5">{children}</p>,
                  strong: ({ children }) => <strong className="font-black text-white">{children}</strong>,
                  ul: ({ children }) => <ul className="list-disc pr-3 space-y-0.5 mb-1.5">{children}</ul>,
                  li: ({ children }) => <li>{children}</li>,
                }}
              >
                {r.aiTips}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const WORKOUT_LEVEL_STYLES = {
  "בסיס": { hex: "#10b981", emoji: "🟢" },
  "בסיס+": { hex: "#22c55e", emoji: "🟢" },
  "בינוני": { hex: "#eab308", emoji: "🟡" },
  "בינוני+": { hex: "#f59e0b", emoji: "🟡" },
  "מתקדם": { hex: "#f97316", emoji: "🟠" },
  "מתקדם+": { hex: "#ea580c", emoji: "🟠" },
  "קשה": { hex: "#ef4444", emoji: "🔴" },
  "קשה מאוד": { hex: "#dc2626", emoji: "🔴" },
  "קשה מאוד+": { hex: "#b91c1c", emoji: "🔴" },
};
// Which training split an aimuni-chadar-kosher (gym) workout belongs to - lets the bank
// list be filtered by workout type, and lets each workout show which split it's part of.
const SPLIT_TYPE_STYLES = {
  "Push/Pull/Legs": { hex: "#f97316", icon: Dumbbell, short: "PPL" },
  "עליון/תחתון": { hex: "#38bdf8", icon: Target, short: "U/L" },
  "ארנולד ספליט": { hex: "#a855f7", icon: Trophy, short: "ארנולד" },
  "התמחות": { hex: "#ef4444", icon: Flame, short: "התמחות" },
  "פול בודי": { hex: "#10b981", icon: Zap, short: "פול בודי" },
};

function parseReflectionReply(text) {
  if (!text) return { score: null, question: null, body: text };
  const scoreMatch = text.match(/ציון:\s*(\d+)\s*\/\s*10/);
  const score = scoreMatch ? parseInt(scoreMatch[1], 10) : null;
  let body = scoreMatch ? text.replace(scoreMatch[0], "").trim() : text;
  const sentences = body.split(/\n+/).map((s) => s.trim()).filter(Boolean);
  const lastLine = sentences[sentences.length - 1];
  const question = lastLine && lastLine.includes("?") ? lastLine : null;
  if (question) body = sentences.slice(0, -1).join("\n");
  return { score, question, body };
}

function parseRestSeconds(text) {
  if (!text || text === "—") return null;
  const minMatch = text.match(/(\d+)\s*דק/);
  const secMatch = text.match(/(\d+)\s*שנ/);
  let total = 0;
  if (minMatch) total += parseInt(minMatch[1], 10) * 60;
  if (secMatch) total += parseInt(secMatch[1], 10);
  return total > 0 ? total : null;
}

function RestTimerButton({ label, text, hex }) {
  const totalSeconds = parseRestSeconds(text);
  const [remaining, setRemaining] = useState(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (remaining === null) return;
    if (remaining <= 0) { setDone(true); return; }
    const id = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(id);
  }, [remaining]);
  if (!totalSeconds) {
    return (
      <div className="rounded-lg bg-black/30 px-2.5 py-1.5">
        <div className="text-[9px] text-zinc-500 font-bold mb-0.5">{label}</div>
        <div className="text-[12px] font-bold text-amber-400 tabular-nums">{text && text !== "—" ? text : "-"}</div>
      </div>
    );
  }
  const running = remaining !== null && remaining > 0;
  const pct = running ? ((totalSeconds - remaining) / totalSeconds) * 100 : done ? 100 : 0;
  return (
    <button
      onClick={(e) => { e.stopPropagation(); if (running) { setRemaining(null); } else { setDone(false); setRemaining(totalSeconds); } }}
      className="relative rounded-lg overflow-hidden px-2.5 py-1.5 text-right w-full"
      style={{ backgroundColor: done ? `${hex}25` : "rgba(0,0,0,0.3)", boxShadow: done ? `0 0 0 1.5px ${hex}70 inset` : undefined, animation: done ? "restTimerDone 0.6s ease-in-out 2" : undefined }}
    >
      {running && <div className="absolute inset-y-0 right-0 opacity-25" style={{ width: `${pct}%`, backgroundColor: hex, transition: "width 1s linear" }} />}
      {done && <span aria-hidden="true" className="absolute inset-0 rounded-lg pointer-events-none" style={{ boxShadow: `0 0 0 0 ${hex}`, animation: "fxPing 0.8s ease-out" }} />}
      <div className="relative text-[9px] text-zinc-500 font-bold mb-0.5 flex items-center gap-1">
        {label}
        {!running && !done && <Clock size={9} className="opacity-60" />}
      </div>
      <div className="relative text-[12px] font-bold tabular-nums" style={{ color: done ? hex : running ? "#fff" : "#fbbf24" }}>
        {running ? `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}` : done ? "בוצע ✓" : text}
      </div>
    </button>
  );
}

// Best-effort icon per exercise name, purely cosmetic (falls back to Dumbbell).
function exerciseIcon(name) {
  const n = name || "";
  if (/מתח|pull|chin/i.test(n)) return Anchor;
  if (/סקוואט|squat|לאנג|מכרע|lunge/i.test(n)) return Footprints;
  if (/שכיבות|push|מקביל|dip/i.test(n)) return Dumbbell;
  if (/פלאנק|הולו|hollow|plank|ליבה|core|סופרמן/i.test(n)) return Target;
  if (/עקב|calf/i.test(n)) return TrendingUp;
  if (/עמיד.*ידיים|handstand/i.test(n)) return Zap;
  if (/קפיצ|jump|explosive|מתפרץ/i.test(n)) return Flame;
  return Dumbbell;
}
/* ============================== WORKOUT VISUAL KIT ("wk") ============================== */
const WK_CSS = `
@keyframes wkMesh { 0%,100% { background-position: 0% 0%, 100% 100%, 50% 50%; } 50% { background-position: 30% 40%, 70% 60%, 50% 50%; } }
@keyframes wkShine { 0% { transform: translateX(130%) skewX(-18deg); } 100% { transform: translateX(-330%) skewX(-18deg); } }
@keyframes wkFloat { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-5px) rotate(3deg); } }
@keyframes wkZone { 0%,100% { opacity: .75; } 50% { opacity: 1; filter: drop-shadow(0 0 5px var(--zc)); } }
@keyframes wkRise { from { opacity: 0; transform: translateY(14px) scale(.96); } to { opacity: 1; transform: none; } }
@keyframes wkFill { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@keyframes wkSwap { from { opacity: 0; transform: scale(.96); filter: blur(3px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes wkDice { 0% { transform: rotate(0); } 100% { transform: rotate(360deg); } }
@keyframes wkRing { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.5); opacity: 0; } }
`;
const WK_MUSCLES = {
  chest: { label: "חזה", hex: "#ef4444", kw: ["חזה", "שכיבות", "פרפר", "דיפס", "לחיצה שטוחה", "פוש"] },
  back: { label: "גב", hex: "#38bdf8", kw: ["גב", "משיכ", "חתירה", "מתח", "פולי", "דדליפט", "ראש עליון", "לט"] },
  shoulders: { label: "כתפיים", hex: "#f59e0b", kw: ["כתפ", "הרמות צד", "הרמה צדית", "פייס פול"] },
  arms: { label: "ידיים", hex: "#a855f7", kw: ["יד קדמית", "ביספס", "טרייספס", "כפיפ", "פשיטת מרפק", "פטיש", "מקבילים"] },
  core: { label: "ליבה", hex: "#10b981", kw: ["בטן", "ליבה", "פלאנק", "קרנץ", "הרמת רגליים", "core", "פלנק", "בולבול"] },
  legs: { label: "רגליים", hex: "#f97316", kw: ["סקוואט", "מכרעים", "לאנג", "רגל", "ברכיים", "תאומים", "ישבן", "היפ", "קפיצות", "דדליפט רומני", "פלג גוף תחתון"] },
};
function wkHash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return Math.abs(h); }
function wkParse(it) {
  const lines = (it.body || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const level = (lines.find((l) => l.startsWith("LEVEL|")) || "").slice(6) || null;
  const split = (lines.find((l) => l.startsWith("SPLIT|")) || "").slice(6) || null;
  const rows = lines.filter((l) => !/^(META|LEVEL|SPLIT)\|/.test(l)).map((l) => l.split("|"));
  const text = `${it.title} ${rows.map((r) => r[0]).join(" ")}`.toLowerCase();
  const score = {};
  Object.entries(WK_MUSCLES).forEach(([k, m]) => { score[k] = m.kw.reduce((a, w) => a + (text.includes(w.toLowerCase()) ? 1 : 0), 0); });
  let muscles = Object.keys(score).filter((k) => score[k] > 0).sort((a, b) => score[b] - score[a]);
  if (/פול בודי|full body|גוף מלא/i.test(it.title)) muscles = Object.keys(WK_MUSCLES);
  const sets = rows.reduce((a, r) => a + (parseInt(r[2], 10) || 0), 0);
  const est = rows.length ? Math.max(5, Math.round(rows.reduce((sum, r) => { const s = parseInt(r[2], 10) || 1; const rest = parseInt(r[3], 10) || 60; return sum + s * (30 + (/דקה|דקות/.test(r[3] || "") ? rest * 60 : rest)) + 60; }, 0) / 60)) : null;
  return { level, split, exCount: rows.length, sets, est, muscles, main: muscles[0] || null };
}
const WK_ICON = { chest: Dumbbell, back: Activity, shoulders: Shield, arms: Zap, core: Target, legs: Footprints };


// Illustrated athlete avatar: a pictogram pose per muscle group, drawn on a glowing medallion.
const WK_POSES = {
  chest: { head: [24, 50], lines: [[[30, 57], [70, 64], [90, 72]], [[32, 58], [32, 78]]], floor: 82 },
  back: { head: [50, 27], lines: [[[36, 14], [44, 36], [50, 40]], [[64, 14], [56, 36], [50, 40]], [[50, 40], [50, 64], [43, 88]], [[50, 64], [58, 88]]], bar: [14, 22, 78] },
  legs: { head: [48, 22], lines: [[[48, 34], [43, 58]], [[43, 58], [68, 64], [60, 88]], [[40, 40], [58, 36]]], bar: [32, 16, 84], plates: true },
  shoulders: { head: [50, 42], lines: [[[42, 52], [34, 32], [34, 16]], [[58, 52], [66, 32], [66, 16]], [[50, 52], [50, 74], [43, 92]], [[50, 74], [58, 92]]], bar: [14, 18, 82], plates: true },
  arms: { head: [44, 20], lines: [[[44, 34], [44, 66]], [[44, 66], [39, 90]], [[44, 66], [52, 90]], [[44, 38], [58, 52], [64, 36]]], dumb: [64, 32] },
  core: { head: [22, 52], lines: [[[28, 58], [58, 62], [88, 68]], [[28, 58], [28, 74], [44, 74]]], floor: 80 },
  full: { head: [54, 22], lines: [[[50, 34], [46, 60]], [[50, 38], [64, 48], [70, 36]], [[50, 38], [36, 46], [32, 58]], [[46, 60], [62, 70], [58, 90]], [[46, 60], [34, 76], [24, 70]]] },
};
function WkFigure({ pose = "full", color = "#fff", size = 56 }) {
  const P = WK_POSES[pose] || WK_POSES.full;
  const path = (pts) => pts.map((q, i) => `${i ? "L" : "M"}${q[0]} ${q[1]}`).join(" ");
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" style={{ overflow: "visible", filter: `drop-shadow(0 2px 6px ${color})` }}>
      <circle cx="50" cy="50" r="46" fill="rgba(0,0,0,.28)" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeDasharray="3 5" />
      {P.floor && <line x1="10" y1={P.floor} x2="92" y2={P.floor} stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />}
      {P.bar && <><line x1={P.bar[1]} y1={P.bar[0]} x2={P.bar[2]} y2={P.bar[0]} stroke="#fff" strokeWidth="4" strokeLinecap="round" />{P.plates && [P.bar[1] + 2, P.bar[2] - 2].map((x) => <rect key={x} x={x - 4} y={P.bar[0] - 10} width="8" height="20" rx="2" fill="#fff" />)}</>}
      {P.dumb && <rect x={P.dumb[0] - 8} y={P.dumb[1] - 4} width="16" height="8" rx="3" fill="#fff" />}
      {P.lines.map((l, i) => <path key={i} d={path(l)} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />)}
      <circle cx={P.head[0]} cy={P.head[1]} r="8" fill="#fff" />
    </svg>
  );
}
// Generated cover art: unique per workout (seeded by title), tinted by level / category colour.
function WkArt({ it, hex, size = 56, rounded = "1rem", info, big = false, children }) {
  const meta = info || wkParse(it);
  const h = wkHash(it.title || "x");
  const c2 = ["#a855f7", "#38bdf8", "#f59e0b", "#ef4444", "#10b981", "#ec4899"][h % 6];
  const a1 = h % 100, a2 = (h >> 3) % 100;
  return (
    <div className="relative overflow-hidden shrink-0" style={{ width: size === "full" ? "100%" : size, height: size === "full" ? (big ? 140 : 110) : size, borderRadius: rounded, background: `radial-gradient(circle at ${a1}% ${a2}%, ${hex}cc, transparent 55%), radial-gradient(circle at ${100 - a1}% ${100 - a2}%, ${c2}99, transparent 55%), conic-gradient(from ${h % 360}deg at 50% 50%, #0a0a0b, ${hex}44, #0a0a0b, ${c2}33, #0a0a0b)`, backgroundSize: "160% 160%, 160% 160%, 100% 100%", animation: "wkMesh 9s ease-in-out infinite", boxShadow: `0 0 0 1px ${hex}55, 0 6px 18px -8px ${hex}` }}>
      <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={-10 + i * 22 + (h % 9)} y1="-5" x2={30 + i * 22 + (h % 9)} y2="105" stroke="#fff" strokeOpacity=".16" strokeWidth="1.2" />)}
        <circle cx={20 + (h % 60)} cy={20 + ((h >> 4) % 60)} r="18" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="1.2" />
      </svg>
      <div className="absolute inset-y-0 w-1/3 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent)", animation: `wkShine ${4 + (h % 3)}s ease-in-out ${(h % 4) * 0.5}s infinite` }} />
      <div className="absolute inset-0 flex items-center justify-center" style={{ animation: "wkFloat 4.5s ease-in-out infinite" }}><WkFigure pose={meta.main || "full"} color={hex} size={size === "full" ? 100 : Math.round(size * 0.84)} /></div>
      {children}
    </div>
  );
}

// Front + back body silhouettes with the worked muscle zones glowing.
function WkMuscleMap({ muscles, size = 78 }) {
  const on = (k) => muscles.includes(k);
  const z = (k) => ({ fill: on(k) ? WK_MUSCLES[k].hex : "#1f1f23", stroke: on(k) ? WK_MUSCLES[k].hex : "#2a2a2e", strokeWidth: 0.8, style: on(k) ? { "--zc": WK_MUSCLES[k].hex, animation: "wkZone 2s ease-in-out infinite" } : undefined });
  const body = (back) => (
    <svg viewBox="0 0 60 120" style={{ width: size * 0.62, height: size }} aria-hidden="true">
      <circle cx="30" cy="10" r="8" fill="#26262a" />
      <rect x="9" y="20" width="12" height="12" rx="6" {...z("shoulders")} /><rect x="39" y="20" width="12" height="12" rx="6" {...z("shoulders")} />
      <rect x="20" y="21" width="20" height="18" rx="4" {...(back ? z("back") : z("chest"))} />
      <rect x="21" y="40" width="18" height="18" rx="3" {...(back ? { fill: "#1f1f23", stroke: "#2a2a2e", strokeWidth: 0.8 } : z("core"))} />
      <rect x="5" y="33" width="9" height="26" rx="4.5" {...z("arms")} /><rect x="46" y="33" width="9" height="26" rx="4.5" {...z("arms")} />
      <rect x="20" y="60" width="9" height="46" rx="4.5" {...z("legs")} /><rect x="31" y="60" width="9" height="46" rx="4.5" {...z("legs")} />
    </svg>
  );
  return <div className="flex items-end gap-1.5 justify-center">{body(false)}{body(true)}</div>;
}

function WkFlames({ level, hex }) {
  const order = Object.keys(WORKOUT_LEVEL_STYLES);
  const idx = Math.max(0, order.indexOf(level));
  const n = level ? Math.min(5, Math.round(((idx + 1) / Math.max(1, order.length)) * 5)) : 2;
  return <div className="flex items-end gap-[3px]" dir="ltr" aria-label={`עצימות ${n} מתוך 5`}>{Array.from({ length: 5 }).map((_, i) => <span key={i} className="w-[5px] rounded-sm" style={{ height: 6 + i * 4, background: i < n ? hex : "#27272a", boxShadow: i < n ? `0 0 6px ${hex}` : "none", transformOrigin: "bottom", animation: `wkFill .5s ease-out ${i * 0.08}s both` }} />)}</div>;
}

// Opened-workout header: big cover, flames, stats and the muscle map.
function WkOpenHeader({ it, hex }) {
  const m = wkParse(it);
  const stats = [[m.exCount, "תרגילים", Dumbbell], [m.sets, "סטים", Repeat], [m.est ? `${m.est}'` : "-", "דקות", Clock]];
  return (
    <div className="mb-3" style={{ animation: "wkSwap .45s ease-out" }}>
      <style>{WK_CSS}</style>
      <WkArt it={it} hex={hex} size="full" rounded="1.1rem" info={m} big>
        <div className="absolute inset-x-0 bottom-0 p-3 pt-8" style={{ background: "linear-gradient(0deg, rgba(0,0,0,.85), transparent)" }}>
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0"><div className="text-[10px] font-black tracking-[0.2em]" style={{ color: hex }}>{m.split || "אימון"}</div><div className="text-[15px] font-black text-white leading-tight truncate">{it.title}</div></div>
            <WkFlames level={m.level} hex={hex} />
          </div>
        </div>
      </WkArt>
      <div className="mt-2.5 grid grid-cols-[1fr_auto] gap-2.5 items-stretch">
        <div className="grid grid-cols-3 gap-1.5">
          {stats.map(([v, l, Ic]) => <div key={l} className="rounded-xl py-2 text-center bg-black/40" style={{ boxShadow: `0 0 0 1px ${hex}2e` }}><Ic size={12} className="mx-auto" style={{ color: hex }} /><div className="text-[17px] font-black text-white leading-none mt-1">{typeof v === "number" ? <AnimatedNumber value={v} /> : v}</div><div className="text-[9.5px] text-zinc-500 font-bold mt-1">{l}</div></div>)}
        </div>
        <div className="rounded-xl bg-black/40 px-2 py-1.5 flex items-center" style={{ boxShadow: `0 0 0 1px ${hex}2e` }}><WkMuscleMap muscles={m.muscles} size={66} /></div>
      </div>
      {m.muscles.length > 0 && <div className="flex flex-wrap gap-1.5 mt-2.5">{m.muscles.slice(0, 6).map((k) => <span key={k} className="text-[10.5px] font-black rounded-full px-2.5 py-1" style={{ color: WK_MUSCLES[k].hex, background: `${WK_MUSCLES[k].hex}1c`, boxShadow: `0 0 0 1px ${WK_MUSCLES[k].hex}44` }}>{WK_MUSCLES[k].label}</span>)}</div>}
    </div>
  );
}

function WkTile({ it, hex, idx, done, fav, isNew, onOpen }) {
  const m = wkParse(it);
  return (
    <button onClick={onOpen} {...fxTilt(9)} className="relative text-right rounded-2xl overflow-hidden active:scale-[0.97] transition" style={{ ...fxTiltStyle, animation: `wkRise .5s ease-out ${Math.min(idx, 14) * 0.05}s both`, boxShadow: `0 0 0 1px ${hex}44` }}>
      <FxSpot radius="1rem" />
      <WkArt it={it} hex={hex} size="full" rounded="0" info={m} />
      {done && <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center" style={{ boxShadow: "0 0 12px #10b981" }}><Check size={13} strokeWidth={3.5} className="text-black" /></span>}
      {fav && <Star size={14} className="absolute top-2.5 left-2.5 text-amber-400" fill="#fbbf24" />}
      {isNew && !done && <span className="absolute top-2 left-2 text-[9px] font-black text-black bg-emerald-400 rounded-full px-2 py-0.5" style={{ animation: "newBadgePulse 1.8s ease-in-out infinite" }}>חדש</span>}
      <div className="p-2.5 bg-[#08090a]">
        <div className="text-[12.5px] font-black text-zinc-100 leading-tight line-clamp-2 min-h-[2.3em]">{it.title}</div>
        <div className="flex items-center justify-between mt-1.5"><WkFlames level={m.level} hex={hex} /><span className="text-[10px] font-bold text-zinc-500">{m.est ? `${m.est} דק׳` : `${m.exCount} תרגילים`}</span></div>
      </div>
    </button>
  );
}

// List / grid switcher + muscle filter + favourites + "surprise me".
function WkCollection({ items, hex, completedIds, favoriteIds, isNewFn, renderCard, onOpen, allCount }) {
  const [view, setView] = useState("list");
  const [mus, setMus] = useState("all");
  const [favOnly, setFavOnly] = useState(false);
  const infos = useMemo(() => Object.fromEntries(items.map((it) => [it.id, wkParse(it)])), [items]);
  const present = Object.keys(WK_MUSCLES).filter((k) => items.some((it) => infos[it.id].muscles.includes(k)));
  const shown = items.filter((it) => (mus === "all" || infos[it.id].muscles.includes(mus)) && (!favOnly || favoriteIds.includes(it.id)));
  const pending = shown.filter((it) => !completedIds.includes(it.id));
  const [dice, setDice] = useState(0);
  const surprise = () => { try { navigator.vibrate?.([10, 30, 10]); } catch (e) {} const pool = pending.length ? pending : shown; if (!pool.length) return; setDice((d) => d + 1); setTimeout(() => onOpen(pool[Math.floor(Math.random() * pool.length)]), 450); };
  const swapKey = `${view}-${mus}-${favOnly}`;
  return (
    <div>
      <style>{WK_CSS}</style>
      <div className="sticky top-2 z-20 rounded-2xl p-2 mb-3 space-y-2" style={{ background: "rgba(8,10,10,.8)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: `0 0 0 1px ${hex}33, 0 10px 30px -14px ${hex}77` }}>
        <div className="flex items-center gap-2">
          <div className="relative grid grid-cols-2 gap-1 rounded-xl bg-black/50 p-1 flex-1">
            <div className="absolute top-1 bottom-1 rounded-lg pointer-events-none" style={{ width: "calc(50% - 4px)", right: view === "list" ? 4 : "calc(50% + 0px)", background: `${hex}26`, boxShadow: `0 0 0 1.5px ${hex}66 inset`, transition: "right .35s cubic-bezier(.34,1.4,.64,1)" }} />
            {[["list", "רשימה", ListChecks], ["grid", "גלריה", LayoutGrid]].map(([id, l, Ic]) => <button key={id} onClick={() => { try { navigator.vibrate?.(8); } catch (e) {} setView(id); }} className="relative flex items-center justify-center gap-1.5 py-1.5 text-[12px] font-black" style={{ color: view === id ? hex : "#71717a" }}><Ic size={14} />{l}</button>)}
          </div>
          <button onClick={() => setFavOnly((v) => !v)} aria-label="מועדפים בלבד" className="w-10 h-10 rounded-xl flex items-center justify-center active:scale-90 transition" style={favOnly ? { background: "#fbbf2426", boxShadow: "0 0 0 1.5px #fbbf24, 0 0 12px #fbbf2455" } : { background: "#0b0b0c", boxShadow: "0 0 0 1px #27272a" }}><Star size={16} className={favOnly ? "text-amber-400" : "text-zinc-500"} fill={favOnly ? "#fbbf24" : "none"} /></button>
          <button onClick={surprise} aria-label="הפתע אותי" className="h-10 px-3 rounded-xl flex items-center gap-1.5 text-[12px] font-black text-black active:scale-90 transition" style={{ background: `linear-gradient(135deg, ${hex}, ${hex}bb)`, boxShadow: `0 0 16px ${hex}77` }}><Sparkles size={14} style={{ animation: dice ? "wkDice .5s ease-out" : "none" }} key={dice} />הפתע</button>
        </div>
        {present.length > 1 && (
          <div className="flex gap-1.5 overflow-x-auto pb-0.5" style={{ scrollbarWidth: "none" }}>
            {[["all", { label: "הכל", hex }], ...present.map((k) => [k, WK_MUSCLES[k]])].map(([k, m]) => <button key={k} onClick={() => setMus(k)} className="shrink-0 rounded-full px-3 py-1 text-[11.5px] font-black transition active:scale-90" style={mus === k ? { background: `${m.hex}2a`, color: m.hex, boxShadow: `0 0 0 1.5px ${m.hex}, 0 0 10px ${m.hex}55` } : { background: "#0b0b0c", color: "#a1a1aa", boxShadow: "0 0 0 1px #27272a" }}>{m.label}</button>)}
          </div>
        )}
        <div className="flex items-center justify-between px-1 text-[10.5px] font-bold text-zinc-500"><span>{shown.length} מתוך {allCount} אימונים</span><span>{pending.length} עוד לא בוצעו</span></div>
      </div>
      <div key={swapKey} style={{ animation: "wkSwap .4s ease-out" }}>
        {shown.length === 0 ? (
          <div className="text-center py-10 rounded-2xl bg-zinc-950 border border-zinc-800/80">
            <svg viewBox="0 0 80 60" className="w-24 mx-auto mb-2" aria-hidden="true"><rect x="8" y="26" width="10" height="8" rx="2" fill={hex} opacity=".5" /><rect x="62" y="26" width="10" height="8" rx="2" fill={hex} opacity=".5" /><rect x="18" y="29" width="44" height="2.5" rx="1" fill="#3f3f46" /><circle cx="40" cy="14" r="5" fill="#27272a" /></svg>
            <div className="text-[13px] font-black text-zinc-300">אין אימונים שמתאימים לסינון</div>
            <button onClick={() => { setMus("all"); setFavOnly(false); }} className="mt-3 rounded-full px-4 py-1.5 text-[12px] font-black text-black" style={{ background: hex }}>נקה סינון</button>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-2 gap-3">{shown.map((it, i) => <WkTile key={it.id} it={it} hex={hex} idx={i} done={completedIds.includes(it.id)} fav={favoriteIds.includes(it.id)} isNew={isNewFn(it)} onOpen={() => { setView("list"); setTimeout(() => onOpen(it), 80); }} />)}</div>
        ) : (
          <div className="space-y-2.5">{shown.map((it, i) => renderCard(it, i))}</div>
        )}
      </div>
    </div>
  );
}

// Category cover: collage of generated covers + level mix + totals.
function WkCategoryCover({ items, hex, completed, title }) {
  const infos = items.map((it) => ({ it, m: wkParse(it) }));
  const total = infos.length;
  const mins = infos.reduce((a, x) => a + (x.m.est || 0), 0);
  const levelMix = infos.reduce((a, x) => { if (x.m.level) a[x.m.level] = (a[x.m.level] || 0) + 1; return a; }, {});
  const pct = total ? Math.round((completed / total) * 100) : 0;
  return (
    <div className="mb-4">
      <style>{WK_CSS}</style>
      <div className="relative rounded-3xl overflow-hidden" style={{ boxShadow: `0 0 0 1.5px ${hex}55, 0 16px 40px -18px ${hex}` }}>
        <div className="grid grid-cols-4 h-[92px]">{infos.slice(0, 4).map(({ it, m }) => <div key={it.id} className="relative"><WkArt it={it} hex={hex} size="full" rounded="0" info={m} /></div>)}{Array.from({ length: Math.max(0, 4 - infos.length) }).map((_, i) => <div key={i} style={{ background: `${hex}22` }} />)}</div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.1), rgba(5,8,10,.96))" }} />
        <div className="relative -mt-3 px-4 pb-4">
          <div className="text-[10px] font-black tracking-[0.25em]" style={{ color: hex }}>WORKOUT LIBRARY</div>
          <div className="text-[22px] font-black text-white leading-tight">{title}</div>
          <div className="grid grid-cols-3 gap-2 mt-3">
            {[[total, "אימונים", Dumbbell], [mins >= 60 ? Math.round(mins / 60) : mins, mins >= 60 ? "שעות אימון" : "דקות אימון", Clock], [pct, "% הושלמו", Trophy]].map(([v, l, Ic]) => <div key={l} className="rounded-xl py-2 text-center bg-black/55" style={{ boxShadow: `0 0 0 1px ${hex}33` }}><Ic size={13} className="mx-auto" style={{ color: hex }} /><div className="text-[20px] font-black text-white leading-none mt-1"><AnimatedNumber value={v} /></div><div className="text-[9.5px] text-zinc-500 font-bold mt-1">{l}</div></div>)}
          </div>
          {Object.keys(levelMix).length > 0 && (
            <div className="mt-3">
              <div className="flex h-2.5 rounded-full overflow-hidden bg-zinc-900" dir="ltr">{Object.entries(levelMix).map(([l, n]) => <div key={l} title={l} style={{ width: `${(n / total) * 100}%`, background: WORKOUT_LEVEL_STYLES[l]?.hex || hex, boxShadow: `0 0 8px ${WORKOUT_LEVEL_STYLES[l]?.hex || hex}88` }} />)}</div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5">{Object.entries(levelMix).map(([l, n]) => <span key={l} className="text-[10px] font-bold text-zinc-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full" style={{ background: WORKOUT_LEVEL_STYLES[l]?.hex || hex }} />{l} · {n}</span>)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// Workout tag: glass pill with an icon, optional glow + shimmer.
function WkTag({ icon: Ic, label, hex, solid = false, shine = false, dot = false }) {
  return (
    <span className="relative overflow-hidden inline-flex items-center gap-1 rounded-lg px-2 py-[3px] text-[10.5px] font-black leading-none whitespace-nowrap" style={solid ? { background: `linear-gradient(135deg, ${hex}, ${hex}aa)`, color: "#07090a", boxShadow: `0 0 12px ${hex}66` } : { background: `${hex}17`, color: hex, boxShadow: `0 0 0 1px ${hex}40 inset` }}>
      {dot && <span className="w-1.5 h-1.5 rounded-full" style={{ background: hex, boxShadow: `0 0 6px ${hex}` }} />}
      {Ic && <Ic size={11} strokeWidth={2.6} />}{label}
      {shine && <span className="absolute inset-y-0 w-1/3 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent)", animation: "wkShine 3.6s ease-in-out infinite" }} />}
    </span>
  );
}
function WkCardTags({ it, hex, level, isNew, isCompleted, isFavorite }) {
  const m = wkParse(it);
  return (
    <div className="flex flex-wrap gap-1.5 mt-1.5">
      {isCompleted && <WkTag icon={BadgeCheck} label="בוצע" hex="#10b981" solid />}
      {isNew && !isCompleted && <WkTag icon={Sparkles} label="חדש" hex="#34d399" solid shine />}
      {isFavorite && <WkTag icon={Star} label="מועדף" hex="#fbbf24" />}
      {level && <WkTag icon={Flame} label={level} hex={hex} shine dot />}
      {m.split && <WkTag icon={Layers} label={m.split} hex="#a78bfa" />}
      {m.est && <WkTag icon={Clock} label={`${m.est} דק׳`} hex="#38bdf8" />}
      {m.exCount > 0 && <WkTag icon={Dumbbell} label={`${m.exCount} תרגילים`} hex="#94a3b8" />}
      {m.muscles.slice(0, 2).map((k) => <WkTag key={k} label={WK_MUSCLES[k].label} hex={WK_MUSCLES[k].hex} dot />)}
    </div>
  );
}
// Big labelled actions that replace the small circle / star on the side of the card.
function WkActions({ hex, isCompleted, isFavorite, onToggleCompleted, onToggleFavorite }) {
  const [burst, setBurst] = useState(0);
  return (
    <div className="grid grid-cols-2 gap-2 mb-3">
      <button onClick={(e) => { if (!isCompleted) { try { navigator.vibrate?.([12, 40, 12]); fxConfetti(["#10b981", "#34d399", "#ffffff", hex], { x: e.clientX, y: e.clientY, count: 22 }); } catch (er) {} setBurst((b) => b + 1); } onToggleCompleted(e); }} className="relative overflow-hidden h-11 rounded-xl flex items-center justify-center gap-2 text-[13px] font-black active:scale-95 transition" style={isCompleted ? { background: "linear-gradient(135deg,#10b981,#059669)", color: "#04130c", boxShadow: "0 0 18px #10b98166" } : { background: `${hex}14`, color: hex, boxShadow: `0 0 0 1.5px ${hex}55 inset` }}>
        {burst > 0 && <span key={burst} className="absolute inset-0 m-auto w-10 h-10 rounded-full pointer-events-none" style={{ border: "2px solid #34d399", animation: "wkRing .7s ease-out" }} />}
        <BadgeCheck size={17} />{isCompleted ? "בוצע ✓" : "סמן כבוצע"}
      </button>
      <button onClick={onToggleFavorite} className="h-11 rounded-xl flex items-center justify-center gap-2 text-[13px] font-black active:scale-95 transition" style={isFavorite ? { background: "#fbbf2426", color: "#fbbf24", boxShadow: "0 0 0 1.5px #fbbf24, 0 0 14px #fbbf2455" } : { background: "#0b0b0c", color: "#a1a1aa", boxShadow: "0 0 0 1px #27272a inset" }}>
        <Star size={16} fill={isFavorite ? "#fbbf24" : "none"} />{isFavorite ? "במועדפים" : "הוסף למועדפים"}
      </button>
    </div>
  );
}

function WorkoutTable({ body }) {
  const lines = (body || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const levelLine = lines.find((l) => l.startsWith("LEVEL|"));
  const level = levelLine ? levelLine.slice(6) : null;
  const levelStyle = level ? (WORKOUT_LEVEL_STYLES[level] || { hex: "#71717a", emoji: "⚪" }) : null;
  const splitLine = lines.find((l) => l.startsWith("SPLIT|"));
  const split = splitLine ? splitLine.slice(6) : null;
  const splitStyle = split ? (SPLIT_TYPE_STYLES[split] || { hex: "#a855f7", icon: Dumbbell }) : null;
  const notes = lines.filter((l) => l.startsWith("META|")).map((l) => l.slice(5));
  const rows = lines.filter((l) => !l.startsWith("META|") && !l.startsWith("LEVEL|") && !l.startsWith("SPLIT|")).map((l) => l.split("|"));
  const isRichFormat = rows.length > 0 && rows[0].length >= 6;
  const [doneActs, setDoneActs] = useState([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [copiedWorkout, setCopiedWorkout] = useState(false);
  function toggleAct(i) {
    setDoneActs((prev) => {
      const next = prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i];
      if (next.length === rows.length && rows.length > 0) setTimeout(() => setShowCelebration(true), 200);
      return next;
    });
  }
  const hexMain = levelStyle?.hex || "#10b981";
  // Rough total-time estimate: sets x (a per-set guess) + rest time between sets and before the next act.
  const estMinutes = isRichFormat ? Math.max(1, Math.round(rows.reduce((sum, r) => {
    const sets = parseInt(r[2], 10) || 1;
    const restBetween = (r[3] || "").match(/(\d+)/)?.[1] ? parseInt(r[3], 10) * (r[3].includes("דקה") || r[3].includes("דקות") ? 60 : 1) : 45;
    const restNext = (r[4] || "").match(/(\d+)/)?.[1] ? parseInt(r[4], 10) * (r[4].includes("דקה") || r[4].includes("דקות") ? 60 : 1) : 60;
    return sum + sets * (30 + restBetween) + restNext;
  }, 0) / 60)) : null;
  function copyWorkoutText() {
    const text = rows.map((r, i) => `${i + 1}. ${r[0]} - ${r[1]} x${r[2]} סבבים`).join("\n");
    try { navigator.clipboard?.writeText(text); setCopiedWorkout(true); setTimeout(() => setCopiedWorkout(false), 1800); } catch (e) {}
  }

  return (
    <div className="relative">
      <style>{`@keyframes wtBounce { 0% { transform: scale(1); } 40% { transform: scale(1.3) rotate(-6deg); } 100% { transform: scale(1); } }`}</style>
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4" onClick={() => setShowCelebration(false)}>
          <style>{`
            @keyframes celebPop { 0% { transform: scale(0.6); opacity: 0; } 60% { transform: scale(1.1); } 100% { transform: scale(1); opacity: 1; } }
            @keyframes confettiFallBig { 0% { transform: translateY(-20px) rotate(0deg); opacity: 1; } 100% { transform: translateY(400px) rotate(540deg); opacity: 0; } }
          `}</style>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="absolute w-2 h-2 rounded-sm" style={{ left: `${(i * 41 + 5) % 100}%`, top: "-5%", backgroundColor: [hexMain, "#fbbf24", "#ffffff", "#ef4444"][i % 4], animation: `confettiFallBig ${1.5 + (i % 5) * 0.3}s ease-in ${i * 0.05}s both` }} />
            ))}
          </div>
          <div className="relative text-center" style={{ animation: "celebPop 0.4s cubic-bezier(0.16,1,0.3,1)" }} onClick={(e) => e.stopPropagation()}>
            <div className="relative inline-block mb-3">
              <span aria-hidden="true" className="absolute -inset-3 rounded-full pointer-events-none" style={{ "--gc": `${hexMain}90`, animation: "fxGlow 1.4s ease-in-out infinite" }} />
              <div className="relative text-6xl">🏆</div>
            </div>
            <div className="text-2xl font-black text-white mb-1">האימון הושלם!</div>
            <div className="text-[13px] text-zinc-400 mb-5">כל {rows.length} האקטים בוצעו - עבודה מצוינת</div>
            <button onClick={() => setShowCelebration(false)} className="rounded-2xl px-8 py-3 font-black text-black" style={{ background: `linear-gradient(135deg, ${hexMain}, ${hexMain}cc)` }}>
              המשך
            </button>
          </div>
        </div>
      )}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        {level && (
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1" style={{ backgroundColor: `${levelStyle.hex}20`, boxShadow: `0 0 0 1.5px ${levelStyle.hex}50 inset`, "--gc": `${levelStyle.hex}70`, animation: "fxGlow 2.8s ease-in-out infinite" }}>
            <span>{levelStyle.emoji}</span>
            <span className="text-[12px] font-black" style={{ color: levelStyle.hex }}>רמה: {level}</span>
          </div>
        )}
        {split && splitStyle && (
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1" style={{ backgroundColor: `${splitStyle.hex}20`, boxShadow: `0 0 0 1.5px ${splitStyle.hex}50 inset` }}>
            <splitStyle.icon size={11} style={{ color: splitStyle.hex }} />
            <span className="text-[12px] font-black" style={{ color: splitStyle.hex }}>{split}</span>
          </div>
        )}
        {isRichFormat && estMinutes && (
          <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 bg-zinc-900 text-zinc-400 text-[12px] font-bold">
            <Clock size={11} /> {estMinutes >= 60 ? `${Math.floor(estMinutes / 60)} שעה ${estMinutes % 60 ? estMinutes % 60 + " דק׳" : ""}` : `${estMinutes} דק׳`}
          </div>
        )}
        {isRichFormat && rows.length > 0 && (
          <button onClick={copyWorkoutText} className="mr-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 bg-zinc-900 text-zinc-400 text-[12px] font-bold active:scale-95 transition">
            {copiedWorkout ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />} {copiedWorkout ? "הועתק" : "העתק"}
          </button>
        )}
      </div>
      {isRichFormat && rows.length > 0 && (
        <div className="relative rounded-xl overflow-hidden bg-black/30 px-3 py-2.5 mb-3 flex items-center gap-3">
          <FxRing size={38} stroke={3.5} pct={(doneActs.length / rows.length) * 100} hex={hexMain}>
            <span className="text-[11px] font-black tabular-nums" style={{ color: hexMain }}>{doneActs.length}/{rows.length}</span>
          </FxRing>
          <div className="flex-1">
            <div className="text-[11px] text-zinc-400 font-bold mb-1">התקדמות באימון</div>
            <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(doneActs.length / rows.length) * 100}%`, backgroundColor: hexMain, boxShadow: `0 0 8px ${hexMain}` }} />
            </div>
          </div>
        </div>
      )}
      {notes.map((n, i) => (
        <div key={i} className="text-sm text-amber-400 font-semibold mb-2 flex items-start gap-1.5 rounded-xl bg-amber-500/[0.06] border border-amber-500/20 px-3 py-2">
          <Target size={13} className="text-amber-500 shrink-0 mt-0.5" />
          <span>{n}</span>
        </div>
      ))}
      {isRichFormat ? (
        <div className="space-y-2.5">
          <style>{`@keyframes actCardFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @keyframes restTimerDone { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }`}</style>
          {rows.map((r, i) => {
            const [name, duration, sets, restBetween, restNext, emphasis] = r;
            const hex = levelStyle?.hex || "#10b981";
            const isDone = doneActs.includes(i);
            const ActIcon = exerciseIcon(name);
            return (
              <div key={i} {...fxTilt(4)} className="relative rounded-2xl overflow-hidden p-3.5" style={{ ...fxTiltStyle, background: isDone ? `linear-gradient(120deg, ${hex}22, transparent 70%), var(--card-base-alt)` : `linear-gradient(120deg, ${hex}14, transparent 70%), var(--card-base-alt)`, boxShadow: isDone ? `0 0 0 1.5px ${hex}70 inset, 0 0 14px 0 ${hex}30` : `0 0 0 1.5px ${hex}35 inset`, animation: `actCardFadeUp 0.3s ease-out ${i * 0.05}s both`, opacity: isDone ? 0.85 : 1 }}>
                <FxSpot radius="1rem" />
                {isDone && <HudCorners hex={hex} corners={2} inset={7} />}
                <div className="absolute right-0 top-3 bottom-3 w-[3px] rounded-full pointer-events-none" style={{ backgroundColor: hex, opacity: isDone ? 0.9 : 0.4, boxShadow: isDone ? `0 0 6px ${hex}` : "none" }} />
                <div className="relative flex items-center gap-2.5 mb-2.5">
                  <button onClick={() => toggleAct(i)} className="w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-black shrink-0 transition" style={{ backgroundColor: isDone ? hex : `${hex}25`, color: isDone ? "#000" : hex, animation: isDone ? "wtBounce 0.4s ease-out" : undefined }}>
                    {isDone ? <Check size={14} /> : i + 1}
                  </button>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${hex}18` }}>
                    <ActIcon size={13} style={{ color: hex }} />
                  </div>
                  <span className={`font-black text-[15px] leading-tight flex-1 ${isDone ? "text-zinc-400 line-through" : "text-zinc-100"}`}>{name}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div className="rounded-lg bg-black/30 px-2.5 py-1.5">
                    <div className="text-[9px] text-zinc-500 font-bold mb-0.5">משך זמן</div>
                    <div className="text-[13px] font-black text-white tabular-nums">{duration || "-"}</div>
                  </div>
                  <div className="rounded-lg bg-black/30 px-2.5 py-1.5">
                    <div className="text-[9px] text-zinc-500 font-bold mb-0.5">סבבים</div>
                    <div className="text-[13px] font-black text-white tabular-nums">{sets || "-"}</div>
                  </div>
                  <RestTimerButton label="מנוחה בין סבבים" text={restBetween} hex={hex} />
                  <RestTimerButton label="מנוחה לאקט הבא" text={restNext} hex={hex} />
                </div>
                {emphasis && (
                  <div className="flex items-start gap-1.5 text-[12px] text-sky-300 bg-sky-500/[0.07] rounded-lg px-2.5 py-1.5">
                    <Compass size={12} className="text-sky-400 shrink-0 mt-0.5" />
                    <span>{emphasis}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : rows.length > 0 && (
        <div className="rounded-2xl overflow-hidden border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.06)]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-l from-emerald-500/15 to-emerald-500/5 border-b border-emerald-500/20">
                <th className="text-right font-black text-emerald-400 py-2.5 px-3 text-[12px] tracking-wide">תרגיל</th>
                <th className="text-center font-black text-emerald-400 py-2.5 px-1.5 text-[12px] tracking-wide">סטים</th>
                <th className="text-center font-black text-emerald-400 py-2.5 px-1.5 text-[12px] tracking-wide">חזרות</th>
                <th className="text-center font-black text-emerald-400 py-2.5 px-1.5 text-[12px] tracking-wide">מנוחה</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className={`border-b border-zinc-800/60 last:border-0 ${i % 2 === 0 ? "bg-zinc-950" : "bg-black"}`}>
                  <td className="text-right py-3 px-3">
                    <div className="flex items-center gap-2">
                      <span className="shrink-0 w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black flex items-center justify-center">{i + 1}</span>
                      <span className="font-bold text-zinc-100 text-[14px] leading-tight">{r[0]}</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-1">
                    <span className="inline-block min-w-[28px] font-black text-base text-white tabular-nums">{r[1] || "-"}</span>
                  </td>
                  <td className="text-center py-3 px-1.5">
                    <span className="text-[13px] font-bold text-zinc-300 tabular-nums">{r[2] || "-"}</span>
                  </td>
                  <td className="text-center py-3 px-1.5">
                    <span className="text-[12px] font-semibold text-amber-400/90 tabular-nums">{r[3] || "-"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function WorkoutCard({ it, isOpen, onToggle, index, isCompleted, onToggleCompleted, isFavorite, onToggleFavorite, isNew, note, onSaveNote }) {
  const flavors = [
    { hex: "#f97316", label: "כוח" },
    { hex: "#ef4444", label: "עצימות" },
    { hex: "#eab308", label: "מתח" },
    { hex: "#10b981", label: "ביצוע" },
  ];
  const levelLine = (it.body || "").split("\n").find((l) => l.trim().startsWith("LEVEL|"));
  const level = levelLine ? levelLine.trim().slice(6) : null;
  const levelStyle = level ? WORKOUT_LEVEL_STYLES[level] : null;
  const flavor = levelStyle ? { hex: levelStyle.hex, label: level } : flavors[index % flavors.length];
  const diff = DIFFICULTY_STYLE[it.difficulty];
  return (
    <div id={`workout-${it.id}`} {...fxTilt(4)} className="rounded-2xl overflow-hidden border relative" style={{ ...fxTiltStyle, borderColor: isOpen ? flavor.hex : "#27272a", background: isOpen ? `linear-gradient(160deg, ${flavor.hex}18, transparent 60%), var(--card-base)` : "var(--card-base-alt)", animation: `bankItemFadeUp 0.3s ease-out ${Math.min(index, 8) * 0.04}s both`, opacity: isCompleted ? 0.7 : 1 }}>
      <FxSpot radius="1rem" />
      {isOpen && <HudCorners hex={flavor.hex} corners={2} inset={7} />}
      <span className="absolute top-0 bottom-0 right-0 w-1 pointer-events-none" style={{ background: `linear-gradient(180deg, transparent, ${flavor.hex}, transparent)`, opacity: isOpen ? 1 : 0.55 }} />
      <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.currentTarget.click(); } }} onClick={onToggle} className="w-full flex items-start gap-3 p-3.5 pr-4">
        <div className="relative shrink-0">
          <WkArt it={it} hex={flavor.hex} size={68} rounded="1.1rem" />
          {isCompleted && <span className="absolute -bottom-1 -left-1 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center" style={{ boxShadow: "0 0 12px #10b981", border: "2px solid #08090a" }}><Check size={13} strokeWidth={3.5} className="text-black" /></span>}
        </div>
        <div className="flex-1 text-right min-w-0">
          <div className={`text-[16.5px] font-black leading-snug line-clamp-2 ${isCompleted ? "text-zinc-500" : "text-zinc-50"}`}>{it.title}</div>
          <WkCardTags it={it} hex={flavor.hex} level={it.difficulty || level} isNew={isNew} isCompleted={isCompleted} isFavorite={isFavorite} />
          <div className="mt-2 flex items-center gap-1 text-[10.5px] font-black" style={{ color: isOpen ? flavor.hex : "#71717a" }}><span>{isOpen ? "סגור פרטים" : "פתח אימון"}</span><ChevronDown size={13} className={`transition ${isOpen ? "rotate-180" : ""}`} /></div>
        </div>
      </div>
      {isOpen && (
        <div className="px-4 pb-4">
          <WkOpenHeader it={it} hex={flavor.hex} />
          <WkActions hex={flavor.hex} isCompleted={isCompleted} isFavorite={isFavorite} onToggleCompleted={onToggleCompleted} onToggleFavorite={onToggleFavorite} />
          <WorkoutTable body={it.body} />
          <div className="mt-3 rounded-xl bg-black/30 p-2.5">
            <div className="text-[11px] font-bold text-zinc-500 mb-1.5">הערות אישיות</div>
            <textarea
              defaultValue={note}
              onBlur={(e) => onSaveNote(e.target.value)}
              placeholder="איך הלך? מה כדאי לזכור בפעם הבאה..."
              rows={2}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-[13px] text-zinc-200 placeholder-zinc-600 resize-none focus:outline-none focus:ring-1 focus:ring-emerald-500/40"
            />
          </div>
        </div>
      )}
    </div>
  );
}


// ---------------------------------------------------------------------------
// HOME PAGE VISUAL LAYER
// Everything below is decoration: pointer-events are off, it is hidden from
// screen readers, and every animation is switched off for people who have
// "reduce motion" enabled (see the media query inside HomeAmbience).
// ---------------------------------------------------------------------------

// Scroll parallax: publishes the main scroll offset as a CSS variable
// (--hm-scroll) that the ambient layers use to drift at different speeds.
function useHomeScrollParallax() {
  useEffect(() => {
    let raf = 0;
    const onScroll = (ev) => {
      const t = ev.target;
      const isDoc = t === document || t === document.documentElement;
      // Ignore small scrollers (chip rows, textareas) - only the main tall scroller drives parallax.
      if (!isDoc && (t.clientHeight || 0) < 300) return;
      const st = isDoc ? window.scrollY : t.scrollTop;
      if (typeof st !== "number") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => document.documentElement.style.setProperty("--hm-scroll", String(Math.round(st))));
    };
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      cancelAnimationFrame(raf);
      document.documentElement.style.removeProperty("--hm-scroll");
    };
  }, []);
}

// Expanding ring at the exact spot of every tap/click.
function spawnTouchRing(e, color) {
  try {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const size = 34;
    const el = document.createElement("span");
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = `position:fixed;left:${e.clientX - size / 2}px;top:${e.clientY - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;border:2px solid ${color}cc;box-shadow:0 0 12px ${color}80;pointer-events:none;z-index:70;animation:hmRing 0.6s ease-out forwards;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 650);
  } catch (err) {}
}

// Small pulsing HUD-style corner brackets for a card (parent must be positioned).
function HudCorners({ hex, corners = 4, size = 12, inset = 8 }) {
  const all = [["top", "right", "border-t-2 border-r-2"], ["top", "left", "border-t-2 border-l-2"], ["bottom", "right", "border-b-2 border-r-2"], ["bottom", "left", "border-b-2 border-l-2"]].slice(0, corners);
  return all.map(([v, h, b], i) => (
    <span key={i} aria-hidden="true" className={`absolute ${b} pointer-events-none`} style={{ [v]: inset, [h]: inset, width: size, height: size, borderColor: `${hex}75`, animation: `fxCorner 3s ease-in-out ${i * 0.4}s infinite` }} />
  ));
}

// Section divider: fading line, twinkling diamond, fading line.
function HomeDivider({ hex }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-2 h-3 -my-1">
      <div className="flex-1 h-px" style={{ background: `linear-gradient(270deg, ${hex}66, transparent)` }} />
      <span className="text-[9px] leading-none" style={{ color: hex, animation: "fxTwinkle 3.2s ease-in-out infinite" }}>✦</span>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${hex}66, transparent)` }} />
    </div>
  );
}

// A thin 24-hour track with a glowing sun/moon marker at the current time.
// The day starts on the right (RTL), matching the rest of the app.
function DayTrack({ pct, accent, Icon }) {
  return (
    <div aria-hidden="true" className="relative mt-3.5 mb-1.5 h-7">
      <div className="absolute inset-x-1 top-1/2 h-[3px] -translate-y-1/2 rounded-full" style={{ background: "linear-gradient(270deg, #4338ca66, #f59e0b77, #38bdf877, #f9731677, #a855f766)" }} />
      {[25, 50, 75].map((t) => <span key={t} className="absolute top-1/2 w-px h-2 -translate-y-1/2 bg-white/15" style={{ right: `${t}%` }} />)}
      <div className="absolute top-1/2 w-6 h-6 -translate-y-1/2 rounded-full flex items-center justify-center" style={{ right: `calc(${Math.min(100, Math.max(0, pct))}% - 12px)`, backgroundColor: "#000", boxShadow: `0 0 0 1.5px ${accent}, 0 0 14px 2px ${accent}80` }}>
        <Icon size={12} style={{ color: accent }} />
      </div>
      <span className="absolute -bottom-1.5 right-1 text-[8px] text-zinc-600 font-bold">00:00</span>
      <span className="absolute -bottom-1.5 left-1 text-[8px] text-zinc-600 font-bold">24:00</span>
    </div>
  );
}

// Decorations that live inside the hero card (which is overflow-hidden).
function HeroFx({ hex, hex2 }) {
  return (
    <>
      {/* rotating gradient border ring - only the 1.5px border area is visible */}
      <div aria-hidden="true" className="absolute inset-0 rounded-3xl pointer-events-none" style={{ padding: 1.5, overflow: "hidden", WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", maskComposite: "exclude" }}>
        <div style={{ position: "absolute", inset: "-100%", background: `conic-gradient(from 0deg, transparent 0%, ${hex} 10%, transparent 26%, transparent 55%, ${hex2} 68%, transparent 84%)`, animation: "hmSpin 8s linear infinite" }} />
      </div>
      {/* diagonal light sweep that crosses the card every few seconds */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
        <div style={{ position: "absolute", top: 0, bottom: 0, width: "38%", background: "linear-gradient(105deg, transparent, rgba(255,255,255,0.10), transparent)", animation: "hmSweep 9s ease-in-out 1.5s infinite" }} />
      </div>
      {/* twinkling star glyphs */}
      {[["top-3 right-1/3", 8, 0], ["top-9 left-10", 6, 1.2], ["bottom-7 right-16", 7, 2.1], ["top-16 right-6", 5, 0.6], ["bottom-12 left-1/3", 6, 1.7]].map(([pos, sz, dl], i) => (
        <span key={i} aria-hidden="true" className={`absolute ${pos} pointer-events-none leading-none`} style={{ fontSize: sz, color: i % 2 ? hex2 : "#fff", animation: `hmTwinkle ${3 + (i % 3)}s ease-in-out ${dl}s infinite` }}>✦</span>
      ))}
      {/* 1px top highlight and glowing bottom edge */}
      <div aria-hidden="true" className="absolute top-0 left-8 right-8 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)" }} />
      <div aria-hidden="true" className="absolute bottom-0 left-6 right-6 h-[2px] pointer-events-none" style={{ background: `linear-gradient(90deg, transparent, ${hex}, ${hex2}, transparent)`, animation: "hmBreathe 4s ease-in-out infinite" }} />
      <HudCorners hex={hex} corners={2} inset={10} />
    </>
  );
}

// Fixed background layer behind the Home page: drifting aurora glows, rising
// particles, stars, rays, grain and vignette - plus the CSS for the page-wide
// entrance animation and press feedback.
function HomeAmbience({ accent, hex, violet }) {
  const par = (k) => ({ transform: `translate3d(0, calc(var(--hm-scroll, 0) * ${k}px), 0)` });
  const blob = (key, style, c1, c2, dur, k) => (
    <div key={key} style={{ position: "absolute", ...style, ...par(k) }}>
      <div style={{ position: "relative", width: "100%", height: "100%", animation: `hmDrift ${dur}s ease-in-out infinite` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, ${c1}55 0%, transparent 65%)`, animation: `hmFade ${dur * 1.4}s ease-in-out infinite` }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, ${c2}55 0%, transparent 65%)`, animation: `hmFade ${dur * 1.4}s ease-in-out -${dur * 0.7}s infinite` }} />
      </div>
    </div>
  );
  return (
    <div aria-hidden="true" className="hm-ambience" style={{ position: "fixed", top: 0, bottom: 0, left: 0, right: 0, maxWidth: "var(--app-max-width)", marginInline: "auto", pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      <style>{`
        @keyframes hmEnter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes hmDrift { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(24px, -30px) scale(1.12); } }
        @keyframes hmFade { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes hmRise { 0% { transform: translate(0, 0); opacity: 0; } 10% { opacity: 0.55; } 90% { opacity: 0.3; } 100% { transform: translate(18px, -105vh); opacity: 0; } }
        @keyframes hmTwinkle { 0%, 100% { opacity: 0.25; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.25); } }
        @keyframes hmBreathe { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.9; } }
        @keyframes hmShoot { 0% { opacity: 0; transform: translate(0, 0) rotate(-28deg); } 2% { opacity: 1; } 8% { opacity: 0; transform: translate(-320px, 150px) rotate(-28deg); } 100% { opacity: 0; transform: translate(-320px, 150px) rotate(-28deg); } }
        @keyframes hmSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes hmSweep { 0%, 62% { transform: translateX(-130%); } 100% { transform: translateX(330%); } }
        @keyframes hmCorner { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.85; } }
        @keyframes hmHalo { 0%, 100% { transform: scale(1); opacity: 0.5; } 50% { transform: scale(1.14); opacity: 0.05; } }
        @keyframes hmOrbit { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
        @keyframes hmShine { 0%, 100% { background-position: 120% 0; } 50% { background-position: -20% 0; } }
        @keyframes hmScan { 0% { transform: translateY(-120%); } 100% { transform: translateY(520%); } }
        @keyframes hmBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
        @keyframes hmRing { from { transform: scale(0.35); opacity: 0.95; } to { transform: scale(2.6); opacity: 0; } }
        @keyframes hmBar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }

        /* page-wide staggered entrance (fixed-position modals are excluded so they never get a transform) */
        .hm-root > :not(.fixed):not(style) { animation: hmEnter 0.55s cubic-bezier(0.16, 1, 0.3, 1) backwards; }
        .hm-root > :nth-child(2) { animation-delay: 0.04s; } .hm-root > :nth-child(3) { animation-delay: 0.08s; }
        .hm-root > :nth-child(4) { animation-delay: 0.12s; } .hm-root > :nth-child(5) { animation-delay: 0.16s; }
        .hm-root > :nth-child(6) { animation-delay: 0.20s; } .hm-root > :nth-child(7) { animation-delay: 0.24s; }
        .hm-root > :nth-child(8) { animation-delay: 0.28s; } .hm-root > :nth-child(9) { animation-delay: 0.32s; }
        .hm-root > :nth-child(10) { animation-delay: 0.36s; } .hm-root > :nth-child(11) { animation-delay: 0.40s; }
        .hm-root > :nth-child(n+12) { animation-delay: 0.44s; }

        /* press feedback for every button on the page */
        .hm-root button:not(:disabled):active { filter: brightness(1.16); }

        /* gradient-shine greeting */
        .hm-shine { background-image: linear-gradient(100deg, #fafafa 0%, #fafafa 38%, var(--hm-accent, #fff) 50%, #fafafa 62%, #fafafa 100%); background-size: 260% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; animation: hmShine 7s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .hm-ambience *, .hm-shine, .hm-root > * { animation: none !important; }
        }
      `}</style>

      {/* time-of-day colour wash + top spotlight */}
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${accent}12 0%, transparent 45%)` }} />
      <div style={{ position: "absolute", top: -60, left: "50%", width: 340, height: 440, marginLeft: -170, background: `radial-gradient(ellipse at top, ${accent}2a, transparent 70%)`, animation: "hmBreathe 7s ease-in-out infinite" }} />

      {/* drifting aurora glows (colour cross-fades between two hues, parallax on scroll) */}
      <div style={{ position: "absolute", inset: 0, mixBlendMode: "screen" }}>
        {blob("a", { top: -90, right: -130, width: 380, height: 380 }, hex, violet, 16, -0.05)}
        {blob("b", { top: "38%", left: -150, width: 340, height: 340 }, violet, accent, 21, -0.09)}
        {blob("c", { bottom: -140, right: "6%", width: 360, height: 360 }, accent, hex, 26, -0.13)}
      </div>

      {/* light rays */}
      {[["26%", 16], ["64%", -14]].map(([left, rot], i) => (
        <div key={i} style={{ position: "absolute", top: -20, left, width: 64, height: 520, background: `linear-gradient(180deg, ${accent}26, transparent 85%)`, transform: `rotate(${rot}deg)`, transformOrigin: "top", animation: `hmBar ${8 + i * 3}s ease-in-out ${i * 2}s infinite` }} />
      ))}

      {/* rising particles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <span key={i} style={{ position: "absolute", bottom: -10, left: `${(i * 53 + 7) % 96}%`, width: 2 + (i % 3), height: 2 + (i % 3), borderRadius: "50%", backgroundColor: i % 3 === 0 ? hex : accent, opacity: 0, animation: `hmRise ${14 + (i % 5) * 3}s linear ${(i * 1.7) % 12}s infinite` }} />
      ))}

      {/* twinkling stars */}
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={i} style={{ position: "absolute", top: `${(i * 37 + 6) % 70}%`, left: `${(i * 61 + 9) % 92}%`, fontSize: 6 + (i % 3) * 3, color: "#fff", lineHeight: 1, animation: `hmTwinkle ${3 + (i % 4)}s ease-in-out ${i * 0.7}s infinite` }}>✦</span>
      ))}

      {/* shooting star (visible for a moment every ~11s) */}
      <span style={{ position: "absolute", top: "11%", right: "-6%", width: 90, height: 1.5, background: "linear-gradient(90deg, transparent, #fff)", opacity: 0, animation: "hmShoot 11s ease-in 4s infinite" }} />

      {/* film grain (static, cheap) + soft edge vignette */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.035, mixBlendMode: "overlay", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 110% 100% at 50% 50%, transparent 58%, rgba(0,0,0,0.5) 100%)" }} />
    </div>
  );
}


/* ============================== HOME BOOST KIT ("hx") ============================== */
const HX_CSS = `
@keyframes hxSpin { to { transform: rotate(360deg); } }
@keyframes hxFoil { 0% { background-position: 0% 50%; } 100% { background-position: 300% 50%; } }
@keyframes hxWave { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes hxFlicker { 0%,100% { opacity: 1; } 8% { opacity: .55; } 10% { opacity: 1; } 52% { opacity: .85; } 54% { opacity: 1; } }
@keyframes hxFlip { from { transform: rotateX(-90deg); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes hxRipple { from { transform: scale(.2); opacity: .7; } to { transform: scale(2.6); opacity: 0; } }
@keyframes hxBreath { 0%,100% { transform: scale(.7); box-shadow: 0 0 20px #38bdf866; } 50% { transform: scale(1.12); box-shadow: 0 0 60px #38bdf8cc; } }
@keyframes hxStar { 0%,100% { opacity: .15; } 50% { opacity: .9; } }
@keyframes hxRise { from { opacity: 0; transform: translateY(16px) scale(.97); } to { opacity: 1; transform: none; } }
@keyframes hxBorder { to { transform: rotate(360deg); } }
@keyframes hxDrop { 0% { transform: translateY(-6px); opacity: 0; } 100% { transform: none; opacity: 1; } }
.hx-card { position: relative; border-radius: 1.5rem; overflow: hidden; background: #07090a; animation: hxRise .6s ease-out both; }
`;

const HX_RANKS = [
  { min: 0, name: "מתחיל", hex: "#71717a" },
  { min: 3, name: "מתמיד", hex: "#22d3ee" },
  { min: 7, name: "חזק", hex: "#10b981" },
  { min: 14, name: "לוחם", hex: "#f59e0b" },
  { min: 30, name: "עילית", hex: "#f43f5e" },
];
const HX_MILESTONES = [3, 7, 14, 30, 60];
const HX_MISSIONS = [["stretch", "מתיחות 5 דקות", "🧘"], ["sleep", "שינה של 7 שעות", "😴"], ["protein", "ארוחה עם חלבון", "🥩"]];
const HX_FOCUS = ["התאוששות וחשיבה", "כוח עליון", "ריצה בקצב נוח", "כוח רגליים", "אינטרוולים", "ליבה וגמישות", "מנוחה פעילה"];

function hxDayKey() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function hxLoad(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch (e) { return def; } }
function hxSave(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
const hxBuzz = (n = 10) => { try { navigator.vibrate?.(n); } catch (e) {} };

function HxStars() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {Array.from({ length: 26 }).map((_, i) => <span key={i} className="absolute rounded-full bg-white" style={{ left: `${(i * 37 + 5) % 100}%`, top: `${(i * 53 + 11) % 100}%`, width: i % 5 === 0 ? 2.5 : 1.5, height: i % 5 === 0 ? 2.5 : 1.5, animation: `hxStar ${2 + (i % 5)}s ease-in-out ${(i % 7) * 0.4}s infinite` }} />)}
    </div>
  );
}

function HxClockStrip({ accent }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  const h = now.getHours();
  const Ic = h >= 6 && h < 18 ? Sun : Moon;
  const dayPct = Math.round(((h * 60 + now.getMinutes()) / 1440) * 100);
  const hhmm = now.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });
  const ss = String(now.getSeconds()).padStart(2, "0");
  return (
    <div className="hx-card p-3.5" style={{ boxShadow: `0 0 0 1px ${accent}33` }}>
      <div className="flex items-center gap-3">
        <div className="relative w-11 h-11 rounded-2xl bg-black flex items-center justify-center shrink-0" style={{ boxShadow: `0 0 0 1px ${accent}66, 0 0 18px ${accent}55` }}><Ic size={20} style={{ color: accent, animation: "hxFlicker 5s infinite" }} /></div>
        <div className="flex-1 min-w-0">
          <div className="text-[26px] font-black text-white leading-none tabular-nums flex items-baseline gap-1" dir="ltr" style={{ textShadow: `0 0 16px ${accent}88` }}>
            <span>{hhmm}</span><span key={ss} className="text-[15px]" style={{ color: accent, display: "inline-block", animation: "hxFlip .35s ease-out" }}>{ss}</span>
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">{now.toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" })}</div>
        </div>
        <div className="text-left shrink-0"><div className="text-[10px] text-zinc-500 font-bold">היום עבר</div><div className="text-[17px] font-black tabular-nums" style={{ color: accent }}>{dayPct}%</div></div>
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-zinc-900 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${dayPct}%`, background: `linear-gradient(270deg, ${accent}, #fff4)`, boxShadow: `0 0 10px ${accent}` }} /></div>
    </div>
  );
}

function HxWeekSpark({ logs, accent }) {
  const days = Array.from({ length: 7 }).map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; return { k, n: logs.filter((l) => l.date === k).length, l: ["א", "ב", "ג", "ד", "ה", "ו", "ש"][d.getDay()] }; });
  const max = Math.max(1, ...days.map((d) => d.n));
  const pts = days.map((d, i) => [10 + i * 46.7, 62 - (d.n / max) * 46]);
  const path = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  const total = days.reduce((a, d) => a + d.n, 0);
  return (
    <div className="hx-card p-4" style={{ boxShadow: `0 0 0 1px ${accent}33`, animationDelay: "120ms" }}>
      <div className="flex items-center justify-between mb-1"><span className="text-[12px] font-black text-zinc-200 flex items-center gap-1.5"><TrendingUp size={13} style={{ color: accent }} /> 7 הימים האחרונים</span><span className="text-[11px] font-bold" style={{ color: accent }}>{total} אימונים</span></div>
      <svg viewBox="0 0 300 84" className="w-full">
        <defs><linearGradient id="hxsf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={accent} stopOpacity=".35" /><stop offset="1" stopColor={accent} stopOpacity="0" /></linearGradient></defs>
        <path d={`${path} L${pts[6][0]},70 L${pts[0][0]},70 Z`} fill="url(#hxsf)" />
        <path d={path} fill="none" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="600" style={{ "--len": 600, animation: "hbDraw 1.6s ease-out both", filter: `drop-shadow(0 0 5px ${accent})` }} />
        {pts.map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={days[i].n ? 4 : 2.5} fill={days[i].n ? accent : "#3f3f46"} /><text x={p[0]} y="82" textAnchor="middle" fontSize="9" fill="#71717a">{days[i].l}</text></g>)}
      </svg>
    </div>
  );
}

function HxDaily() {
  const key = hxDayKey();
  const [st, setSt] = useState(() => hxLoad("sayert_hx_day", {}));
  const day = st.k === key ? st : { k: key, water: 0, done: [], mood: null };
  const upd = (patch) => { const n = { ...day, ...patch }; setSt(n); hxSave("sayert_hx_day", n); };
  const [rip, setRip] = useState(null);
  const doneN = day.done.length;
  const score = Math.round(((day.water / 8) * 40 + (doneN / HX_MISSIONS.length) * 45 + (day.mood ? 15 : 0)));
  const toggle = (id, e) => {
    hxBuzz(12);
    const r = e.currentTarget.getBoundingClientRect(); setRip({ id, t: Date.now(), x: e.clientX - r.left, y: e.clientY - r.top });
    const on = day.done.includes(id); const nd = on ? day.done.filter((x) => x !== id) : [...day.done, id];
    upd({ done: nd });
    if (!on && nd.length === HX_MISSIONS.length) fxConfetti(["#10b981", "#fbbf24", "#22d3ee", "#a855f7"], { count: 36 });
  };
  const waterPct = day.water / 8;
  const moods = [["😫", "#ef4444"], ["😕", "#f97316"], ["😐", "#eab308"], ["🙂", "#22c55e"], ["🔥", "#10b981"]];
  return (
    <>
      <div className="hx-card p-4" style={{ animationDelay: "160ms" }}>
        <div className="absolute inset-[-60%] pointer-events-none" style={{ background: "conic-gradient(from 0deg, #10b981, transparent 25%, #22d3ee, transparent 55%, #a855f7, transparent 85%, #10b981)", opacity: 0.18, animation: "hxBorder 9s linear infinite" }} />
        <div className="absolute inset-[1.5px] rounded-[1.4rem] bg-[#07090a]" />
        <div className="relative">
          <div className="flex items-center justify-between mb-3"><span className="text-[13px] font-black text-white flex items-center gap-1.5"><Zap size={14} className="text-emerald-400" /> משימות היום</span><HubRing pct={Math.round((doneN / HX_MISSIONS.length) * 100)} hex="#10b981" size={38} label={`${doneN}/${HX_MISSIONS.length}`} /></div>
          <div className="space-y-2">
            {HX_MISSIONS.map(([id, t, em]) => { const on = day.done.includes(id); return (
              <button key={id} onClick={(e) => toggle(id, e)} className="relative w-full overflow-hidden flex items-center gap-3 rounded-xl p-2.5 text-right active:scale-[0.98] transition" style={{ background: on ? "#10b98118" : "#0b0b0c", boxShadow: `0 0 0 1px ${on ? "#10b98166" : "#27272a"}` }}>
                {rip?.id === id && <span key={rip.t} className="absolute rounded-full pointer-events-none" style={{ left: rip.x - 30, top: rip.y - 30, width: 60, height: 60, background: "#10b981", animation: "hxRipple .7s ease-out forwards" }} />}
                <span className="relative text-[20px]">{em}</span>
                <span className={`relative flex-1 text-[13px] font-bold ${on ? "text-zinc-500 line-through" : "text-zinc-100"}`}>{t}</span>
                <span className="relative w-6 h-6 rounded-full flex items-center justify-center" style={on ? { background: "#10b981", boxShadow: "0 0 12px #10b981" } : { boxShadow: "0 0 0 1.5px #3f3f46 inset" }}>{on && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" strokeDasharray="24" style={{ animation: "pgCheck .45s ease-out both" }} /></svg>}</span>
              </button>
            ); })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="hx-card p-3.5" style={{ boxShadow: "0 0 0 1px #38bdf833", animationDelay: "200ms" }}>
          <div className="text-[12px] font-black text-sky-300 flex items-center gap-1.5 mb-2"><Waves size={13} /> שתייה</div>
          <button onClick={() => { hxBuzz(8); upd({ water: (day.water + 1) % 9 }); }} className="relative w-full h-[92px] rounded-2xl overflow-hidden bg-black active:scale-95 transition" style={{ boxShadow: "0 0 0 1.5px #38bdf855" }} aria-label="הוסף כוס מים">
            <div className="absolute inset-x-0 bottom-0" style={{ height: `${waterPct * 100}%`, transition: "height .8s cubic-bezier(.34,1.3,.64,1)", background: "linear-gradient(180deg,#38bdf8,#0369a1)" }}>
              <svg className="absolute -top-2 left-0 w-[200%]" style={{ animation: "hxWave 3s linear infinite" }} viewBox="0 0 200 10" preserveAspectRatio="none" height="10"><path d="M0 5 Q 12.5 0 25 5 T 50 5 T 75 5 T 100 5 T 125 5 T 150 5 T 175 5 T 200 5 V10 H0Z" fill="#38bdf8" /></svg>
            </div>
            <div className="relative h-full flex flex-col items-center justify-center"><div className="text-[24px] font-black text-white" style={{ textShadow: "0 0 10px #000" }}>{day.water}<span className="text-[13px] text-sky-200">/8</span></div><div className="text-[10px] font-bold text-sky-100/90">לחץ להוספת כוס</div></div>
          </button>
        </div>
        <div className="hx-card p-3.5" style={{ boxShadow: "0 0 0 1px #a855f733", animationDelay: "240ms" }}>
          <div className="text-[12px] font-black text-purple-300 flex items-center gap-1.5 mb-2"><HeartPulse size={13} /> איך אתה מרגיש?</div>
          <div className="grid grid-cols-5 gap-1">
            {moods.map(([e, h], i) => <button key={i} onClick={() => { hxBuzz(8); upd({ mood: i + 1 }); }} aria-label={`מצב רוח ${i + 1}`} className="aspect-square rounded-xl text-[18px] flex items-center justify-center active:scale-90 transition" style={day.mood === i + 1 ? { background: `${h}33`, boxShadow: `0 0 0 1.5px ${h}, 0 0 14px ${h}88`, transform: "scale(1.15)" } : { background: "#0b0b0c", opacity: day.mood ? 0.45 : 1 }}>{e}</button>)}
          </div>
          <div className="text-[10.5px] text-zinc-500 mt-2.5 leading-snug">{day.mood ? ["יום קשה? אפשר אימון קל ולישון מוקדם.", "תתחיל בקטן, התנועה תעזור.", "יום רגיל, תעשה את המינימום.", "מצב טוב, תנצל את זה.", "אנרגיה גבוהה, יום מצוין לדחוף."][day.mood - 1] : "בחר כדי לקבל המלצה ליום"}</div>
        </div>
      </div>

      <div className="hx-card p-4 flex items-center gap-3.5" style={{ boxShadow: "0 0 0 1px #f59e0b33", animationDelay: "280ms" }}>
        <svg viewBox="0 0 120 70" className="w-[112px] shrink-0">
          <path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="#1f1f23" strokeWidth="10" strokeLinecap="round" />
          <path d="M10 62 A50 50 0 0 1 110 62" fill="none" stroke="url(#hxg)" strokeWidth="10" strokeLinecap="round" strokeDasharray="157" strokeDashoffset={157 - (157 * score) / 100} style={{ transition: "stroke-dashoffset 1s ease-out", filter: "drop-shadow(0 0 6px #f59e0b)" }} />
          <defs><linearGradient id="hxg"><stop offset="0" stopColor="#ef4444" /><stop offset=".5" stopColor="#f59e0b" /><stop offset="1" stopColor="#10b981" /></linearGradient></defs>
          <text x="60" y="58" textAnchor="middle" fontSize="22" fontWeight="900" fill="#fff">{score}</text>
        </svg>
        <div className="flex-1"><div className="text-[13px] font-black text-white">מד המוטיבציה היומי</div><div className="text-[11.5px] text-zinc-500 mt-1 leading-snug">נבנה ממים, משימות ומצב רוח. {score >= 80 ? "יום מצוין!" : score >= 40 ? "בדרך הנכונה." : "בוא נתחיל."}</div></div>
      </div>
    </>
  );
}

function HxCountdown({ profile, hex }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  if (!profile?.gibushDate) return null;
  const diff = new Date(`${profile.gibushDate}T00:00:00`).getTime() - now;
  if (diff <= 0) return null;
  const d = Math.floor(diff / 86400000), h = Math.floor(diff / 3600000) % 24, m = Math.floor(diff / 60000) % 60, s = Math.floor(diff / 1000) % 60;
  return (
    <div className="hx-card p-4" style={{ boxShadow: `0 0 0 1px ${hex}44, 0 0 30px -10px ${hex}`, animationDelay: "20ms" }}>
      <div className="text-[10px] font-black tracking-[0.25em] mb-2.5" style={{ color: hex }}>COUNTDOWN · {profile.gibushType || "גיבוש"}</div>
      <div className="grid grid-cols-4 gap-2" dir="ltr">
        {[[d, "ימים"], [h, "שעות"], [m, "דקות"], [s, "שניות"]].map(([v, l], i) => (
          <div key={l} className="rounded-xl py-2.5 text-center bg-black" style={{ boxShadow: `0 0 0 1px ${hex}33` }}>
            <div key={i === 3 ? s : "x"} className="text-[26px] font-black text-white leading-none tabular-nums" style={{ textShadow: `0 0 14px ${hex}`, animation: i === 3 ? "hxFlip .3s ease-out" : "hxFlicker 6s infinite" }}>{String(v).padStart(2, "0")}</div>
            <div className="text-[9.5px] font-bold mt-1.5" style={{ color: hex }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HxTargetUnit({ profile }) {
  const u = UNITS.find((x) => x.id === profile?.targetUnit);
  if (!u) return null;
  return (
    <div {...fxTilt(10)} className="hx-card p-4 flex items-center gap-4" style={{ ...fxTiltStyle, boxShadow: `0 0 0 1.5px ${u.hex}55, 0 14px 34px -16px ${u.hex}`, background: `linear-gradient(135deg, ${u.hex}22, #07090a 65%)`, animationDelay: "100ms" }}>
      <FxSpot radius="1.5rem" />
      <div className="relative w-[78px] h-[78px] shrink-0 rounded-full overflow-hidden" style={{ boxShadow: `0 0 0 2.5px ${u.hex}, 0 0 28px ${u.hex}99`, animation: "hbFloat 5s ease-in-out infinite" }}>{u.image ? <img src={u.image} alt="" className="w-full h-full object-cover" /> : <Shield className="m-5" style={{ color: u.hex }} />}</div>
      <div className="relative flex-1 min-w-0"><div className="text-[10px] font-black tracking-[0.22em]" style={{ color: u.hex }}>YOUR TARGET</div><div className="text-[20px] font-black text-white leading-tight">{u.name}</div><div className="text-[11.5px] text-zinc-500 mt-1">כל אימון מקרב אותך ליחידה הזו</div></div>
    </div>
  );
}

function HxDock({ items }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {items.map(([l, Ic, h, fn], i) => (
        <button key={l} onClick={() => { hxBuzz(8); fn?.(); }} className="hx-card py-3 flex flex-col items-center gap-1.5 active:scale-90 transition" style={{ boxShadow: `0 0 0 1px ${h}44`, background: `linear-gradient(160deg, ${h}22, #07090a 75%)`, animationDelay: `${i * 50}ms` }}>
          <Ic size={19} style={{ color: h, filter: `drop-shadow(0 0 5px ${h})` }} /><span className="text-[10.5px] font-black text-zinc-200">{l}</span>
        </button>
      ))}
    </div>
  );
}

function HomeBoost({ profile, personalLogs, accent, gibushHex, goToHub, goToFitness, goToPath, goToProfile }) {
  const logs = personalLogs || [];
  const streak = profile?.streakValue || 0;
  const dow = new Date().getDay();
  const tipI = Math.floor(Date.now() / 86400000) % PG_TIPS.length;
  return (
    <div className="space-y-3">
      <style>{HX_CSS}</style>
      <HxStars />
      <HxClockStrip accent={accent} />
      <HxCountdown profile={profile} hex={gibushHex} />
      <HxDock items={[["המסלול", Target, "#10b981", goToPath], ["מאגר", BookOpen, "#f59e0b", goToHub], ["מדדים", Activity, "#22d3ee", goToFitness], ["פרופיל", User, "#a855f7", goToProfile]]} />
      <HxTargetUnit profile={profile} />
    </div>
  );
}


function HomeTab({ warMode, goToWarChat, personalLogs, goToHub, goToFitness, goToPath, goToProfile, role, isIndividual, trainingContent, articles, profile, showToast, userId, networkId, requiresPayment, paymentStatus, isPremium, removePersonalLog, updateProfile, resetSignal, scrollToTop }) {
  const gibushDate = profile?.gibushDate ? new Date(`${profile.gibushDate}T06:00:00`) : null;
  const [timeLeft, setTimeLeft] = useState(() => (gibushDate ? formatCountdown(gibushDate - new Date()) : null));
  useEffect(() => {
    if (!gibushDate) { setTimeLeft(null); return; }
    setTimeLeft(formatCountdown(gibushDate - new Date()));
    const id = setInterval(() => setTimeLeft(formatCountdown(gibushDate - new Date())), 1000);
    return () => clearInterval(id);
  }, [profile?.gibushDate]);
  const [openWeek, setOpenWeek] = useState(0);
  const [nowTick, setNowTick] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNowTick(new Date()), 60000);
    return () => clearInterval(id);
  }, []);
  const dayPct = Math.round(((nowTick.getHours() * 60 + nowTick.getMinutes()) / 1440) * 100);
  const currentHour = nowTick.getHours();
  const timeAccent = currentHour < 6 ? "#6366f1" : currentHour < 12 ? "#f59e0b" : currentHour < 17 ? "#38bdf8" : currentHour < 21 ? "#f97316" : "#a855f7";
  const TimeIcon = currentHour < 6 ? Moon : currentHour < 18 ? Sun : Moon;
  const [tilt, setTilt] = useState(null);

  const [homeView, setHomeView] = useState("main");
  useHomeScrollParallax();
  useEffect(() => { scrollToTop?.(); }, [homeView]);
  useEffect(() => { if (resetSignal) setHomeView("main"); }, [resetSignal]);
  const [activeBank, setActiveBank] = useState(null);
  const [expandedGroups, setExpandedGroups] = useState({ "כושר קרבי": true, "כושר רגיל": true });
  const [magerSearch, setMagerSearch] = useState("");
  const [magerOnlyWithContent, setMagerOnlyWithContent] = useState(false);
  const [magerFavCategories, setMagerFavCategories] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_mager_fav_categories") || "[]"); } catch (e) { return []; }
  });
  const [magerRecentCategories, setMagerRecentCategories] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_mager_recent_categories") || "[]"); } catch (e) { return []; }
  });
  const [todaySpotOverride, setTodaySpotOverride] = useState(null);
  const [aiRecommendation, setAiRecommendation] = useState(null);
  const [magerCompactView, setMagerCompactView] = useState(false);
  const [lastCompletedUndo, setLastCompletedUndo] = useState(null);
  const [showAiWhyModal, setShowAiWhyModal] = useState(null);
  const [aiWhyText, setAiWhyText] = useState("");
  const [loadingAiWhy, setLoadingAiWhy] = useState(false);
  async function askAiWhyImportant(bank) {
    setShowAiWhyModal(bank);
    setAiWhyText("");
    setLoadingAiWhy(true);
    try {
      const sys = "אתה מאמן כושר קרבי לבני נוער בהכנה לגיוס. הסבר בקצרה (2-3 משפטים) למה קטגוריית האימון הזו חשובה, ואיך היא עוזרת בגיבושים ובשירות קרבי. תשובה ישירה בלבד, בלי הקדמות.";
      const reply = await aiChat(sys, `למה חשוב להתאמן על "${bank.title}"?`);
      setAiWhyText(reply);
    } catch (e) {
      setAiWhyText("לא הצלחתי לקבל תשובה כרגע.");
    } finally {
      setLoadingAiWhy(false);
    }
  }
  const [loadingAiRecommendation, setLoadingAiRecommendation] = useState(false);
  async function getAiRecommendation() {
    setLoadingAiRecommendation(true);
    try {
      const allWorkouts = (trainingContent || []).filter((t) => t.title !== "עקרונות ומטרות");
      const doneList = allWorkouts.filter((w) => completedWorkoutIds.includes(w.id)).map((w) => `${w.title} (${w.subcategory})`).join(", ") || "עדיין לא סימן שום אימון כבוצע";
      const availableList = TRAINING_BANK.map((b) => b.title).join(", ");
      const sys = `אתה מאמן כושר קרבי. תבחר עבור המתאמן קטגוריית אימון אחת בדיוק מתוך הרשימה הבאה, ותסביר בקצרה (משפט אחד) למה זו הבחירה הנכונה עכשיו, בהתחשב במה שכבר בוצע. קטגוריות זמינות: ${availableList}. החזר אך ורק JSON: {"category": "שם הקטגוריה המדויק מהרשימה", "reason": "משפט קצר"}`;
      const reply = await aiChat(sys, `מה שכבר בוצע: ${doneList}. מה מומלץ עכשיו?`);
      const match = reply.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : null;
      if (parsed?.category) {
        const bank = TRAINING_BANK.find((b) => b.title === parsed.category);
        setAiRecommendation({ bank, reason: parsed.reason });
      }
    } catch (e) {
      showToast?.("לא הצלחתי לקבל המלצה כרגע", "error");
    } finally {
      setLoadingAiRecommendation(false);
    }
  }
  function toggleMagerFavorite(id, e) {
    e?.stopPropagation();
    setMagerFavCategories((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("sayert_mager_fav_categories", JSON.stringify(next)); } catch (err) {}
      return next;
    });
  }
  // Jump straight to a specific workout: open its category, expand the workout and scroll to it.
  function openWorkoutDirect(w) {
    const b = TRAINING_BANK.find((x) => x.id === w.subcategory) || { id: w.subcategory, title: w.subcategory };
    openMagerCategory(b);
    setOpenWorkoutId(w.id);
    try { trackRecentWorkout(w.id); } catch (e) {}
    let tries = 0;
    const t = setInterval(() => {
      const el = document.getElementById(`workout-${w.id}`);
      if (el || ++tries > 25) { clearInterval(t); el?.scrollIntoView({ behavior: "smooth", block: "center" }); }
    }, 120);
  }
  function openMagerCategory(b) {
    setActiveBank(b);
    setHomeView("bank_detail");
    setMagerRecentCategories((prev) => {
      const next = [b.id, ...prev.filter((x) => x !== b.id)].slice(0, 6);
      try { localStorage.setItem("sayert_mager_recent_categories", JSON.stringify(next)); } catch (err) {}
      return next;
    });
  }
  const [bankSearch, setBankSearch] = useState("");
  const [bankDifficultyFilter, setBankDifficultyFilter] = useState("all");
  const [bankSplitFilter, setBankSplitFilter] = useState("all"); // workout-type filter (PPL/U-L/Arnold/etc), for categories that tag it
  const [bankSort, setBankSort] = useState("default"); // 'default' | 'easiest' | 'hardest' | 'newest'
  const [bankAllExpanded, setBankAllExpanded] = useState(false);
  const [completedWorkoutIds, setCompletedWorkoutIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_completed_workouts") || "[]"); } catch (e) { return []; }
  });
  const [favoriteWorkoutIds, setFavoriteWorkoutIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_fav_workouts") || "[]"); } catch (e) { return []; }
  });
  const [recentWorkoutIds, setRecentWorkoutIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_recent_workouts") || "[]"); } catch (e) { return []; }
  });
  const [workoutNotes, setWorkoutNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_workout_notes") || "{}"); } catch (e) { return {}; }
  });
  const [showBankScrollTop, setShowBankScrollTop] = useState(false);
  function toggleWorkoutCompleted(id, e) {
    e?.stopPropagation();
    setCompletedWorkoutIds((prev) => {
      const wasCompleted = prev.includes(id);
      const next = wasCompleted ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("sayert_completed_workouts", JSON.stringify(next)); } catch (err) {}
      if (!wasCompleted) {
        setLastCompletedUndo(id);
        setTimeout(() => setLastCompletedUndo((cur) => (cur === id ? null : cur)), 4000);
      }
      return next;
    });
  }
  function toggleWorkoutFavorite(id, e) {
    e?.stopPropagation();
    setFavoriteWorkoutIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("sayert_fav_workouts", JSON.stringify(next)); } catch (err) {}
      return next;
    });
  }
  function trackRecentWorkout(id) {
    setRecentWorkoutIds((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, 5);
      try { localStorage.setItem("sayert_recent_workouts", JSON.stringify(next)); } catch (err) {}
      return next;
    });
  }
  function saveWorkoutNote(id, text) {
    setWorkoutNotes((prev) => {
      const next = { ...prev, [id]: text };
      try { localStorage.setItem("sayert_workout_notes", JSON.stringify(next)); } catch (err) {}
      return next;
    });
  }
  const [openWorkoutId, setOpenWorkoutId] = useState(null);
  const todayKey = toKey(new Date());

  // ---- Streak gauge: +2/day if active on consecutive days, -2 per missed day ----
  useEffect(() => {
    if (!profile || !updateProfile) return;
    const last = profile.streakLastDate;
    if (last === todayKey) return; // already checked in today
    let next = profile.streakValue || 0;
    if (last) {
      const gapDays = Math.round((new Date(todayKey) - new Date(last)) / 86400000);
      if (gapDays === 1) next = Math.min(100, next + 2);
      else if (gapDays > 1) next = Math.max(0, next - 2 * (gapDays - 1));
    }
    updateProfile({ streakValue: next, streakLastDate: todayKey });
  }, [profile?.streakLastDate]);
  const streakValue = profile?.streakValue || 0;

  // ---- Load gauge: based on how many trainings (personal + official) happened this week ----
  function weekStart(d) {
    const dt = new Date(d);
    dt.setDate(dt.getDate() - dt.getDay()); // Sunday start
    dt.setHours(0, 0, 0, 0);
    return dt;
  }
  const thisWeekStartKey = toKey(weekStart(new Date()));
  const trainingsThisWeek = useMemo(() => {
    return (personalLogs || []).filter((e) => e.date >= thisWeekStartKey && e.date <= todayKey).length;
  }, [personalLogs, thisWeekStartKey, todayKey]);

  const track = profile?.gibushDate ? "gibush" : profile?.level === "מתחיל" ? "beginner" : profile?.level === "מתקדם" ? "advanced" : "draft";
  const LOAD_TABLE = {
    beginner: { 0: 0, 1: 25, 2: 60, 3: 80, 4: 95, 5: 100 },
    advanced: { 0: 0, 1: 25, 2: 40, 3: 65, 4: 80, 5: 92 },
    gibush: { 0: 0, 1: 25, 2: 35, 3: 60, 4: 77, 5: 90 },
    draft: { 0: 0, 1: 25, 2: 40, 3: 60, 4: 80, 5: 94 },
  };
  const loadTable = LOAD_TABLE[track];
  const loadValue = loadTable[Math.min(trainingsThisWeek, 5)];

  // ---- Individual-account metrics: replace the team-only attendance gauge with two
  // metrics that make sense without a team - monthly volume and this week's completion. ----
  const thisMonthKey = todayKey.slice(0, 7);
  const trainingsThisMonth = useMemo(() => (personalLogs || []).filter((e) => e.date?.startsWith(thisMonthKey)).length, [personalLogs, thisMonthKey]);
  const daysIntoWeekSoFar = new Date().getDay() + 1; // Sunday=0 -> 1 day in, etc.
  const daysWithTrainingThisWeek = useMemo(() => {
    const uniqueDates = new Set((personalLogs || []).filter((e) => e.date >= thisWeekStartKey && e.date <= todayKey).map((e) => e.date));
    return uniqueDates.size;
  }, [personalLogs, thisWeekStartKey, todayKey]);
  const weekCompletionValue = Math.min(100, Math.round((daysWithTrainingThisWeek / Math.max(1, daysIntoWeekSoFar)) * 100));
  const monthlyVolumeValue = Math.min(100, trainingsThisMonth * 8); // ~12-13 sessions/month reaches 100

  const gibushHex = (GIBUSH_TYPE_COLORS[profile?.gibushType] || {}).hex || "#10b981";

  // ---- Siren notification system: tracks which article items the
  // user has already "seen" via this specific notification list (independent of
  // whether they separately read them in the Hub). New items accumulate until
  // individually tapped, exactly like an unread-message inbox. ----
  const [sirenSeenIds, setSirenSeenIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_siren_seen_ids") || "[]"); } catch (e) { return []; }
  });
  const [sirenOpen, setSirenOpen] = useState(false);
  const sirenNotifications = useMemo(() => {
    const seenSet = new Set(sirenSeenIds);
    const fromArticles = (articles || []).map((a) => ({ kind: "article", id: `a_${a.id}`, refId: a.id, title: a.title, createdAt: a.createdAt }));
    return fromArticles
      .filter((n) => n.createdAt && !seenSet.has(n.id))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [articles, sirenSeenIds]);
  function markSirenSeen(id) {
    setSirenSeenIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try { localStorage.setItem("sayert_siren_seen_ids", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }
  function openSirenNotification(n) {
    markSirenSeen(n.id);
    setSirenOpen(false);
    goToHub?.();
  }



  if (homeView === "bank_detail" && activeBank) {
    function parseWorkoutLevel(body) {
      const line = (body || "").split("\n").find((l) => l.trim().startsWith("LEVEL|"));
      return line ? line.trim().slice(6) : null;
    }
    function parseWorkoutSplit(body) {
      const line = (body || "").split("\n").find((l) => l.trim().startsWith("SPLIT|"));
      return line ? line.trim().slice(6) : null;
    }
    const rawItems = trainingContent
      .filter((t) => t.subcategory === activeBank.id)
      .sort((a, b) => {
        if (a.title === "עקרונות ומטרות") return -1;
        if (b.title === "עקרונות ומטרות") return 1;
        return new Date(a.createdAt) - new Date(b.createdAt);
      });
    let allItems = [...rawItems];
    if (bankSort === "newest") {
      allItems = [...rawItems].sort((a, b) => (a.title === "עקרונות ומטרות" ? -1 : b.title === "עקרונות ומטרות" ? 1 : new Date(b.createdAt) - new Date(a.createdAt)));
    } else if (bankSort === "easiest" || bankSort === "hardest") {
      const order = Object.keys(WORKOUT_LEVEL_STYLES);
      allItems = [...rawItems].sort((a, b) => {
        if (a.title === "עקרונות ומטרות") return -1;
        if (b.title === "עקרונות ומטרות") return 1;
        const ai = order.indexOf(parseWorkoutLevel(a.body)), bi = order.indexOf(parseWorkoutLevel(b.body));
        return bankSort === "easiest" ? ai - bi : bi - ai;
      });
    }
    let items = bankSearch.trim()
      ? allItems.filter((it) => it.title.toLowerCase().includes(bankSearch.trim().toLowerCase()) || it.title === "עקרונות ומטרות")
      : allItems;
    if (bankDifficultyFilter !== "all") {
      items = items.filter((it) => it.title === "עקרונות ומטרות" || it.difficulty === bankDifficultyFilter || parseWorkoutLevel(it.body) === bankDifficultyFilter);
    }
    if (bankSplitFilter !== "all") {
      items = items.filter((it) => it.title === "עקרונות ומטרות" || parseWorkoutSplit(it.body) === bankSplitFilter);
    }
    const hex = TRAINING_BANK_HEX[activeBank.id] || "#10b981";
    const splitCounts = allItems.reduce((acc, it) => {
      const sp = parseWorkoutSplit(it.body);
      if (sp) acc[sp] = (acc[sp] || 0) + 1;
      return acc;
    }, {});
    const diffCounts = allItems.reduce((acc, it) => {
      const d = it.difficulty || parseWorkoutLevel(it.body);
      if (d) acc[d] = (acc[d] || 0) + 1;
      return acc;
    }, {});
    const realItems = allItems.filter((it) => it.title !== "עקרונות ומטרות");
    const completedCount = realItems.filter((it) => completedWorkoutIds.includes(it.id)).length;
    const nextRecommended = realItems.find((it) => !completedWorkoutIds.includes(it.id));

    return (
      <div className="fx-root p-4 relative fx-stagger" onPointerDown={(e) => fxTouchRing(e, hex)}>
        <FxStyles />
        <FxAmbience hex={hex} hex2="#a855f7" hex3="#38bdf8" icons={[Dumbbell, Flame, Trophy]} particles={9} />
        <FxScrollBar hex={hex} />
        <style>{`
          @keyframes bankCountUp { from { opacity: 0.4; } to { opacity: 1; } }
          @keyframes bankItemFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes heroPulse { 0%, 100% { transform: scale(1); opacity: 0.3; } 50% { transform: scale(1.25); opacity: 0.45; } }
        `}</style>
        <button onClick={() => { setHomeView("main"); setBankSearch(""); setOpenWorkoutId(null); }} className="flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 text-base font-bold mb-4">
          <ChevronRight size={16} /> חזרה לבית
        </button>

        <WkCategoryCover items={realItems} hex={hex} completed={completedCount} title={activeBank.title} />

        <div {...fxTilt(5)} className="relative rounded-3xl overflow-hidden p-5 mb-4 tech-grid" style={{ ...fxTiltStyle, background: `radial-gradient(ellipse 130% 90% at 25% -15%, ${hex}35, transparent 65%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${hex}40 inset` }}>
          <div className="absolute -right-8 -top-10 w-40 h-40 rounded-full blur-3xl opacity-30" style={{ backgroundColor: hex, animation: "heroPulse 4s ease-in-out infinite" }} />
          <FxFrame hex={hex} hex2="#a855f7" radius="1.5rem" />
          <HudCorners hex={hex} corners={2} inset={10} />
          <FxSpot radius="1.5rem" />
          {Object.keys(diffCounts).length > 0 && (
            <div className="relative flex items-center gap-1.5 mt-4 flex-wrap">
              <button onClick={() => setBankDifficultyFilter("all")} className="text-[11px] font-bold rounded-full px-2.5 py-1 border transition" style={bankDifficultyFilter === "all" ? { backgroundColor: `${hex}25`, borderColor: hex, color: hex } : { borderColor: "#3f3f46", color: "#71717a" }}>
                הכל
              </button>
              {Object.keys(diffCounts).map((d) => {
                const dHex = DIFFICULTY_STYLE[d]?.hex || WORKOUT_LEVEL_STYLES[d]?.hex || hex;
                const active = bankDifficultyFilter === d;
                return (
                  <button key={d} onClick={() => setBankDifficultyFilter(d)} className="text-[11px] font-bold rounded-full px-2.5 py-1 flex items-center gap-1 border transition" style={active ? { backgroundColor: `${dHex}25`, borderColor: dHex, color: dHex } : { borderColor: "#3f3f46", color: "#a1a1aa" }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: dHex }} /> {d} · {diffCounts[d]}
                  </button>
                );
              })}
            </div>
          )}
          {Object.keys(splitCounts).length > 1 && (
            <div className="relative flex items-center gap-1.5 mt-2.5 flex-wrap">
              <span className="text-[10px] font-bold text-zinc-600 flex items-center gap-1 shrink-0"><Compass size={10} /> סוג פיצול:</span>
              <button onClick={() => setBankSplitFilter("all")} className="text-[11px] font-bold rounded-full px-2.5 py-1 border transition" style={bankSplitFilter === "all" ? { backgroundColor: `${hex}25`, borderColor: hex, color: hex } : { borderColor: "#3f3f46", color: "#71717a" }}>
                הכל
              </button>
              {Object.keys(splitCounts).map((sp) => {
                const st = SPLIT_TYPE_STYLES[sp] || { hex: "#a855f7", icon: Dumbbell };
                const active = bankSplitFilter === sp;
                return (
                  <button key={sp} onClick={() => setBankSplitFilter(sp)} className="text-[11px] font-bold rounded-full px-2.5 py-1 flex items-center gap-1 border transition" style={active ? { backgroundColor: `${st.hex}25`, borderColor: st.hex, color: st.hex } : { borderColor: "#3f3f46", color: "#a1a1aa" }}>
                    <st.icon size={10} /> {sp} · {splitCounts[sp]}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {nextRecommended && !bankSearch.trim() && bankDifficultyFilter === "all" && (
          <button
            onClick={() => { setOpenWorkoutId(nextRecommended.id); trackRecentWorkout(nextRecommended.id); document.getElementById(`workout-${nextRecommended.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); }}
            className="relative w-full text-right rounded-2xl p-3.5 mb-3.5 flex items-center gap-3"
            style={{ background: `linear-gradient(120deg, ${hex}22, transparent 75%), var(--card-base-alt)`, boxShadow: `0 0 0 1.5px ${hex}45 inset` }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${hex}25` }}>
              <Zap size={16} style={{ color: hex }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold uppercase" style={{ color: hex }}>מומלץ לך עכשיו</div>
              <div className="text-[13px] font-black text-zinc-100 truncate">{nextRecommended.title}</div>
            </div>
            <ChevronLeft size={15} style={{ color: hex }} className="shrink-0" />
          </button>
        )}

        {recentWorkoutIds.length > 0 && !bankSearch.trim() && (
          <div className="flex gap-1.5 overflow-x-auto pb-1 mb-3.5" style={{ scrollbarWidth: "none" }}>
            {recentWorkoutIds.map((rid) => {
              const w = allItems.find((x) => x.id === rid);
              if (!w) return null;
              return (
                <button key={rid} onClick={() => { setOpenWorkoutId(rid); document.getElementById(`workout-${rid}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); }} className="shrink-0 flex items-center gap-1.5 rounded-full pl-3 pr-2 py-1.5 border" style={{ borderColor: `${hex}45`, backgroundColor: `${hex}10` }}>
                  <Clock size={10} style={{ color: hex }} />
                  <span className="text-[11px] font-bold max-w-[100px] truncate" style={{ color: hex }}>{w.title}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-2 mb-3.5">
          {allItems.length > 6 && (
            <div className="relative flex-1">
              <input
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
                placeholder={`חיפוש בתוך ${allItems.length} אימונים...`}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pr-9 pl-8 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300"
              />
              <Compass size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
              {bankSearch && (
                <button aria-label="סגור" onClick={() => setBankSearch("")} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300"><X size={14} /></button>
              )}
            </div>
          )}
          <button aria-label="הרחב" onClick={() => setBankSort((s) => (s === "default" ? "easiest" : s === "easiest" ? "hardest" : s === "hardest" ? "newest" : "default"))} className="shrink-0 w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-400">
            <ChevronDown size={15} />
          </button>
          <button aria-label="הרחב" onClick={() => setBankAllExpanded((s) => !s)} className="shrink-0 w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-400">
            {bankAllExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>
        {bankSort !== "default" && (
          <div className="text-[11px] text-zinc-500 -mt-2.5 mb-3">ממוין: {bankSort === "easiest" ? "מהקל לקשה" : bankSort === "hardest" ? "מהקשה לקל" : "החדש ביותר"}</div>
        )}

        {items.length === 0 ? (
          <div className="text-center py-12 text-sm text-zinc-600 bg-zinc-950 border border-zinc-800 rounded-xl">
            {allItems.length === 0 ? "אין עדיין תוכן כאן - יתווסף בהמשך" : "אין תוצאות לחיפוש"}
          </div>
        ) : (
          <>
            {items.filter((it) => it.title === "עקרונות ומטרות").map((it) => (
              <Card key={it.id} className="p-4 border-2 border-red-500/30 bg-red-500/[0.04] mb-3">
                <div className="flex items-center gap-1.5 text-red-400 font-black text-lg mb-2"><Flame size={18} /> {it.title}</div>
                <WorkoutTable body={it.body} />
              </Card>
            ))}
            <WkCollection
              items={items.filter((it) => it.title !== "עקרונות ומטרות")}
              hex={hex}
              allCount={realItems.length}
              completedIds={completedWorkoutIds}
              favoriteIds={favoriteWorkoutIds}
              isNewFn={(it) => Date.now() - new Date(it.createdAt).getTime() < 7 * 86400000}
              onOpen={(it) => { setOpenWorkoutId(it.id); trackRecentWorkout(it.id); setTimeout(() => document.getElementById(`workout-${it.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120); }}
              renderCard={(it, idx) => (
                <WorkoutCard
                  key={it.id}
                  it={it}
                  index={idx}
                  isOpen={bankAllExpanded || openWorkoutId === it.id}
                  onToggle={() => { const next = openWorkoutId === it.id ? null : it.id; setOpenWorkoutId(next); if (next) trackRecentWorkout(it.id); }}
                  isCompleted={completedWorkoutIds.includes(it.id)}
                  onToggleCompleted={(e) => toggleWorkoutCompleted(it.id, e)}
                  isFavorite={favoriteWorkoutIds.includes(it.id)}
                  onToggleFavorite={(e) => toggleWorkoutFavorite(it.id, e)}
                  isNew={Date.now() - new Date(it.createdAt).getTime() < 7 * 86400000}
                  note={workoutNotes[it.id] || ""}
                  onSaveNote={(text) => saveWorkoutNote(it.id, text)}
                />
              )}
            />
          </>
        )}
      </div>
    );
  }

  return (
    <>
    <FxStyles />
    <HomeAmbience accent={timeAccent} hex={gibushHex} violet="#a855f7" />
    <div className="hm-root p-4 space-y-4 relative" onPointerDown={(e) => spawnTouchRing(e, timeAccent)}>
      <div className="fixed top-0 right-0 left-0 h-[3px] z-40 pointer-events-none" style={{ maxWidth: "var(--app-max-width)", marginInline: "auto" }}>
        <div className="h-full bg-zinc-900/50">
          <div className="h-full transition-all duration-1000" style={{ width: `${dayPct}%`, background: `linear-gradient(90deg, ${timeAccent}, ${timeAccent}aa)`, boxShadow: `0 0 6px ${timeAccent}` }} />
        </div>
      </div>
      <style>{`
        @keyframes flameFlicker {
          0%, 100% { transform: scaleY(1) rotate(-2deg); }
          50% { transform: scaleY(1.15) rotate(2deg); }
        }
        @keyframes dustDrift {
          0% { transform: translate(0, 0); opacity: 0; }
          10% { opacity: 0.3; }
          90% { opacity: 0.3; }
          100% { transform: translate(-20px, -40px); opacity: 0; }
        }
        @keyframes titleUnderline {
          0%, 100% { opacity: 0.3; width: 24px; }
          50% { opacity: 0.9; width: 40px; }
        }
        @keyframes shimmerSlide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
      <div className="relative rounded-3xl overflow-hidden p-5 mb-1" style={{ background: `radial-gradient(ellipse 130% 100% at 30% -20%, ${gibushHex}35, transparent 65%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${gibushHex}30 inset` }}>
        <div className="absolute -right-10 -top-16 w-56 h-56 rounded-full blur-3xl opacity-30" style={{ backgroundColor: gibushHex, animation: "heroPulse 4s ease-in-out infinite" }} />
        <div className="absolute -left-8 bottom-0 w-32 h-32 rounded-full blur-2xl opacity-20" style={{ backgroundColor: gibushHex }} />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                width: 2 + (i % 3), height: 2 + (i % 3),
                left: `${(i * 37 + 10) % 95}%`, top: `${(i * 61 + 5) % 90}%`,
                backgroundColor: gibushHex, opacity: 0.4,
                animation: `constellationFloat ${5 + (i % 4)}s ease-in-out ${i * 0.5}s infinite`,
              }}
            />
          ))}
        </div>
        <style>{`
          @keyframes heroPulse {
            0%, 100% { transform: scale(1); opacity: 0.3; }
            50% { transform: scale(1.25); opacity: 0.45; }
          }
          @keyframes constellationFloat {
            0%, 100% { transform: translate(0, 0); opacity: 0.2; }
            50% { transform: translate(6px, -10px); opacity: 0.6; }
          }
          @keyframes auraSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
        <HeroFx hex={gibushHex} hex2={isIndividual ? "#a855f7" : timeAccent} />
        <div className="relative flex items-center justify-between">
          <div>
            {isIndividual && (
          <>
            <Crosshair size={140} className="absolute -left-6 -bottom-8 text-violet-500 opacity-[0.06] pointer-events-none rotate-12" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(115deg, rgba(168,85,247,0.06), transparent 55%)" }} />
          </>
        )}
        <div className="flex items-center gap-1.5 mb-1">
              <div className="text-[11px] font-bold tracking-wide uppercase" style={{ color: gibushHex }}>SayertTracking</div>
              <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: `${timeAccent}25` }}>
                <TimeIcon size={9} style={{ color: timeAccent }} />
              </div>
              {isIndividual && (
                <span className="flex items-center gap-1 rounded-full bg-violet-500/15 border border-violet-500/40 text-violet-400 text-[9px] font-black px-1.5 py-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" style={{ animation: "newBadgePulse 1.8s ease-in-out infinite" }} />
                  AI פעיל
                </span>
              )}
            </div>
            <div className="hm-shine text-[26px] font-black text-zinc-50 leading-tight" style={{ "--hm-accent": timeAccent }}>{greetingByHour()}{profile?.fullName ? `, ${profile.fullName.split(" ")[0]}` : ""} 💪</div>
            <div className="text-[13px] text-zinc-400 mt-1">{new Date().toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" })}</div>
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              {profile?.targetUnitName && (
                <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black" style={{ backgroundColor: `${gibushHex}1f`, color: gibushHex, boxShadow: `0 0 0 1px ${gibushHex}40 inset` }}><Target size={10} /> {profile.targetUnitName}</span>
              )}
              {profile?.level && (
                <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black bg-zinc-800/70 text-zinc-300"><Activity size={10} /> {profile.level}</span>
              )}
              <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black" style={{ backgroundColor: `${timeAccent}1f`, color: timeAccent, boxShadow: `0 0 0 1px ${timeAccent}40 inset` }}><TimeIcon size={10} /> {currentHour < 6 ? "שעת לילה" : currentHour < 12 ? "בוקר" : currentHour < 17 ? "צהריים" : currentHour < 21 ? "ערב" : "לילה"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSirenOpen(true)}
              className="relative w-12 h-12 rounded-full flex items-center justify-center active:scale-90 transition"
              style={sirenNotifications.length > 0 ? { backgroundColor: "#ef444422", boxShadow: "0 0 0 1.5px #ef444460" } : { backgroundColor: "rgba(0,0,0,0.4)", boxShadow: "0 0 0 1px #3f3f46" }}
            >
              <Siren size={22} className={sirenNotifications.length > 0 ? "text-red-400" : "text-zinc-500"} style={sirenNotifications.length > 0 ? { animation: "flameFlicker 1s ease-in-out infinite" } : undefined} />
              {sirenNotifications.length > 0 && (
                <span className="absolute -top-1 -left-1 min-w-[19px] h-[19px] px-1 rounded-full bg-red-500 text-white text-[11px] font-black flex items-center justify-center" style={{ animation: "newBadgePulse 1.8s ease-in-out infinite", boxShadow: "0 0 0 2px #000" }}>
                  {sirenNotifications.length > 9 ? "9+" : sirenNotifications.length}
                </span>
              )}
            </button>
            <button onClick={goToProfile} className="relative w-16 h-16 shrink-0 active:scale-90 transition flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full" style={{ animation: "auraSpin 12s linear infinite" }}>
                <circle cx="32" cy="32" r="30" fill="none" stroke={isIndividual ? "#a855f7" : gibushHex} strokeWidth="1.5" opacity="0.35" />
                <circle cx="32" cy="32" r="30" fill="none" stroke={isIndividual ? "#a855f7" : gibushHex} strokeWidth="1.5" strokeDasharray="18 170" strokeLinecap="round" opacity="0.9" />
              </svg>
              <span aria-hidden="true" className="absolute inset-0 rounded-full pointer-events-none" style={{ boxShadow: `0 0 0 1.5px ${isIndividual ? "#a855f7" : gibushHex}`, animation: "hmHalo 3s ease-in-out infinite" }} />
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ animation: "hmOrbit 5s linear infinite" }}>
                <span className="absolute left-1/2 -top-[3px] w-1.5 h-1.5 rounded-full -translate-x-1/2" style={{ backgroundColor: isIndividual ? "#c084fc" : gibushHex, boxShadow: `0 0 8px 2px ${isIndividual ? "#a855f7" : gibushHex}` }} />
              </div>
              <div className="relative w-14 h-14 rounded-full flex items-center justify-center glow-pulse overflow-hidden" style={{ background: `linear-gradient(135deg, ${gibushHex}, ${gibushHex}99)`, ...glowVars(gibushHex) }}>
                {profile?.photoUrl ? (
                  <img src={profile.photoUrl} alt="" className="w-full h-full object-cover rounded-full" />
                ) : (
                  <span className="text-xl font-black text-black leading-none">{(profile?.fullName || "?").trim().charAt(0) || "?"}</span>
                )}
              </div>
              {isIndividual && (
                <div className="absolute -bottom-0.5 -left-0.5 w-6 h-6 rounded-full bg-violet-500 border-2 border-black flex items-center justify-center" style={{ boxShadow: "0 0 8px 1px #a855f770" }}>
                  <Crosshair size={11} className="text-white" />
                </div>
              )}
            </button>
          </div>
        </div>

        <DayTrack pct={dayPct} accent={timeAccent} Icon={TimeIcon} />

        {isIndividual && (
          <button onClick={() => goToPath?.()} className="relative w-full mt-3.5 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5" style={{ background: "rgba(168,85,247,0.12)", boxShadow: "0 0 0 1.5px #a855f745 inset" }}>
            <Crosshair size={14} className="text-violet-400 shrink-0" />
            <span className="text-[12px] font-bold text-violet-200 flex-1 text-right">המסלול שלך פעיל - AI בונה ומעדכן אותו</span>
            <ChevronLeft size={13} className="text-violet-400/60 shrink-0" />
          </button>
        )}

        {sirenOpen && (
          <div className="fixed inset-0 z-50 bg-black overflow-y-auto" dir="rtl">
            <div className="sticky top-0 z-10 bg-black/90 backdrop-blur border-b border-zinc-800 px-4 pt-5 pb-4">
              <div className="flex items-center justify-between">
                <button onClick={() => setSirenOpen(false)} className="flex items-center gap-1.5 text-zinc-400 hover:text-red-400 text-sm font-bold">
                  <ChevronRight size={16} /> חזרה
                </button>
                <div className="flex items-center gap-2">
                  <Siren size={18} className="text-red-400" />
                  <span className="text-base font-black text-zinc-100">התראות</span>
                </div>
              </div>
            </div>

            <div className="p-4">
              {sirenNotifications.length === 0 ? (
                <div className="flex flex-col items-center text-center py-16">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center mb-3">
                    <Siren size={24} className="text-zinc-700" />
                  </div>
                  <div className="text-[15px] font-bold text-zinc-400">אין התראות חדשות</div>
                  <div className="text-[13px] text-zinc-600 mt-1">כשיעלה תוכן ערכי או כתבה חדשה, תראו אותם כאן</div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {sirenNotifications.map((n) => (
                    <button key={n.id} onClick={() => openSirenNotification(n)} className="relative w-full text-right rounded-2xl overflow-hidden p-4 flex items-center gap-3 active:scale-[0.98] transition" style={{ background: "linear-gradient(120deg, #f59e0b1f, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #f59e0b40 inset" }}>
                      <div className="w-11 h-11 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
                        {n.kind === "article" ? <Newspaper size={19} className="text-amber-400" /> : <Star size={19} className="text-amber-400" fill="#f59e0b" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-bold text-amber-500/70 uppercase tracking-wide mb-0.5">{n.kind === "article" ? "עיתון הטיפים" : "תוכן ערכי"}</div>
                        <div className="text-[15px] font-black text-zinc-100 leading-tight">{n.title}</div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" style={{ boxShadow: "0 0 6px #ef4444" }} />
                      <ChevronLeft size={16} className="text-amber-500/60 shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {(() => {
          const overall = Math.round((streakValue + loadValue + weekCompletionValue + monthlyVolumeValue) / 4);
          const rank = overall >= 85 ? { label: "עילית", hex: "#f59e0b" } : overall >= 65 ? { label: "מתקדם", hex: "#a78bfa" } : overall >= 40 ? { label: "מתפתח", hex: "#38bdf8" } : { label: "בהתחלה", hex: "#10b981" };
          return (
            <div className="relative flex items-center gap-1.5 mt-3.5">
              <span className="text-[11px] font-black rounded-full px-3 py-1 flex items-center gap-1" style={{ backgroundColor: `${rank.hex}20`, color: rank.hex, boxShadow: `0 0 10px ${rank.hex}30` }}>
                <Star size={10} fill={rank.hex} /> דרגה: {rank.label}
              </span>
            </div>
          );
        })()}
      </div>


      <HomeBoost profile={profile} personalLogs={personalLogs} accent={timeAccent} gibushHex={gibushHex} goToHub={goToHub} goToFitness={goToFitness} goToPath={goToPath} goToProfile={goToProfile} />

      <HomeDivider hex={gibushHex} />

      <HomeDivider hex={gibushHex} />



      <Card className="p-5 relative overflow-hidden border-none" style={{ background: `linear-gradient(160deg, ${gibushHex}15, transparent 50%), var(--card-base)` }}>
        <div className="absolute -left-10 -top-10 w-40 h-40 rounded-full blur-3xl" style={{ backgroundColor: `${gibushHex}20` }} />
        <SectionTitle icon={Clock} tone="amber">{profile?.gibushType ? `ספירה לאחור ל${profile.gibushType}` : "ספירה לאחור לגיבוש הקרוב"}</SectionTitle>
        {timeLeft ? (
          <div className="grid grid-cols-4 gap-2.5 text-center relative">
            {[["ימים", timeLeft.d], ["שעות", timeLeft.h], ["דק׳", timeLeft.m], ["שנ׳", timeLeft.s]].map(([label, val]) => (
              <div key={label} className="rounded-2xl py-3.5 bg-black border-2" style={{ borderColor: gibushHex }}>
                <div className="text-2xl font-black tabular-nums" style={{ color: gibushHex }}>{String(val).padStart(2, "0")}</div>
                <div className="text-[11px] text-zinc-400 font-semibold mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        ) : (
          <button onClick={isIndividual ? () => goToPath?.() : undefined} className="w-full text-center py-5 bg-black border-2 border-amber-500/50 rounded-xl text-amber-400 hover:border-amber-500 transition glow-pulse" style={glowVars("#f59e0b")}>
            <Target size={22} className="mx-auto mb-2" />
            <div className="text-base font-black mb-1">עדיין לא נקבע מועד גיבוש</div>
            <div className="text-[13px] text-amber-400/70">לחצו כאן כדי לקבוע בלוז השבועי ב"המסלול שלי"</div>
          </button>
        )}
      </Card>
      {warMode && (
        <div className="relative rounded-3xl overflow-hidden p-4" style={{ background: "radial-gradient(ellipse 130% 80% at 30% -10%, #dc262635, transparent 65%), var(--card-base)", boxShadow: "0 0 0 2px #dc262650 inset" }}>
          <div className="absolute -right-10 -top-14 w-48 h-48 rounded-full blur-3xl opacity-30" style={{ backgroundColor: "#dc2626", animation: "heroPulse 4s ease-in-out infinite" }} />
          <div className="relative flex items-center gap-2.5 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-red-500/15 border-2 border-red-500/50 flex items-center justify-center shrink-0 glow-pulse" style={glowVars("#dc2626")}>
              <Siren size={20} className="text-red-400 animate-pulse" />
            </div>
            <div className="flex-1">
              <div className="text-base font-black text-red-400">מצב מלחמה פעיל</div>
              <div className="text-[12px] text-zinc-500">תוכנית ביתית · 10 שבועות · ללא ציוד</div>
            </div>
            <span className="text-[11px] font-bold bg-red-500/15 text-red-400 rounded-full px-2.5 py-1 shrink-0">10 שבועות</span>
          </div>

          {WAR_WEEKS.filter((w) => w.intro).map((w) => (
            <div key={w.title} className="relative rounded-2xl p-3.5 mb-2.5" style={{ background: "linear-gradient(120deg, #dc262618, transparent 70%), var(--card-base-alt)", boxShadow: "0 0 0 1px #dc262635 inset" }}>
              <div className="text-sm font-black text-red-400 mb-1.5 flex items-center gap-1.5"><Star size={13} /> {w.title}</div>
              <div className="space-y-1">
                {w.body.map((line, idx) => (
                  <div key={idx} className="text-[13px] text-zinc-300 leading-relaxed">{line}</div>
                ))}
              </div>
            </div>
          ))}

          <div className="relative space-y-2">
            {WAR_WEEKS.filter((w) => !w.intro).map((w, i) => {
              const isOpen = openWeek === i;
              return (
                <div key={w.title} className="rounded-2xl overflow-hidden" style={{ background: isOpen ? "linear-gradient(120deg, #dc262620, transparent 70%), var(--card-base-alt)" : "var(--card-base-alt)", boxShadow: `0 0 0 1px ${isOpen ? "#dc262650" : "#27272a"} inset` }}>
                  <button onClick={() => setOpenWeek(isOpen ? -1 : i)} className="w-full flex items-center gap-2.5 px-3.5 py-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-black shrink-0 ${isOpen ? "bg-red-500 text-black" : "bg-black text-red-400 border border-red-500/40"}`}>{i + 1}</span>
                    <span className="text-base font-bold text-zinc-200 flex-1 text-right">{w.title}</span>
                    <ChevronDown size={16} className={`text-red-400/70 transition shrink-0 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3.5">
                      {w.workouts ? (
                        w.workouts.map((workout, wi) => <WarWorkoutBlock key={wi} workout={workout} />)
                      ) : (
                        <div className="space-y-1.5">
                          {w.body.map((line, idx) => (
                            <div key={idx} className="text-[13px] text-zinc-400 flex items-start gap-1.5 leading-relaxed">
                              <span className="w-1 h-1 rounded-full bg-red-500 shrink-0 mt-1.5" /> <span>{line}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="relative mt-3.5">
            <GlowButton tone="red" icon={ShieldAlert} className="w-full" onClick={goToWarChat}>פתח צ׳אט AI חירום</GlowButton>
          </div>
        </div>
      )}


      <HomeDivider hex={gibushHex} />

      <div className="space-y-4">
        <div className="relative rounded-2xl overflow-hidden p-3.5 tech-grid" style={{ background: `radial-gradient(ellipse 120% 90% at 20% -20%, ${gibushHex}20, transparent 65%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${gibushHex}35 inset` }}>
          <style>{`@keyframes magerDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(5px,-8px); opacity: 0.6; } }`}</style>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="absolute rounded-full" style={{ width: 2, height: 2, backgroundColor: gibushHex, right: `${8 + i * 24}%`, top: `${20 + (i % 2) * 45}%`, opacity: 0.4, animation: `magerDust ${4 + i}s ease-in-out ${i * 0.3}s infinite` }} />
            ))}
          </div>
          <div className="relative flex items-center gap-2.5 mb-1">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${gibushHex}22` }}>
              <BarChart3 size={17} style={{ color: gibushHex }} />
            </div>
            <div className="flex-1">
              <div className="text-[15px] font-black text-zinc-100">מאגר אימונים</div>
              <div className="text-[11px] text-zinc-500">
                <AnimatedNumber value={(trainingContent || []).filter((t) => t.title !== "עקרונות ומטרות").length} className="tabular-nums" /> אימונים בסה״כ
              </div>
            </div>
            <button onClick={() => setMagerOnlyWithContent((s) => !s)} className="text-[11px] font-bold rounded-full px-2.5 py-1.5 shrink-0" style={magerOnlyWithContent ? { backgroundColor: `${gibushHex}25`, color: gibushHex } : { backgroundColor: "#18181b", color: "#71717a" }}>
              רק עם תוכן
            </button>
          </div>
          <div className="relative flex items-center gap-1.5 mt-2">
            <button
              onClick={() => {
                const allWorkouts = (trainingContent || []).filter((t) => t.title !== "עקרונות ומטרות");
                if (allWorkouts.length === 0) return;
                const pick = allWorkouts[Math.floor(Math.random() * allWorkouts.length)];
                openWorkoutDirect(pick);
              }}
              className="flex items-center gap-1.5 text-[11px] font-bold rounded-full px-2.5 py-1.5 border"
              style={{ borderColor: `${gibushHex}45`, color: gibushHex, backgroundColor: `${gibushHex}10` }}
            >
              <RefreshCw size={11} /> אימון אקראי
            </button>
            <button onClick={() => setMagerCompactView((s) => !s)} className="flex items-center gap-1.5 text-[11px] font-bold rounded-full px-2.5 py-1.5 border border-zinc-700 text-zinc-400">
              {magerCompactView ? <ChevronDown size={11} /> : <ChevronUp size={11} />} {magerCompactView ? "תצוגה רגילה" : "תצוגה קומפקטית"}
            </button>
          </div>
        </div>

        <div className="relative">
          <input value={magerSearch} onChange={(e) => setMagerSearch(e.target.value)} placeholder="חיפוש קטגוריית אימון..." className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pr-9 pl-8 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
          <Compass size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />

          {magerSearch && (
            <button aria-label="סגור" onClick={() => setMagerSearch("")} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300"><X size={14} /></button>
          )}
        </div>

        {aiRecommendation?.bank ? (
          <button
            onClick={() => openMagerCategory(aiRecommendation.bank)}
            className="relative w-full text-right rounded-2xl overflow-hidden p-4 flex items-center gap-3"
            style={{ background: "linear-gradient(120deg, #a855f728, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #a855f760 inset" }}
          >
            <div className="w-11 h-11 rounded-xl bg-violet-500/20 flex items-center justify-center shrink-0">
              <Bot size={20} className="text-violet-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-black uppercase text-violet-400">ה-AI ממליץ</div>
              <div className="text-[14px] font-black text-zinc-100 truncate">{aiRecommendation.bank.title}</div>
              <div className="text-[11px] text-zinc-500 truncate">{aiRecommendation.reason}</div>
            </div>
            <ChevronLeft size={17} className="text-violet-400/60 shrink-0" />
          </button>
        ) : (
          <button
            onClick={getAiRecommendation}
            disabled={loadingAiRecommendation}
            className="relative w-full text-right rounded-2xl overflow-hidden p-3.5 flex items-center gap-3 disabled:opacity-60"
            style={{ background: "linear-gradient(120deg, #a855f718, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #a855f740 inset" }}
          >
            <div className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center shrink-0">
              {loadingAiRecommendation ? <Loader2 size={16} className="text-violet-400 animate-spin" /> : <Bot size={16} className="text-violet-400" />}
            </div>
            <span className="text-[13px] font-bold text-violet-300 flex-1">{loadingAiRecommendation ? "חושב..." : "מה מומלץ לי להתאמן עליו עכשיו? (AI)"}</span>
          </button>
        )}

        {magerRecentCategories.length > 0 && !magerSearch.trim() && (
          <div className="flex gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
            {magerRecentCategories.map((id) => {
              const b = TRAINING_BANK.find((x) => x.id === id);
              if (!b) return null;
              const hex = TRAINING_BANK_HEX[id] || gibushHex;
              return (
                <button key={id} onClick={() => openMagerCategory(b)} className="shrink-0 flex items-center gap-1.5 rounded-full pl-3 pr-2 py-1.5 border" style={{ borderColor: `${hex}45`, backgroundColor: `${hex}10` }}>
                  <Clock size={10} style={{ color: hex }} />
                  <span className="text-[11px] font-bold" style={{ color: hex }}>{b.title}</span>
                </button>
              );
            })}
          </div>
        )}

        {(() => {
          const allWorkouts = (trainingContent || []).filter((t) => t.title !== "עקרונות ומטרות");
          if (allWorkouts.length === 0) {
            return (
              <div className="relative w-full rounded-2xl overflow-hidden p-4 flex items-center gap-3.5" style={{ background: "var(--card-base-alt)" }}>
                <div className="w-12 h-12 rounded-xl bg-zinc-800 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-2.5 w-16 rounded-full bg-zinc-800" />
                  <div className="h-3.5 w-3/4 rounded-full bg-zinc-800" />
                </div>
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)", animation: "shimmerSlide 1.6s ease-in-out infinite" }} />
                </div>
              </div>
            );
          }
          const day = Math.floor(Date.now() / 86400000);
          const spot = todaySpotOverride || allWorkouts[day % allWorkouts.length];
          const bank = TRAINING_BANK.find((b) => b.id === spot.subcategory);
          const hex = TRAINING_BANK_HEX[spot.subcategory] || "#10b981";
          return (
            <div className="relative rounded-2xl p-[1.5px] overflow-hidden" style={{ background: `linear-gradient(135deg, ${hex}, ${hex}22 45%, ${hex})`, boxShadow: `0 0 18px -6px ${hex}` }}>
            <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.currentTarget.click(); } }}
              onClick={() => openWorkoutDirect(spot)}
              className="relative w-full text-right rounded-2xl overflow-hidden p-4 flex items-center gap-3.5"
              style={{ background: `linear-gradient(120deg, ${hex}25, transparent 75%), var(--card-base-alt)` }}
            >
              <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full blur-3xl opacity-25" style={{ backgroundColor: hex }} />
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 bottom-0 w-16" style={{ background: `linear-gradient(90deg, transparent, ${hex}25, transparent)`, animation: "shimmerSweep 3.5s ease-in-out infinite" }} />
              </div>
              <style>{`
                @keyframes shimmerSweep {
                  0% { transform: translateX(-100px); }
                  50%, 100% { transform: translateX(420px); }
                }
              `}</style>
              <div className="relative w-12 h-12 rounded-xl flex items-center justify-center shrink-0 glow-pulse" style={{ backgroundColor: `${hex}25`, ...glowVars(hex) }}>
                <Flame size={22} style={{ color: hex }} />
              </div>
              <div className="relative flex-1 min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wide" style={{ color: hex }}>אימון היום</div>
                <div className="text-[15px] font-black text-zinc-100 truncate">{spot.title}</div>
                <div className="text-[12px] text-zinc-500">{bank?.title || spot.subcategory}</div>
              </div>
              <button aria-label="רענן" onClick={(e) => { e.stopPropagation(); setTodaySpotOverride(allWorkouts[Math.floor(Math.random() * allWorkouts.length)]); }} className="relative w-8 h-8 rounded-full bg-black/40 flex items-center justify-center shrink-0">
                <RefreshCw size={13} style={{ color: hex }} />
              </button>
              <ChevronLeft size={18} className="relative shrink-0" style={{ color: hex }} />
            </div>
            </div>
          );
        })()}

        {TRAINING_BANK_GROUPS.map((group, gi) => {
          let cats = TRAINING_BANK.filter((b) => b.group === group.id);
          if (magerSearch.trim()) cats = cats.filter((b) => b.title.includes(magerSearch.trim()));
          if (magerOnlyWithContent) cats = cats.filter((b) => (trainingContent || []).some((t) => t.subcategory === b.id));
          if (cats.length === 0) return null;
          const allCats = TRAINING_BANK.filter((b) => b.group === group.id);
          const groupCount = allCats.reduce((sum, b) => sum + (trainingContent || []).filter((t) => t.subcategory === b.id).length, 0);
          const filledCats = allCats.filter((b) => (trainingContent || []).some((t) => t.subcategory === b.id)).length;
          const completionPct = allCats.length ? Math.round((filledCats / allCats.length) * 100) : 0;
          const isOpen = expandedGroups[group.id];
          return (
            <div key={group.id} className="rounded-2xl overflow-hidden" style={{ background: `linear-gradient(160deg, ${group.hex}15, transparent 55%), var(--card-base-alt)`, boxShadow: `0 0 0 1px ${group.hex}30 inset`, animation: `magerGroupFadeUp 0.35s ease-out ${gi * 0.08}s both` }}>
              <style>{`@keyframes magerGroupFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } @keyframes magerRing { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
              <button onClick={() => setExpandedGroups((g) => ({ ...g, [group.id]: !g[group.id] }))} className="w-full flex items-center gap-3 p-4">
                <div className="relative w-11 h-11 shrink-0">
                  <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
                    <circle cx="22" cy="22" r="19" fill="none" stroke={`${group.hex}25`} strokeWidth="3" />
                    <circle cx="22" cy="22" r="19" fill="none" stroke={group.hex} strokeWidth="3" strokeDasharray={`${(completionPct / 100) * 119} 119`} strokeLinecap="round" style={{ transition: "stroke-dasharray 0.6s ease-out" }} />
                  </svg>
                  <div className="absolute inset-[3px] rounded-full flex items-center justify-center" style={{ backgroundColor: `${group.hex}18` }}>
                    <group.icon size={16} style={{ color: group.hex }} />
                  </div>
                </div>
                <div className="flex-1 text-right">
                  <div className="text-base font-black text-zinc-100">{group.label}</div>
                  <div className="text-[11px] text-zinc-500 mb-1.5">{allCats.length} קטגוריות · {groupCount} אימונים · {completionPct}% מלא</div>
                  <div className="flex items-center gap-1">
                    {allCats.map((b) => {
                      const catHex = TRAINING_BANK_HEX[b.id] || group.hex;
                      const hasContent = (trainingContent || []).some((t) => t.subcategory === b.id);
                      return <span key={b.id} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: hasContent ? catHex : "#3f3f46" }} />;
                    })}
                  </div>
                </div>
                <ChevronDown size={18} className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`} style={{ color: group.hex }} />
              </button>
              {isOpen && !magerCompactView && (
                <div className="grid grid-cols-2 gap-2.5 p-4 pt-0">
                  {cats.map((b, ci) => {
                    const count = (trainingContent || []).filter((t) => t.subcategory === b.id).length;
                    const hex = TRAINING_BANK_HEX[b.id] || group.hex;
                    const isFav = magerFavCategories.includes(b.id);
                    return (
                      <div role="button" tabIndex={0} onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.currentTarget.click(); } }}
                        key={b.id}
                        onClick={() => openMagerCategory(b)}
                        className="relative rounded-2xl active:scale-[0.96] transition p-3.5 text-right flex flex-col gap-2.5 overflow-hidden"
                        style={{ background: `linear-gradient(150deg, ${hex}22, transparent 65%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${hex}35 inset`, animation: `magerGroupFadeUp 0.3s ease-out ${ci * 0.04}s both` }}
                      >
                        <div className="absolute -left-5 -bottom-5 w-16 h-16 rounded-full blur-2xl opacity-25" style={{ backgroundColor: hex }} />
                        <button aria-label="שאל את ה-AI" onClick={(e) => { e.stopPropagation(); askAiWhyImportant(b); }} className="absolute top-2.5 left-2.5 z-10 w-6 h-6 rounded-full bg-black/50 flex items-center justify-center">
                          <Bot size={11} className="text-violet-400" />
                        </button>
                        <div className="relative flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${hex}22`, boxShadow: `0 0 0 1.5px ${hex}50 inset` }}>
                            <b.icon size={18} style={{ color: hex }} />
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] font-bold rounded-full px-2 py-0.5" style={{ backgroundColor: count > 0 ? `${hex}20` : "#27272a", color: count > 0 ? hex : "#52525b" }}>{count}</span>
                            <button aria-label="מועדפים" onClick={(e) => toggleMagerFavorite(b.id, e)} className="shrink-0">
                              <Star size={13} className={isFav ? "text-amber-400" : "text-zinc-700"} fill={isFav ? "#fbbf24" : "none"} />
                            </button>
                          </div>
                        </div>
                        <span className="relative text-[13px] font-bold text-zinc-100 leading-tight">{b.title}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showAiWhyModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={() => setShowAiWhyModal(null)}>
          <div className="w-full sm:max-w-xs bg-zinc-950 border border-violet-500/30 rounded-3xl p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center shrink-0">
                <Bot size={16} className="text-violet-400" />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-black uppercase text-violet-400">AI מסביר</div>
                <div className="text-[14px] font-black text-zinc-100">{showAiWhyModal.title}</div>
              </div>
              <button aria-label="סגור" onClick={() => setShowAiWhyModal(null)} className="w-7 h-7 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500"><X size={14} /></button>
            </div>
            {loadingAiWhy ? (
              <div className="flex items-center gap-2 text-[13px] text-zinc-500 py-4"><Loader2 size={14} className="animate-spin" /> חושב...</div>
            ) : (
              <div className="text-[13px] text-zinc-300 leading-relaxed">{aiWhyText}</div>
            )}
          </div>
        </div>
      )}

      {lastCompletedUndo && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-zinc-900 border border-zinc-700 rounded-full pl-2 pr-4 py-2 shadow-xl">
          <span className="text-[12px] text-zinc-300 font-bold">סומן כבוצע</span>
          <button onClick={() => { toggleWorkoutCompleted(lastCompletedUndo); setLastCompletedUndo(null); }} className="text-[12px] font-black text-emerald-400 bg-emerald-500/15 rounded-full px-3 py-1">
            בטל
          </button>
        </div>
      )}
    </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// SHARED MOTION / EFFECTS KIT
// Used by the values page, the metrics page and the weekly schedule.
// Decoration only: pointer-events are off where relevant, hidden from screen
// readers, and every animation is disabled for "reduce motion" users.
// ---------------------------------------------------------------------------
const FX_CSS = `
  @keyframes fxRing { from { transform: scale(0.35); opacity: 0.95; } to { transform: scale(2.6); opacity: 0; } }
  @keyframes fxConfetti { 0% { transform: translate(0, 0) rotate(0deg); opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); opacity: 0; } }
  @keyframes fxEnter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  @keyframes fxDrift { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(24px, -30px) scale(1.12); } }
  @keyframes fxFade { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
  @keyframes fxRise { 0% { transform: translate(0, 0); opacity: 0; } 10% { opacity: 0.55; } 90% { opacity: 0.3; } 100% { transform: translate(18px, -105vh); opacity: 0; } }
  @keyframes fxTwinkle { 0%, 100% { opacity: 0.25; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.25); } }
  @keyframes fxBreathe { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.9; } }
  @keyframes fxShoot { 0% { opacity: 0; transform: translate(0, 0) rotate(-28deg); } 2% { opacity: 1; } 8% { opacity: 0; transform: translate(-320px, 150px) rotate(-28deg); } 100% { opacity: 0; transform: translate(-320px, 150px) rotate(-28deg); } }
  @keyframes fxSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes fxSweep { 0%, 62% { transform: translateX(-130%); } 100% { transform: translateX(330%); } }
  @keyframes fxPing { 0% { transform: scale(0.9); opacity: 0.6; } 100% { transform: scale(1.55); opacity: 0; } }
  @keyframes fxFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes fxSlideIn { from { opacity: 0; transform: translateX(-26px); } to { opacity: 1; transform: none; } }
  @keyframes fxDraw { from { stroke-dashoffset: var(--from); } to { stroke-dashoffset: var(--to); } }
  @keyframes fxDonut { from { stroke-dasharray: 0 var(--c); } to { stroke-dasharray: var(--seg) var(--c); } }
  @keyframes fxGrow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
  @keyframes fxScaleIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  @keyframes fxBlink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
  @keyframes fxBanner { 0% { opacity: 0; transform: translateY(-24px) scale(0.9); } 10%, 88% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-12px); } }
  @keyframes fxBar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
  @keyframes fxCorner { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.85; } }
  @keyframes fxGlow { 0%, 100% { box-shadow: 0 0 0 0 var(--gc, transparent); } 50% { box-shadow: 0 0 16px 3px var(--gc, transparent); } }
  @keyframes fxScan { 0% { transform: translateY(-100%); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateY(400%); opacity: 0; } }

  /* staggered entrance for the direct children of an .fx-stagger container */
  .fx-stagger > :not(style):not(.fixed) { animation: fxEnter 0.55s cubic-bezier(0.16, 1, 0.3, 1) backwards; }
  .fx-stagger > :nth-child(2) { animation-delay: 0.05s; } .fx-stagger > :nth-child(3) { animation-delay: 0.10s; }
  .fx-stagger > :nth-child(4) { animation-delay: 0.15s; } .fx-stagger > :nth-child(5) { animation-delay: 0.20s; }
  .fx-stagger > :nth-child(6) { animation-delay: 0.25s; } .fx-stagger > :nth-child(7) { animation-delay: 0.30s; }
  .fx-stagger > :nth-child(n+8) { animation-delay: 0.35s; }

  /* springy press feedback on every button inside an .fx-root page */
  .fx-root button { transition-property: scale, filter, color, background-color, border-color, opacity, box-shadow; transition-duration: 0.18s; transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1); }
  .fx-root button:not(:disabled):active { scale: 0.95; filter: brightness(1.14); }

  @media (prefers-reduced-motion: reduce) { .fx-root, .fx-root *, .fx-ambience * { animation: none !important; } }
`;
function FxStyles() { return <style>{FX_CSS}</style>; }
function ensureFxStyles() {
  if (typeof document === "undefined" || document.getElementById("sayert-fx-styles")) return;
  const st = document.createElement("style");
  st.id = "sayert-fx-styles";
  st.textContent = FX_CSS;
  document.head.appendChild(st);
}
const fxReduced = () => { try { return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } };

// Expanding ring at the exact spot of a tap/click.
function fxTouchRing(e, color) {
  try {
    if (fxReduced() || (e.pointerType === "mouse" && e.button !== 0)) return;
    ensureFxStyles();
    const size = 34;
    const el = document.createElement("span");
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = `position:fixed;left:${e.clientX - size / 2}px;top:${e.clientY - size / 2}px;width:${size}px;height:${size}px;border-radius:50%;border:2px solid ${color}cc;box-shadow:0 0 12px ${color}80;pointer-events:none;z-index:70;animation:fxRing 0.6s ease-out forwards;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 650);
  } catch (err) {}
}

// Burst of confetti (coloured pieces + a few emoji) from a point on screen.
function fxConfetti(colors, opts = {}) {
  try {
    if (fxReduced()) return;
    ensureFxStyles();
    const { x = window.innerWidth / 2, y = window.innerHeight * 0.55, count = 28 } = opts;
    const glyphs = ["✨", "⭐", "💫", "🔥", "🏆"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      const ang = Math.random() * Math.PI * 2;
      const dist = 90 + Math.random() * 180;
      const emoji = i % 5 === 0;
      el.setAttribute("aria-hidden", "true");
      if (emoji) el.textContent = glyphs[(i / 5) % glyphs.length | 0];
      el.style.cssText = `position:fixed;left:${x}px;top:${y}px;pointer-events:none;z-index:80;${emoji ? "font-size:16px;line-height:1;" : `width:7px;height:10px;border-radius:2px;background:${colors[i % colors.length]};`}--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist - 70}px;--rot:${Math.round(Math.random() * 720 - 360)}deg;animation:fxConfetti ${(0.9 + Math.random() * 0.8).toFixed(2)}s cubic-bezier(0.2, 0.7, 0.3, 1) forwards;`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1800);
    }
  } catch (err) {}
}

// Pointer-driven 3D tilt + a soft light that follows the finger/cursor.
// Spread the result on a card, give it style={fxTiltStyle} and render <FxSpot /> inside it.
const fxTiltStyle = { transform: "perspective(700px) rotateX(var(--tx, 0deg)) rotateY(var(--ty, 0deg))", transition: "transform 0.25s ease-out" };
function fxTilt(strength = 7) {
  return {
    onPointerMove: (e) => {
      if (e.pointerType === "touch" && e.buttons === 0) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--tx", `${((0.5 - py) * strength).toFixed(2)}deg`);
      el.style.setProperty("--ty", `${((px - 0.5) * strength).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      el.style.setProperty("--spot", "1");
    },
    onPointerLeave: (e) => {
      const el = e.currentTarget;
      el.style.setProperty("--tx", "0deg");
      el.style.setProperty("--ty", "0deg");
      el.style.setProperty("--spot", "0");
    },
  };
}
function FxSpot({ radius = "1rem" }) {
  return <span aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ borderRadius: radius, background: "radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.11), transparent 62%)", opacity: "var(--spot, 0)", transition: "opacity 0.3s" }} />;
}

// Thin bar at the very top that fills as the page is scrolled (updates the DOM directly - no re-render).
function FxScrollBar({ hex }) {
  const ref = useRef(null);
  useEffect(() => {
    const onScroll = (ev) => {
      const t = ev.target;
      const isDoc = t === document || t === document.documentElement;
      if (!isDoc && (t.clientHeight || 0) < 300) return;
      const st = isDoc ? window.scrollY : t.scrollTop;
      const max = isDoc ? document.documentElement.scrollHeight - window.innerHeight : t.scrollHeight - t.clientHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, st / max)) : 0})`;
    };
    window.addEventListener("scroll", onScroll, true);
    return () => window.removeEventListener("scroll", onScroll, true);
  }, []);
  return (
    <div aria-hidden="true" style={{ position: "fixed", top: 0, left: 0, right: 0, maxWidth: "var(--app-max-width)", marginInline: "auto", height: 3, zIndex: 45, pointerEvents: "none" }}>
      <div ref={ref} style={{ height: "100%", transformOrigin: "right", transform: "scaleX(0)", background: `linear-gradient(270deg, ${hex}, ${hex}66)`, boxShadow: `0 0 8px ${hex}` }} />
    </div>
  );
}

// Fixed background layer: tinted wash, spotlight, 3 drifting aurora glows (colour cross-fade + scroll
// parallax), light rays, optional dot grid, floating icon watermarks, particles, stars, shooting star.
function FxAmbience({ hex, hex2, hex3, icons = [], dots = false, particles = 12 }) {
  const par = (k) => ({ transform: `translate3d(0, calc(var(--hm-scroll, 0) * ${k}px), 0)` });
  const blob = (key, style, c1, c2, dur, k) => (
    <div key={key} style={{ position: "absolute", ...style, ...par(k) }}>
      <div style={{ position: "relative", width: "100%", height: "100%", animation: `fxDrift ${dur}s ease-in-out infinite` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, ${c1}55 0%, transparent 65%)`, animation: `fxFade ${dur * 1.4}s ease-in-out infinite` }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, ${c2}55 0%, transparent 65%)`, animation: `fxFade ${dur * 1.4}s ease-in-out -${dur * 0.7}s infinite` }} />
      </div>
    </div>
  );
  const h2 = hex2 || hex, h3 = hex3 || hex;
  const spots = [{ top: "14%", right: "-8%" }, { top: "46%", left: "-10%" }, { bottom: "8%", right: "6%" }];
  return (
    <div aria-hidden="true" className="fx-ambience" style={{ position: "fixed", top: 0, bottom: 0, left: 0, right: 0, maxWidth: "var(--app-max-width)", marginInline: "auto", pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${hex}12 0%, transparent 45%)` }} />
      <div style={{ position: "absolute", top: -60, left: "50%", width: 340, height: 440, marginLeft: -170, background: `radial-gradient(ellipse at top, ${hex}2a, transparent 70%)`, animation: "fxBreathe 7s ease-in-out infinite" }} />
      {dots && <div style={{ position: "absolute", inset: 0, opacity: 0.5, backgroundImage: `radial-gradient(circle, ${hex}28 1px, transparent 1.6px)`, backgroundSize: "22px 22px" }} />}
      <div style={{ position: "absolute", inset: 0, mixBlendMode: "screen" }}>
        {blob("a", { top: -90, right: -130, width: 380, height: 380 }, hex, h2, 16, -0.05)}
        {blob("b", { top: "38%", left: -150, width: 340, height: 340 }, h2, h3, 21, -0.09)}
        {blob("c", { bottom: -140, right: "6%", width: 360, height: 360 }, h3, hex, 26, -0.13)}
      </div>
      {[["26%", 16], ["64%", -14]].map(([left, rot], i) => (
        <div key={i} style={{ position: "absolute", top: -20, left, width: 64, height: 520, background: `linear-gradient(180deg, ${hex}24, transparent 85%)`, transform: `rotate(${rot}deg)`, transformOrigin: "top", animation: `fxBar ${8 + i * 3}s ease-in-out ${i * 2}s infinite` }} />
      ))}
      {icons.slice(0, 3).map((Ico, i) => (
        <div key={i} style={{ position: "absolute", ...spots[i], ...par(-0.07 - i * 0.03) }}>
          <div style={{ animation: `fxDrift ${30 + i * 8}s ease-in-out ${i * 3}s infinite` }}>
            <Ico size={190 - i * 30} strokeWidth={1.2} style={{ color: i % 2 ? h2 : hex, opacity: 0.055 }} />
          </div>
        </div>
      ))}
      {Array.from({ length: particles }).map((_, i) => (
        <span key={i} style={{ position: "absolute", bottom: -10, left: `${(i * 53 + 7) % 96}%`, width: 2 + (i % 3), height: 2 + (i % 3), borderRadius: "50%", backgroundColor: i % 3 === 0 ? h2 : hex, opacity: 0, animation: `fxRise ${14 + (i % 5) * 3}s linear ${(i * 1.7) % 12}s infinite` }} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={i} style={{ position: "absolute", top: `${(i * 37 + 6) % 70}%`, left: `${(i * 61 + 9) % 92}%`, fontSize: 6 + (i % 3) * 3, color: "#fff", lineHeight: 1, animation: `fxTwinkle ${3 + (i % 4)}s ease-in-out ${i * 0.7}s infinite` }}>✦</span>
      ))}
      <span style={{ position: "absolute", top: "11%", right: "-6%", width: 90, height: 1.5, background: "linear-gradient(90deg, transparent, #fff)", opacity: 0, animation: "fxShoot 11s ease-in 4s infinite" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 110% 100% at 50% 50%, transparent 60%, rgba(0,0,0,0.42) 100%)" }} />
    </div>
  );
}

// A rotating gradient border ring plus a periodic light sweep, for a rounded card (parent must be relative + overflow-hidden).
function FxFrame({ hex, hex2, radius = "1.5rem" }) {
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ borderRadius: radius, padding: 1.5, overflow: "hidden", WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", maskComposite: "exclude" }}>
        <div style={{ position: "absolute", inset: "-100%", background: `conic-gradient(from 0deg, transparent 0%, ${hex} 10%, transparent 26%, transparent 55%, ${hex2 || hex} 68%, transparent 84%)`, animation: "fxSpin 8s linear infinite" }} />
      </div>
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none" style={{ borderRadius: radius }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, width: "38%", background: "linear-gradient(105deg, transparent, rgba(255,255,255,0.10), transparent)", animation: "fxSweep 9s ease-in-out 1.5s infinite" }} />
      </div>
    </>
  );
}

// Circular progress that draws itself in. Children render in the centre.
function FxRing({ size = 44, stroke = 4, pct = 0, hex = "#a855f7", track = "#27272a", children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const to = c * (1 - Math.min(100, Math.max(0, pct)) / 100);
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={hex} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={to} style={{ "--from": c, "--to": to, animation: "fxDraw 0.9s ease-out both", filter: `drop-shadow(0 0 3px ${hex}99)` }} />
      </svg>
      {children && <div className="absolute inset-0 flex items-center justify-center">{children}</div>}
    </div>
  );
}

// Radar chart: one axis per item, value 0..1, draws itself in.
function FxRadar({ items, size = 210, hex = "#a855f7" }) {
  const n = items.length;
  const cx = size / 2, cy = size / 2, R = size / 2 - 34;
  const pt = (i, r) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const poly = (r) => items.map((_, i) => pt(i, r).map((v) => v.toFixed(1)).join(",")).join(" ");
  const dataPts = items.map((it, i) => pt(i, R * Math.max(0.06, it.value)).map((v) => v.toFixed(1)).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[230px] mx-auto block">
      {[0.33, 0.66, 1].map((k) => <polygon key={k} points={poly(R * k)} fill="none" stroke="#3f3f46" strokeWidth="1" opacity={0.7} />)}
      {items.map((_, i) => { const [x, y] = pt(i, R); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#3f3f46" strokeWidth="1" opacity={0.6} />; })}
      <polygon points={dataPts} fill={`${hex}33`} stroke={hex} strokeWidth="2" strokeLinejoin="round" style={{ transformOrigin: `${cx}px ${cy}px`, animation: "fxScaleIn 0.9s ease-out both", filter: `drop-shadow(0 0 6px ${hex}88)` }} />
      {items.map((it, i) => { const [x, y] = pt(i, R * Math.max(0.06, it.value)); return <circle key={i} cx={x} cy={y} r="3" fill={it.hex} style={{ animation: `fxScaleIn 0.5s ease-out ${0.5 + i * 0.05}s both`, transformOrigin: `${x}px ${y}px` }} />; })}
      {items.map((it, i) => { const [x, y] = pt(i, R + 17); return <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="9.5" fontWeight="700" fill={it.value > 0 ? it.hex : "#71717a"}>{it.label}</text>; })}
    </svg>
  );
}

// Donut chart: segments draw themselves in. Centre content via children.
function FxDonut({ segments, size = 130, stroke = 16, children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  let acc = 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1f1f23" strokeWidth={stroke} />
        {segments.map((s, i) => {
          const seg = Math.max(0, (s.value / total) * c - 2);
          const off = -(acc / total) * c;
          acc += s.value;
          return <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.hex} strokeWidth={stroke} strokeDasharray={`${seg} ${c}`} strokeDashoffset={off} style={{ "--c": c, "--seg": seg, animation: `fxDonut 0.8s ease-out ${i * 0.08}s both` }} />;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

// Types text in character by character (used for a freshly received AI reply).
function FxTypewriter({ text, speed = 14 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const id = setInterval(() => setN((v) => { if (v >= text.length) { clearInterval(id); return v; } return v + 1; }), speed);
    return () => clearInterval(id);
  }, [text]);
  return <>{text.slice(0, n)}{n < text.length && <span className="inline-block w-[2px] h-3 bg-violet-400 align-middle mr-0.5" style={{ animation: "fxBlink 0.8s steps(2) infinite" }} />}</>;
}

// Section heading with an icon chip and a fading gradient line.
function FxSectionHead({ icon: Icon, title, hex, right }) {
  return (
    <div className="flex items-center gap-2.5 px-0.5">
      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${hex}1f`, boxShadow: `0 0 0 1px ${hex}45 inset` }}><Icon size={13} style={{ color: hex }} /></div>
      <span className="text-[13px] font-black text-zinc-100">{title}</span>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(270deg, ${hex}66, transparent)` }} />
      {right}
    </div>
  );
}

// Streak helpers over a list of entries ({ createdAt }). Best streak is measured inside the 30-day window we load.
function fxStreakStats(entries) {
  const days = new Set(entries.map((e) => toKey(new Date(e.createdAt))));
  let current = 0;
  { const d = new Date(); if (!days.has(toKey(d))) d.setDate(d.getDate() - 1); while (days.has(toKey(d))) { current++; d.setDate(d.getDate() - 1); } }
  let best = 0, run = 0;
  const d2 = new Date(); d2.setDate(d2.getDate() - 29);
  for (let i = 0; i < 30; i++) { if (days.has(toKey(d2))) { run++; best = Math.max(best, run); } else run = 0; d2.setDate(d2.getDate() + 1); }
  return { current, best, days };
}
const VALUE_LEVELS = [
  { min: 0, title: "מתחיל/ה", hex: "#a1a1aa" },
  { min: 3, title: "מתעורר/ת", hex: "#38bdf8" },
  { min: 8, title: "מתמיד/ה", hex: "#10b981" },
  { min: 15, title: "מעמיק/ה", hex: "#eab308" },
  { min: 30, title: "מוביל/ה", hex: "#f97316" },
  { min: 50, title: "אלוף/ת ערכים", hex: "#22d3ee" },
];
function fxLevelFor(total) {
  let idx = 0;
  VALUE_LEVELS.forEach((l, i) => { if (total >= l.min) idx = i; });
  const cur = VALUE_LEVELS[idx], next = VALUE_LEVELS[idx + 1];
  return { idx, cur, next, pct: next ? Math.round(((total - cur.min) / (next.min - cur.min)) * 100) : 100 };
}

/* ============================== VALUES WORK TAB ============================== */
// "עבודה ערכית" - replaces the old journal tab. One page per core value: a daily entry box with
// an AI reply, a separate stories column, and a weekly table + AI feedback on the main page.

function ValuesWorkTab({ userId, profile, showToast }) {
  useHomeScrollParallax();
  const taRef = useRef(null);
  const [typingEntryId, setTypingEntryId] = useState(null);
  const [milestoneBanner, setMilestoneBanner] = useState(null);
  const [coreValues, setCoreValues] = useState([]);
  const [coreValuesLoaded, setCoreValuesLoaded] = useState(false);
  const [openValue, setOpenValue] = useState(null); // the value currently being tracked
  const [valueSubView, setValueSubView] = useState("track"); // 'track' | 'stories'
  const [valueEntries, setValueEntries] = useState([]);
  const [loadingValueEntries, setLoadingValueEntries] = useState(false);
  const [valueEntryText, setValueEntryText] = useState("");
  const [savingValueEntry, setSavingValueEntry] = useState(false);
  const [valueStory, setValueStory] = useState(null);
  const [loadingValueStory, setLoadingValueStory] = useState(false);
  const [weeklyValueSummary, setWeeklyValueSummary] = useState(null);
  const [loadingWeeklyValueSummary, setLoadingWeeklyValueSummary] = useState(false);
  const [valuesAllEntries, setValuesAllEntries] = useState([]); // last 30 days, all values
  const [valueFavorites, setValueFavorites] = useState(() => { try { return JSON.parse(localStorage.getItem("sayert_value_favs") || "[]"); } catch (e) { return []; } });
  const [valueRecent, setValueRecent] = useState(() => { try { return JSON.parse(localStorage.getItem("sayert_value_recent") || "[]"); } catch (e) { return []; } });
  const [readStories, setReadStories] = useState(() => { try { return JSON.parse(localStorage.getItem("sayert_read_stories") || "[]"); } catch (e) { return []; } });
  const [valueSearch, setValueSearch] = useState("");
  const [valueFilter, setValueFilter] = useState("all"); // 'all' | 'today' | 'notyet'
  const [valueSort, setValueSort] = useState("name"); // 'name' | 'active'
  const [entryFilter, setEntryFilter] = useState("all"); // 'all' | 'today'
  const [expandedEntries, setExpandedEntries] = useState({});
  const [confirmDeleteEntryId, setConfirmDeleteEntryId] = useState(null);
  const [valueJustSaved, setValueJustSaved] = useState(false);
  const [storyFontScale, setStoryFontScale] = useState(1);
  const [summaryCollapsed, setSummaryCollapsed] = useState(false);
  useEffect(() => {
    if (!coreValuesLoaded) {
      loadCoreValues().then((v) => { setCoreValues(v); setCoreValuesLoaded(true); });
      loadAllValueEntriesForWeek(userId, new Date(Date.now() - 30 * 86400000).toISOString()).then(setValuesAllEntries).catch(() => {});
    }
  }, []);
  useEffect(() => {
    if (!openValue) return;
    try {
      if (valueEntryText) localStorage.setItem(`sayert_value_draft_${openValue.id}`, valueEntryText);
      else localStorage.removeItem(`sayert_value_draft_${openValue.id}`);
    } catch (e) {}
  }, [valueEntryText, openValue]);
  async function openValueTracking(value) {
    setOpenValue(value);
    setValueSubView("track");
    let draft = "";
    try { draft = localStorage.getItem(`sayert_value_draft_${value.id}`) || ""; } catch (e) {}
    setValueEntryText(draft);
    setEntryFilter("all");
    setConfirmDeleteEntryId(null);
    setLoadingValueEntries(true);
    const entries = await loadValueEntries(userId, value.id);
    setValueEntries(entries);
    setLoadingValueEntries(false);
  }
  async function openValueStories(value) {
    setOpenValue(value);
    setValueSubView("stories");
    setLoadingValueStory(true);
    const story = await loadValueStory(value.title);
    setValueStory(story);
    setLoadingValueStory(false);
  }
  // The entry box grows with what you type (up to a limit) and shrinks back after sending.
  useEffect(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }, [valueEntryText, openValue, valueSubView]);
  async function submitValueEntry() {
    if (!valueEntryText.trim()) return;
    setSavingValueEntry(true);
    try {
      const unitVals = getUnitValues(profile?.targetUnit);
      const unitLine = profile?.targetUnitName ? ` המתאמן שואף להתקבל ל${profile.targetUnitName}${unitVals ? ` (היחידה הזו מחפשת: ${unitVals.traits.slice(0, 3).join("; ")})` : ""}. אם זה רלוונטי, קשר בקצרה את מה שכתב למה שהגיבוש והיחידה בוחנים.` : "";
      const sys = `אתה מאמן ערכי לבני נוער בהכנה לשירות קרבי. המתאמן כתב לך משהו שקשור לערך "${openValue.title}" (${openValue.body}).${unitLine} תן תגובה קצרה (2-3 משפטים), חמה אך כנה - התייחס ספציפית למה שכתב, לא תשובה כללית.`;
      const reply = await aiChat(sys, valueEntryText.trim());
      await saveValueEntry(userId, openValue.id, valueEntryText.trim(), reply);
      const beforeStreak = fxStreakStats(valuesAllEntries).current;
      const entries = await loadValueEntries(userId, openValue.id);
      setValueEntries(entries);
      setTypingEntryId(entries[0]?.id || null); // the newest reply types itself in
      setTimeout(() => setTypingEntryId(null), 9000);
      setValueEntryText("");
      try { localStorage.removeItem(`sayert_value_draft_${openValue.id}`); } catch (e) {}
      const celebrateHex = (VALUE_META[openValue.title] || {}).hex || "#14b8a6";
      fxConfetti([celebrateHex, "#fbbf24", "#ffffff", "#22c55e"]);
      try {
        const fresh = await loadAllValueEntriesForWeek(userId, new Date(Date.now() - 30 * 86400000).toISOString());
        setValuesAllEntries(fresh);
        const afterStreak = fxStreakStats(fresh).current;
        if (afterStreak > beforeStreak && [3, 7, 14, 30].includes(afterStreak)) {
          setMilestoneBanner(afterStreak);
          setTimeout(() => setMilestoneBanner(null), 4300);
          fxConfetti([celebrateHex, "#fbbf24", "#f97316", "#ffffff"], { count: 64, y: window.innerHeight * 0.35 });
        }
      } catch (e) {}
      setValueJustSaved(true);
      setTimeout(() => setValueJustSaved(false), 1000);
      showToast?.("נשמר, וה-AI ענה", "success");
    } catch (e) {
      showToast?.("שגיאה בשליחה", "error");
    } finally {
      setSavingValueEntry(false);
    }
  }
  async function getWeeklyValueSummary() {
    setLoadingWeeklyValueSummary(true);
    try {
      const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
      const entries = await loadAllValueEntriesForWeek(userId, weekAgo);
      if (entries.length === 0) {
        setWeeklyValueSummary({ reasoning: "עדיין לא כתבת שום דבר על אף ערך השבוע. ברגע שתתחיל לכתוב על ערך, הוא יופיע בטבלה וה-AI ינתח אותו כאן.", focusAreas: [], missedAreas: [], generatedAt: Date.now() });
        return;
      }
      // Only values the trainee actually wrote about (and got a reply on) are analysed.
      const engagedIds = [...new Set(entries.map((e) => e.valueId))];
      const engaged = coreValues.filter((v) => engagedIds.includes(v.id));
      const untouched = coreValues.filter((v) => !engagedIds.includes(v.id)).map((v) => v.title);
      const entriesText = engaged.map((v) => {
        const ve = entries.filter((e) => e.valueId === v.id);
        return `${v.title} (${ve.length} הודעות): ${ve.map((e) => e.entryText).join(" | ")}`;
      }).join("\n");
      const unitVals = getUnitValues(profile?.targetUnit);
      const unitLine = unitVals ? `היעד של המתאמן הוא ${profile?.targetUnitName}. הערכים שהיחידה הזו מחפשת בפועל: ${unitVals.traits.join("; ")}.` : (profile?.targetUnitName ? `היעד של המתאמן הוא ${profile.targetUnitName}.` : "");
      const sys = `אתה מאמן ערכי לבני נוער בהכנה לשירות קרבי. ${unitLine}
קיבלת את כל מה שהמתאמן כתב בשבוע האחרון על ערכים - רק על ערכים שהוא בחר לכתוב עליהם. ערכים שלא נגע בהם השבוע: ${untouched.join(", ") || "אין"}.
תן משוב שבועי מלא ומדויק:
1. התייחס אך ורק לערכים שהוא כתב עליהם (אל תמציא ואל תזכיר ערכים שלא כתב עליהם כאילו עבד עליהם).
2. קשר את מה שכתב באופן מפורש לגיבוש וליחידה שהוא מכוון אליהם.
3. ב-missedAreas ציין עד 3 ערכים מתוך רשימת "ערכים שלא נגע בהם" שהכי חשוב לו לעבוד עליהם לפי היחידה שלו.
החזר אך ורק JSON בפורמט: {"reasoning": "פסקה אחת מלאה וחמה", "focusAreas": ["ערכים שהתמקד בהם"], "missedAreas": ["ערכים שלא נגע בהם וחשוב לעבוד עליהם"]}`;
      const reply = await aiChat(sys, `סיכום שבועי של המתאמן:\n${entriesText}`);
      const match = reply.match(/\{[\s\S]*\}/);
      let parsed;
      try { parsed = match ? JSON.parse(match[0]) : null; } catch (e) { parsed = null; }
      setWeeklyValueSummary({
        reasoning: parsed?.reasoning || reply,
        focusAreas: Array.isArray(parsed?.focusAreas) ? parsed.focusAreas : [],
        missedAreas: Array.isArray(parsed?.missedAreas) ? parsed.missedAreas.filter((m) => untouched.includes(m)) : [],
        generatedAt: Date.now(),
      });
    } catch (e) {
      setWeeklyValueSummary({ reasoning: "לא הצלחתי לבנות סיכום כרגע, נסה שוב בעוד רגע.", focusAreas: [], missedAreas: [], generatedAt: Date.now() });
    } finally {
      setLoadingWeeklyValueSummary(false);
    }
  }

  const ambHex = openValue ? ((VALUE_META[openValue.title] || {}).hex || "#14b8a6") : "#14b8a6";
  const ambIcons = openValue ? [(VALUE_META[openValue.title] || {}).icon || Heart, Heart, Trophy] : [Heart, Trophy, Users];
  return (
    <>
    <FxStyles />
    <FxAmbience hex={ambHex} hex2={openValue ? "#14b8a6" : "#22c55e"} hex3={openValue ? "#22c55e" : "#38bdf8"} icons={ambIcons} dots particles={12} />
    {milestoneBanner && (
      <div aria-live="polite" className="fixed left-0 right-0 top-16 z-[60] flex justify-center pointer-events-none px-4" style={{ animation: "fxBanner 4.3s ease-out both" }}>
        <div className="rounded-2xl px-5 py-3 flex items-center gap-3" style={{ background: "linear-gradient(120deg, #f97316, #22c55e)", boxShadow: "0 10px 40px -8px #f97316aa" }}>
          <Flame size={24} className="text-white" />
          <div>
            <div className="text-[10px] font-black text-white/80 uppercase">אבן דרך חדשה</div>
            <div className="text-[15px] font-black text-white">{milestoneBanner} ימי רצף ברצף!</div>
          </div>
        </div>
      </div>
    )}
    <div className="fx-root p-4 space-y-3 relative" onPointerDown={(e) => fxTouchRing(e, ambHex)}>
      <>
      <style>{`
        @keyframes vlFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes vlConic { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes vlDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(5px,-9px); opacity: 0.65; } }
        @keyframes vlPop { 0% { transform: scale(0.4); opacity: 0; } 60% { transform: scale(1.25); } 100% { transform: scale(1); opacity: 1; } }
        @keyframes vlShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
        @keyframes vlPulse { 0%, 100% { box-shadow: 0 0 0 0 var(--vc, transparent); } 50% { box-shadow: 0 0 14px 2px var(--vc, transparent); } }
        @keyframes vlSparkle { 0% { transform: translateY(0) scale(0.5); opacity: 1; } 100% { transform: translateY(-34px) scale(1.2); opacity: 0; } }
        @keyframes vlFlame { 0%, 100% { transform: scale(1) rotate(-3deg); } 50% { transform: scale(1.15) rotate(3deg); } }
        @keyframes vlSkeleton { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.7; } }
        @keyframes vlCorner { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.75; } }
      `}</style>
      {(() => {
        const WEEKDAYS = ["א", "ב", "ג", "ד", "ה", "ו", "ש"];
        const todayKeyV = toKey(new Date());
        const dayKeyOf = (iso) => toKey(new Date(iso));
        const metaOf = (v) => VALUE_META[v?.title] || { icon: Heart, hex: "#14b8a6" };
        const copyText = (t) => { try { navigator.clipboard?.writeText(t); showToast?.("הועתק", "success"); } catch (err) {} };
        const fmtDate = (iso) => new Date(iso).toLocaleString("he-IL", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
        const clamp = (n) => ({ display: "-webkit-box", WebkitLineClamp: n, WebkitBoxOrient: "vertical", overflow: "hidden" });

        const entriesByValue = {};
        valuesAllEntries.forEach((e) => { (entriesByValue[e.valueId] = entriesByValue[e.valueId] || []).push(e); });
        const weekAgoMs = Date.now() - 7 * 86400000;
        const weekEntries = valuesAllEntries.filter((e) => new Date(e.createdAt).getTime() >= weekAgoMs);
        const engagedWeekIds = [...new Set(weekEntries.map((e) => e.valueId))];
        const daysWithEntries = new Set(valuesAllEntries.map((e) => dayKeyOf(e.createdAt)));
        const writtenToday = daysWithEntries.has(todayKeyV);
        const todayCount = valuesAllEntries.filter((e) => dayKeyOf(e.createdAt) === todayKeyV).length;
        let streak = 0;
        { const d = new Date(); if (!daysWithEntries.has(toKey(d))) d.setDate(d.getDate() - 1); while (daysWithEntries.has(toKey(d))) { streak++; d.setDate(d.getDate() - 1); } }
        const last7 = Array.from({ length: 7 }).map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return { key: toKey(d), label: WEEKDAYS[d.getDay()], has: daysWithEntries.has(toKey(d)), isToday: i === 6 }; });
        const lastWritten = (vid) => { const arr = entriesByValue[vid]; return arr && arr.length ? Math.max(...arr.map((e) => new Date(e.createdAt).getTime())) : 0; };
        const suggested = [...coreValues].sort((a, b) => lastWritten(a.id) - lastWritten(b.id))[0];

        const pushRecent = (id) => setValueRecent((prev) => { const next = [id, ...prev.filter((x) => x !== id)].slice(0, 4); try { localStorage.setItem("sayert_value_recent", JSON.stringify(next)); } catch (err) {} return next; });
        const toggleFav = (id, ev) => { ev?.stopPropagation(); setValueFavorites((prev) => { const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]; try { localStorage.setItem("sayert_value_favs", JSON.stringify(next)); } catch (err) {} return next; }); };
        const openTrack = (v) => { pushRecent(v.id); return openValueTracking(v); };
        const openStory = (v) => { pushRecent(v.id); return openValueStories(v); };
        const toggleRead = (id) => setReadStories((prev) => { const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]; try { localStorage.setItem("sayert_read_stories", JSON.stringify(next)); } catch (err) {} return next; });

        if (!coreValuesLoaded) {
          return (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => <div key={i} className="h-24 rounded-2xl bg-zinc-900" style={{ animation: `vlSkeleton 1.4s ease-in-out ${i * 0.15}s infinite` }} />)}
            </div>
          );
        }
        if (coreValues.length === 0) {
          return (
            <div className="rounded-2xl bg-zinc-900/60 p-8 text-center">
              <Heart size={28} className="text-teal-400 mx-auto mb-2" />
              <div className="text-[13px] text-zinc-500">עדיין לא הוגדרו ערכים. ברגע שיפורסמו, הם יופיעו כאן.</div>
            </div>
          );
        }

        /* =============================== VALUE PAGE =============================== */
        if (openValue) {
          const meta = metaOf(openValue);
          const hex = meta.hex;
          const VIcon = meta.icon;
          const idx = coreValues.findIndex((v) => v.id === openValue.id);
          const prevV = coreValues[(idx - 1 + coreValues.length) % coreValues.length];
          const nextV = coreValues[(idx + 1) % coreValues.length];
          const isFav = valueFavorites.includes(openValue.id);
          const len = valueEntryText.length;
          const shownEntries = entryFilter === "today" ? valueEntries.filter((e) => dayKeyOf(e.createdAt) === todayKeyV) : valueEntries;
          const valueDays = new Set(valueEntries.map((e) => dayKeyOf(e.createdAt)));
          let valueStreak = 0;
          { const d = new Date(); if (!valueDays.has(toKey(d))) d.setDate(d.getDate() - 1); while (valueDays.has(toKey(d))) { valueStreak++; d.setDate(d.getDate() - 1); } }
          const STARTERS = ["מה עשיתי היום שמבטא את הערך הזה?", "רגע שבו היה לי קשה לפעול לפי הערך", "מה אני רוצה לשפר בערך הזה?", "מי מעורר בי השראה בערך הזה ולמה?"];
          const goPrevNext = (v) => (valueSubView === "stories" ? openStory(v) : openTrack(v));

          return (
            <div className="space-y-3 fx-stagger">
              <div className="flex items-center gap-2" style={{ animation: "vlFadeUp 0.3s ease-out both" }}>
                <button onClick={() => setOpenValue(null)} className="flex items-center gap-1 text-zinc-400 text-sm font-bold"><ChevronRight size={15} /> כל הערכים</button>
                <div className="mr-auto flex items-center gap-1.5">
                  <button aria-label="חזרה" onClick={() => goPrevNext(prevV)} className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400"><ChevronRight size={14} /></button>
                  <button aria-label="הבא" onClick={() => goPrevNext(nextV)} className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400"><ChevronLeft size={14} /></button>
                  <button aria-label="מועדפים" onClick={(ev) => toggleFav(openValue.id, ev)} className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center"><Star size={14} className={isFav ? "text-amber-400" : "text-zinc-600"} fill={isFav ? "#fbbf24" : "none"} /></button>
                </div>
              </div>

              <div className="relative rounded-3xl overflow-hidden p-5" style={{ background: `radial-gradient(ellipse 130% 90% at 25% -15%, ${hex}30, transparent 65%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${hex}45 inset`, animation: "vlFadeUp 0.35s ease-out 0.03s both" }}>
                <FxFrame hex={hex} hex2="#14b8a6" />
                <HudCorners hex={hex} corners={4} inset={10} />
                <div aria-hidden="true" className="absolute top-2 left-4 pointer-events-none select-none font-black leading-none tabular-nums" style={{ fontSize: 60, color: `${hex}16` }}>{String(idx + 1).padStart(2, "0")}<span style={{ fontSize: 20 }}>/{String(coreValues.length).padStart(2, "0")}</span></div>
                <VIcon size={170} className="absolute -bottom-6 -left-6 pointer-events-none opacity-[0.06]" style={{ color: hex }} />
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="absolute w-1 h-1 rounded-full pointer-events-none" style={{ backgroundColor: hex, left: `${(i * 27 + 12) % 88}%`, top: `${(i * 19 + 10) % 50}%`, animation: `vlDust ${4 + i}s ease-in-out ${i * 0.3}s infinite` }} />
                ))}
                <div className="relative flex items-center gap-3.5">
                  <div className="relative w-16 h-16 shrink-0">
                    <div className="absolute -inset-1.5 rounded-2xl opacity-50" style={{ background: `conic-gradient(from 0deg, ${hex}, transparent 35%, transparent 65%, ${hex})`, animation: "vlConic 6s linear infinite" }} />
                    <div className="absolute inset-0 rounded-2xl bg-black border-2 flex items-center justify-center" style={{ borderColor: hex, boxShadow: `0 0 18px 2px ${hex}55` }}>
                      <VIcon size={28} style={{ color: hex }} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-2xl font-black" style={{ backgroundImage: `linear-gradient(90deg, #ffffff, ${hex})`, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>{openValue.title}</div>
                    <div className="w-10 h-0.5 rounded-full my-1.5" style={{ background: `linear-gradient(90deg, ${hex}, transparent)` }} />
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10.5px] font-bold rounded-full px-2 py-0.5" style={{ backgroundColor: `${hex}20`, color: hex }}>{valueEntries.length} הודעות</span>
                      {valueStreak > 0 && <span className="text-[10.5px] font-bold rounded-full px-2 py-0.5 flex items-center gap-1" style={{ backgroundColor: "#f9731620", color: "#fb923c" }}><Flame size={10} /> {valueStreak} ימי רצף</span>}
                    </div>
                  </div>
                </div>
                <div className="relative flex items-center justify-center gap-1.5 mt-4" aria-label={`ערך ${idx + 1} מתוך ${coreValues.length}`}>
                  {coreValues.map((cv, ci) => (
                    <span key={cv.id} className="rounded-full transition-all duration-300" style={{ width: ci === idx ? 18 : 6, height: 6, backgroundColor: ci === idx ? hex : "#3f3f46", boxShadow: ci === idx ? `0 0 8px ${hex}` : "none" }} />
                  ))}
                </div>
                <div className="relative mt-3 rounded-xl bg-black/30 p-3.5 pr-4 overflow-hidden" style={{ borderRight: `3px solid ${hex}` }}>
                  <span aria-hidden="true" className="absolute -top-2 left-2 text-5xl font-black leading-none pointer-events-none select-none" style={{ color: `${hex}18` }}>❝</span>
                  <div className="text-[13px] text-zinc-300 leading-relaxed">{openValue.body}</div>
                </div>
              </div>

              <div className="relative grid grid-cols-2 gap-1.5 bg-zinc-950 border border-zinc-800 rounded-2xl p-1 overflow-hidden">
                <div className="absolute top-1 bottom-1 rounded-xl pointer-events-none transition-all duration-500" style={{ width: "calc(50% - 6px)", right: valueSubView === "track" ? "4px" : "calc(50% + 2px)", background: `linear-gradient(120deg, ${hex}, ${hex}bb)`, boxShadow: `0 0 14px 1px ${hex}70` }} />
                {[["track", "מעקב יומי", Edit2], ["stories", "סיפורים", BookOpen]].map(([id, label, TabIcon]) => (
                  <button key={id} onClick={() => (id === "track" ? openTrack(openValue) : openStory(openValue))} className="relative flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-bold transition-colors duration-300 active:scale-95" style={{ color: valueSubView === id ? "#000" : "#71717a" }}>
                    <TabIcon size={14} /> {label}
                  </button>
                ))}
              </div>

              {valueSubView === "track" && (
                <div key="track" className="space-y-3" style={{ animation: "fxSlideIn 0.35s ease-out both" }}>
                  <div className="relative rounded-2xl p-3.5" style={{ background: "var(--card-base)", boxShadow: `0 0 0 1.5px ${hex}30 inset`, animation: "vlFadeUp 0.35s ease-out 0.06s both" }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[12px] font-black text-zinc-200">מה קרה היום שנוגע ל{openValue.title}?</span>
                      <FxRing size={30} stroke={3} pct={(len / 600) * 100} hex={len > 540 ? "#f59e0b" : hex}><span className="text-[8px] font-black tabular-nums" style={{ color: len > 540 ? "#f59e0b" : "#a1a1aa" }}>{600 - len}</span></FxRing>
                    </div>
                    <textarea
                      ref={taRef}
                      value={valueEntryText}
                      onChange={(ev) => setValueEntryText(ev.target.value)}
                      onKeyDown={(ev) => { if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") submitValueEntry(); }}
                      maxLength={600}
                      rows={4}
                      placeholder={`כתוב כאן על ${openValue.title}: מקרה, תחושה, שאלה או החלטה...`}
                      className="w-full bg-zinc-950 border rounded-xl px-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 resize-none focus:outline-none transition-all duration-300"
                      style={{ borderColor: valueEntryText ? `${hex}80` : "#3f3f46", boxShadow: valueEntryText ? `0 0 0 3px ${hex}22` : "none" }}
                    />
                    <div className="flex gap-1.5 overflow-x-auto py-2" style={{ scrollbarWidth: "none" }}>
                      {STARTERS.map((s) => (
                        <button key={s} onClick={() => setValueEntryText((t) => (t ? `${t}\n${s} ` : `${s} `))} className="shrink-0 text-[10.5px] font-bold rounded-full px-2.5 py-1.5 border active:scale-95 transition" style={{ borderColor: `${hex}45`, color: hex, backgroundColor: `${hex}10` }}>
                          {s}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={submitValueEntry}
                      disabled={savingValueEntry || !valueEntryText.trim()}
                      className="relative w-full rounded-xl py-3 font-black text-[14px] flex items-center justify-center gap-2 overflow-hidden disabled:opacity-40 active:scale-[0.97] transition"
                      style={{ background: `linear-gradient(135deg, ${hex}, ${hex}bb)`, color: "#000" }}
                    >
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)", animation: "vlShimmer 3s ease-in-out infinite" }} />
                      </div>
                      {savingValueEntry ? <Loader2 size={15} className="relative animate-spin" /> : <Bot size={15} className="relative" />}
                      <span className="relative">{savingValueEntry ? "ה-AI חושב..." : "שלח וקבל תגובה"}</span>
                    </button>
                    {valueJustSaved && (
                      <div className="absolute inset-x-0 bottom-14 pointer-events-none flex justify-center gap-3">
                        {["✨", "⭐", "✨", "💫", "✨"].map((s, i) => <span key={i} className="text-lg" style={{ animation: `vlSparkle 0.9s ease-out ${i * 0.08}s both` }}>{s}</span>)}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[["all", "כל ההודעות"], ["today", "היום"]].map(([id, label]) => (
                      <button key={id} onClick={() => setEntryFilter(id)} className="text-[11px] font-bold rounded-full px-3 py-1.5 border transition" style={entryFilter === id ? { backgroundColor: `${hex}22`, borderColor: hex, color: hex } : { borderColor: "#3f3f46", color: "#71717a" }}>{label}</button>
                    ))}
                    <span className="mr-auto text-[10px] text-zinc-600 tabular-nums">{shownEntries.length} מוצגות</span>
                  </div>

                  {loadingValueEntries ? (
                    <div className="space-y-2.5">
                      {[0, 1].map((i) => <div key={i} className="h-20 rounded-xl bg-zinc-900" style={{ animation: `vlSkeleton 1.3s ease-in-out ${i * 0.15}s infinite` }} />)}
                    </div>
                  ) : shownEntries.length === 0 && !savingValueEntry ? (
                    <div className="rounded-2xl bg-zinc-900/50 p-7 text-center" style={{ animation: "vlFadeUp 0.35s ease-out both" }}>
                      <div className="w-12 h-12 rounded-2xl mx-auto mb-2.5 flex items-center justify-center" style={{ backgroundColor: `${hex}18`, animation: "fxFloat 3s ease-in-out infinite" }}><Edit2 size={20} style={{ color: hex }} /></div>
                      <div className="text-[13px] font-bold text-zinc-300 mb-0.5">{entryFilter === "today" ? "עוד לא כתבת היום על הערך הזה" : "עוד לא כתבת על הערך הזה"}</div>
                      <div className="text-[11px] text-zinc-600">כל הודעה שתשלח תקבל תגובה אישית מה-AI ותיכנס לסיכום השבועי</div>
                    </div>
                  ) : (
                    <div className="relative pr-4">
                      <div className="absolute right-[5px] top-1 bottom-1 w-0.5 rounded-full" style={{ backgroundColor: `${hex}30` }} />
                      <div className="space-y-3.5">
                        {savingValueEntry && (
                          <div className="rounded-xl p-3 bg-zinc-900" style={{ animation: "vlSkeleton 1.2s ease-in-out infinite" }}>
                            <div className="h-2.5 w-2/3 rounded bg-zinc-800 mb-2" />
                            <div className="h-2.5 w-1/2 rounded bg-zinc-800 mb-2" />
                            <span className="text-[10px] font-bold text-teal-400">ה-AI חושב על מה שכתבת...</span>
                          </div>
                        )}
                        {shownEntries.map((en, i) => {
                          const expanded = expandedEntries[en.id];
                          const long = en.entryText.length > 140;
                          const confirming = confirmDeleteEntryId === en.id;
                          return (
                            <div key={en.id} className="relative" style={{ animation: `vlFadeUp 0.3s ease-out ${Math.min(i, 6) * 0.05}s both` }}>
                              <div className="absolute right-[-15.5px] top-1.5 w-3 h-3 rounded-full border-2 border-black" style={{ backgroundColor: hex }} />
                              <div className="text-[10px] text-zinc-600 mb-1 flex items-center gap-1.5"><span className="rounded-full px-1.5 py-0.5 text-[9px] font-black tabular-nums" style={{ backgroundColor: `${hex}20`, color: hex }}>#{valueEntries.length - valueEntries.findIndex((x) => x.id === en.id)}</span><Clock size={9} /> {fmtDate(en.createdAt)}</div>
                              <div className="rounded-xl p-3" style={{ background: "#0f0f10", boxShadow: `0 0 0 1px ${hex}25 inset` }}>
                                <div className="text-[12.5px] text-zinc-200 leading-relaxed whitespace-pre-wrap" style={!expanded && long ? clamp(3) : undefined}>{en.entryText}</div>
                                {long && (
                                  <button onClick={() => setExpandedEntries((p) => ({ ...p, [en.id]: !p[en.id] }))} className="text-[10.5px] font-bold mt-1" style={{ color: hex }}>{expanded ? "הצג פחות" : "הצג הכל"}</button>
                                )}
                                {en.aiResponse && (
                                  <div className="mt-2.5 rounded-lg p-2.5 flex items-start gap-2" style={{ background: "linear-gradient(120deg, #14b8a614, transparent 80%)", borderRight: "3px solid #14b8a6" }}>
                                    <span className="relative w-6 h-6 rounded-full bg-black flex items-center justify-center shrink-0" style={{ boxShadow: "0 0 0 1.5px #14b8a6" }}>
                                      <span aria-hidden="true" className="absolute inset-0 rounded-full" style={{ boxShadow: "0 0 0 1.5px #14b8a6", animation: "fxPing 2.4s ease-out infinite" }} />
                                      <Bot size={12} className="text-teal-400" />
                                    </span>
                                    <div className="flex-1 min-w-0">
                                      <div className="text-[9px] font-black text-teal-400 mb-0.5">AI</div>
                                      <div className="text-[12px] text-zinc-300 leading-relaxed">{typingEntryId === en.id ? <FxTypewriter text={en.aiResponse} /> : en.aiResponse}</div>
                                    </div>
                                  </div>
                                )}
                                <div className="flex items-center gap-3 mt-2.5">
                                  <button onClick={() => copyText(en.entryText)} className="text-[10px] font-bold text-zinc-500 flex items-center gap-1"><Copy size={10} /> העתק</button>
                                  {en.aiResponse && <button onClick={() => copyText(en.aiResponse)} className="text-[10px] font-bold text-teal-400/80 flex items-center gap-1"><Bot size={10} /> העתק תגובה</button>}
                                  <button
                                    onClick={async () => {
                                      if (!confirming) { setConfirmDeleteEntryId(en.id); return; }
                                      try {
                                        await deleteValueEntry(en.id);
                                        setValueEntries((prev) => prev.filter((x) => x.id !== en.id));
                                        setValuesAllEntries((prev) => prev.filter((x) => x.id !== en.id));
                                        showToast?.("נמחק", "success");
                                      } catch (err) { showToast?.("שגיאה במחיקה", "error"); }
                                      setConfirmDeleteEntryId(null);
                                    }}
                                    className="mr-auto text-[10px] font-bold flex items-center gap-1"
                                    style={{ color: confirming ? "#ef4444" : "#52525b" }}
                                  >
                                    <Trash2 size={10} /> {confirming ? "לחץ שוב למחיקה" : "מחק"}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {valueSubView === "stories" && (
                loadingValueStory ? (
                  <div className="space-y-2.5">
                    {[0, 1, 2].map((i) => <div key={i} className="h-6 rounded bg-zinc-900" style={{ width: `${90 - i * 15}%`, animation: `vlSkeleton 1.3s ease-in-out ${i * 0.15}s infinite` }} />)}
                  </div>
                ) : !valueStory ? (
                  <div className="rounded-2xl bg-zinc-900/50 p-7 text-center">
                    <BookOpen size={26} className="mx-auto mb-2" style={{ color: hex, animation: "fxFloat 3s ease-in-out infinite" }} />
                    <div className="text-[13px] font-bold text-zinc-300">עדיין אין סיפור לערך הזה</div>
                    <div className="text-[11px] text-zinc-600 mt-0.5">סיפורים חדשים מתווספים כל הזמן</div>
                  </div>
                ) : (() => {
                  const words = valueStory.split(/\s+/).length;
                  const mins = Math.max(1, Math.ceil(words / 180));
                  const isRead = readStories.includes(openValue.id);
                  const sentences = valueStory.match(/[^.!?]+[.!?]+["”]?\s*|[^.!?]+$/g) || [valueStory];
                  const paras = [];
                  for (let k = 0; k < sentences.length; k += 2) paras.push(sentences.slice(k, k + 2).join("").trim());
                  return (
                    <div key="stories" className="space-y-3" style={{ animation: "fxSlideIn 0.35s ease-out both" }}>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold text-zinc-500 flex items-center gap-1"><Clock size={11} /> {mins} דק׳ קריאה</span>
                        {isRead && <span className="text-[10.5px] font-bold rounded-full px-2 py-0.5 flex items-center gap-1" style={{ backgroundColor: "#10b98120", color: "#10b981", animation: "vlPop 0.35s ease-out" }}><Check size={10} /> נקרא</span>}
                        <div className="mr-auto flex items-center gap-1">
                          <button onClick={() => setStoryFontScale((s) => Math.max(0.85, s - 0.1))} className="w-7 h-7 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 text-[11px] font-bold">א-</button>
                          <button onClick={() => setStoryFontScale((s) => Math.min(1.4, s + 0.1))} className="w-7 h-7 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 text-[14px] font-bold">א+</button>
                        </div>
                      </div>
                      <div className="relative rounded-2xl p-5 pr-6 overflow-hidden" style={{ background: `linear-gradient(150deg, ${hex}14, transparent 60%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${hex}30 inset`, borderRight: `4px solid ${hex}` }}>
                        <div aria-hidden="true" className="absolute top-0 right-3 w-5 h-9 pointer-events-none" style={{ background: isRead ? "#10b981" : hex, clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)", boxShadow: `0 0 10px ${isRead ? "#10b981" : hex}88` }} />
                        <div className="absolute top-1 left-3 text-7xl font-black leading-none pointer-events-none select-none" style={{ color: `${hex}18` }}>”</div>
                        <div className="relative flex flex-col items-center mb-4">
                          <div className="w-14 h-[72px] rounded-t-full flex items-center justify-center" style={{ background: `linear-gradient(180deg, ${hex}40, ${hex}10)`, boxShadow: `0 0 0 1.5px ${hex}55 inset, 0 0 22px ${hex}33` }}>
                            <VIcon size={24} style={{ color: hex }} />
                          </div>
                          <div className="text-[10px] font-black uppercase mt-2" style={{ color: hex }}>סיפור על {openValue.title}</div>
                        </div>
                        <div className="relative text-zinc-200 leading-9" style={{ fontSize: `${16 * storyFontScale}px` }}>
                          {paras.map((p, pi) => (
                            <div key={pi}>
                              {pi > 0 && (
                                <div aria-hidden="true" className="flex items-center justify-center gap-2 my-3">
                                  <span className="h-px w-8" style={{ background: `linear-gradient(270deg, ${hex}77, transparent)` }} />
                                  <span className="text-sm" style={{ color: hex }}>❦</span>
                                  <span className="h-px w-8" style={{ background: `linear-gradient(90deg, ${hex}77, transparent)` }} />
                                </div>
                              )}
                              <p>{pi === 0 && <span className="float-right text-5xl font-black leading-none ml-2 mt-1" style={{ color: hex }}>{p.charAt(0)}</span>}{pi === 0 ? p.slice(1) : p}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => toggleRead(openValue.id)} className="rounded-xl py-2.5 text-[12px] font-bold border transition active:scale-95" style={isRead ? { borderColor: "#10b98160", color: "#10b981", backgroundColor: "#10b98112" } : { borderColor: "#3f3f46", color: "#a1a1aa" }}>
                          {isRead ? "סימנתי כנקרא" : "סמן כנקרא"}
                        </button>
                        <button onClick={() => { const pre = `קראתי את הסיפור על ${openValue.title} וזה גרם לי לחשוב ש`; openTrack(openValue).then(() => setValueEntryText(pre)); }} className="rounded-xl py-2.5 text-[12px] font-black active:scale-95 transition flex items-center justify-center gap-1.5" style={{ background: `linear-gradient(135deg, ${hex}, ${hex}bb)`, color: "#000" }}>
                          <Edit2 size={12} /> כתוב מה חשבת
                        </button>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          );
        }

        /* =============================== VALUES HOME =============================== */
        const tableRows = coreValues.filter((v) => engagedWeekIds.includes(v.id)).map((v) => {
          const ents = weekEntries.filter((e) => e.valueId === v.id);
          return { v, count: ents.length, latest: ents[0], meta: metaOf(v) };
        });
        const maxCount = Math.max(1, ...tableRows.map((r) => r.count));
        const engagedCount = engagedWeekIds.length;

        let list = coreValues.filter((v) => !valueSearch.trim() || v.title.includes(valueSearch.trim()));
        if (valueFilter === "today") list = list.filter((v) => (entriesByValue[v.id] || []).some((e) => dayKeyOf(e.createdAt) === todayKeyV));
        if (valueFilter === "notyet") list = list.filter((v) => !(entriesByValue[v.id] || []).some((e) => dayKeyOf(e.createdAt) === todayKeyV));
        list.sort((a, b) => {
          const fa = valueFavorites.includes(a.id) ? 0 : 1;
          const fb = valueFavorites.includes(b.id) ? 0 : 1;
          if (fa !== fb) return fa - fb;
          if (valueSort === "active") return (entriesByValue[b.id] || []).length - (entriesByValue[a.id] || []).length;
          return a.title.localeCompare(b.title, "he");
        });
        const shareText = weeklyValueSummary ? `סיכום ערכי שבועי\n${tableRows.map((r) => `${r.v.title}: ${r.count} הודעות`).join("\n")}\n\n${weeklyValueSummary.reasoning}` : "";

        // ---- data for the growth card and the charts ----
        const fxStats = fxStreakStats(valuesAllEntries);
        const totalEntries = valuesAllEntries.length;
        const lvl = fxLevelFor(totalEntries);
        const touchedCount = Object.keys(entriesByValue).length;
        const perValueWeek = coreValues.map((v) => ({ v, meta: metaOf(v), count: weekEntries.filter((e) => e.valueId === v.id).length }));
        const weekMax = Math.max(1, ...perValueWeek.map((x) => x.count));
        const radarItems = perValueWeek.map((x) => ({ label: x.v.title.split(" ")[0], value: x.count / weekMax, hex: x.meta.hex }));
        const donutSegs = perValueWeek.filter((x) => x.count > 0).map((x) => ({ value: x.count, hex: x.meta.hex }));
        const perDayCounts = last7.map((d) => weekEntries.filter((e) => dayKeyOf(e.createdAt) === d.key).length);
        const dayMax = Math.max(1, ...perDayCounts);
        const topValueId = perValueWeek.reduce((best, x) => (x.count > (best?.count || 0) ? x : best), null)?.v.id;

        return (
          <div className="space-y-3 fx-stagger">
            <div className="relative rounded-3xl overflow-hidden p-5 tech-grid" style={{ background: "radial-gradient(ellipse 130% 90% at 25% -15%, #14b8a630, transparent 65%), var(--card-base)", boxShadow: "0 0 0 1.5px #14b8a645 inset", animation: "vlFadeUp 0.35s ease-out both" }}>
              <FxFrame hex="#14b8a6" hex2="#22c55e" />
              <HudCorners hex="#14b8a6" corners={4} inset={10} />
              {[["top-3 right-1/3", 8, 0], ["top-10 left-8", 6, 1.2], ["bottom-8 right-14", 7, 2.1], ["top-16 right-5", 5, 0.6]].map(([pos, sz, dl], i) => (
                <span key={i} aria-hidden="true" className={`absolute ${pos} pointer-events-none leading-none`} style={{ fontSize: sz, color: i % 2 ? "#22c55e" : "#fff", animation: `fxTwinkle ${3 + (i % 3)}s ease-in-out ${dl}s infinite` }}>✦</span>
              ))}
              <div aria-hidden="true" className="absolute top-0 left-8 right-8 h-px pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)" }} />
              <div aria-hidden="true" className="absolute bottom-0 left-6 right-6 h-[2px] pointer-events-none" style={{ background: "linear-gradient(90deg, transparent, #14b8a6, #22c55e, transparent)", animation: "fxBreathe 4s ease-in-out infinite" }} />
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="absolute w-1 h-1 rounded-full pointer-events-none" style={{ backgroundColor: "#14b8a6", left: `${(i * 23 + 8) % 90}%`, top: `${(i * 31 + 10) % 55}%`, animation: `vlDust ${4 + i}s ease-in-out ${i * 0.3}s infinite` }} />
              ))}
              <div className="relative flex items-center gap-3.5">
                <div className="relative w-14 h-14 shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl opacity-50" style={{ background: "conic-gradient(from 0deg, #14b8a6, transparent 35%, transparent 65%, #14b8a6)", animation: "vlConic 6s linear infinite" }} />
                  <div className="absolute inset-0 rounded-2xl bg-black border-2 border-teal-500/70 flex items-center justify-center" style={{ boxShadow: "0 0 18px 2px #14b8a650" }}>
                    <Heart size={24} className="text-teal-400" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xl font-black" style={{ backgroundImage: "linear-gradient(90deg, #ffffff, #5eead4, #22c55e)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>עבודה ערכית</div>
                  <div className="w-10 h-0.5 rounded-full my-1" style={{ background: "linear-gradient(90deg, #14b8a6, #22c55e)" }} />
                  <div className="text-[12px] text-zinc-500 leading-snug">כתוב על ערך, קבל תגובה מה-AI, וקרא סיפורים</div>
                </div>
                <div className="flex flex-col items-center shrink-0">
                  <Flame size={Math.round(22 + Math.min(12, streak * 1.5))} className={streak > 0 ? "text-orange-400" : "text-zinc-700"} style={streak > 0 ? { animation: `vlFlame ${Math.max(0.6, 1.6 - streak * 0.08).toFixed(2)}s ease-in-out infinite`, filter: `drop-shadow(0 0 ${6 + Math.min(14, streak * 2)}px #f97316aa)` } : undefined} />
                  <AnimatedNumber value={streak} className="text-lg font-black text-zinc-100 tabular-nums leading-none" />
                  <span className="text-[9px] text-zinc-500 font-bold">ימי רצף</span>
                </div>
              </div>

              <div className="relative flex items-center justify-between gap-1 mt-4">
                {last7.map((d) => (
                  <div key={d.key} className="flex flex-col items-center gap-1 flex-1">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center" style={d.has ? { background: "linear-gradient(135deg, #14b8a6, #22c55e)", color: "#fff", boxShadow: "0 0 8px #14b8a680", animation: d.isToday ? "vlPop 0.4s ease-out" : undefined } : { backgroundColor: "#18181b", boxShadow: d.isToday ? "0 0 0 1.5px #14b8a660 inset" : undefined }}>
                      {d.has && <Check size={12} />}
                    </div>
                    <span className={`text-[9px] font-bold ${d.isToday ? "text-teal-400" : "text-zinc-600"}`}>{d.label}</span>
                  </div>
                ))}
              </div>

              <div className="relative grid grid-cols-2 gap-2 mt-4">
                <div className="rounded-xl bg-black/30 p-2.5 flex items-center gap-2.5">
                  <div className="relative w-9 h-9 shrink-0">
                    <svg viewBox="0 0 36 36" className="-rotate-90">
                      <circle cx="18" cy="18" r="15" fill="none" stroke="#27272a" strokeWidth="3.5" />
                      <circle cx="18" cy="18" r="15" fill="none" stroke={writtenToday ? "#10b981" : "#14b8a6"} strokeWidth="3.5" strokeDasharray={`${writtenToday ? 94 : 0} 94`} strokeLinecap="round" style={{ transition: "stroke-dasharray 0.6s ease-out" }} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">{writtenToday ? <Check size={14} className="text-emerald-400" /> : <span className="text-[10px] font-black text-teal-400">0</span>}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-black text-zinc-200">יעד יומי</div>
                    <div className="text-[10px] text-zinc-500">{writtenToday ? `${todayCount} הודעות היום` : "עוד לא כתבת היום"}</div>
                  </div>
                </div>
                <div className="rounded-xl bg-black/30 p-2.5">
                  <div className="flex items-center justify-between text-[11px] font-black text-zinc-200 mb-1.5">
                    <span>יעד שבועי</span>
                    <span className="text-teal-400 tabular-nums">{Math.min(engagedCount, 3)}/3 ערכים</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(100, (engagedCount / 3) * 100)}%`, background: "linear-gradient(90deg, #14b8a6, #22c55e)", boxShadow: "0 0 8px #14b8a6" }} />
                  </div>
                  <div className="text-[9px] text-zinc-500 mt-1">{engagedCount >= 3 ? "יעד השבוע הושג" : "כתוב על 3 ערכים שונים השבוע"}</div>
                </div>
              </div>
            </div>

            {suggested && (
              <button
                onClick={() => openTrack(suggested)}
                className="relative w-full text-right rounded-2xl p-3.5 flex items-center gap-3 overflow-hidden active:scale-[0.98] transition"
                style={{ background: `linear-gradient(120deg, ${metaOf(suggested).hex}22, transparent 75%), var(--card-base-alt)`, boxShadow: `0 0 0 1.5px ${metaOf(suggested).hex}50 inset`, "--vc": `${metaOf(suggested).hex}80`, animation: !writtenToday ? "vlPulse 2.4s ease-in-out infinite" : "vlFadeUp 0.35s ease-out 0.05s both" }}
              >
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)", animation: "vlShimmer 4s ease-in-out infinite" }} />
                </div>
                <div className="relative w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${metaOf(suggested).hex}22`, boxShadow: `0 0 0 1.5px ${metaOf(suggested).hex}55 inset` }}>
                  {(() => { const SI = metaOf(suggested).icon; return <SI size={18} style={{ color: metaOf(suggested).hex }} />; })()}
                </div>
                <div className="relative flex-1 min-w-0">
                  <div className="text-[10px] font-black uppercase" style={{ color: metaOf(suggested).hex }}>{writtenToday ? "ערך מומלץ להיום" : "עוד לא כתבת היום · מומלץ"}</div>
                  <div className="text-[14px] font-black text-zinc-100">{suggested.title}</div>
                  <div className="text-[11px] text-zinc-500">{lastWritten(suggested.id) ? `נכתב לאחרונה: ${fmtDate(new Date(lastWritten(suggested.id)).toISOString())}` : "עוד לא כתבת על הערך הזה"}</div>
                </div>
                <ChevronLeft size={16} className="relative shrink-0" style={{ color: metaOf(suggested).hex }} />
              </button>
            )}

            <HomeDivider hex="#14b8a6" />

            <div className="relative rounded-2xl overflow-hidden p-4" style={{ background: `linear-gradient(135deg, ${lvl.cur.hex}1a, transparent 70%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${lvl.cur.hex}40 inset` }}>
              <HudCorners hex={lvl.cur.hex} corners={2} inset={8} />
              <div className="relative flex items-center gap-3">
                <FxRing size={54} stroke={4} pct={lvl.pct} hex={lvl.cur.hex}>
                  <Trophy size={18} style={{ color: lvl.cur.hex }} />
                </FxRing>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-black uppercase" style={{ color: lvl.cur.hex }}>רמה {lvl.idx + 1}</div>
                  <div className="text-[16px] font-black text-zinc-50">{lvl.cur.title}</div>
                  <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden mt-1.5">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${lvl.pct}%`, background: `linear-gradient(90deg, ${lvl.cur.hex}, ${(lvl.next || lvl.cur).hex})`, boxShadow: `0 0 8px ${lvl.cur.hex}` }} />
                  </div>
                  <div className="text-[10px] text-zinc-500 mt-1">{lvl.next ? `עוד ${lvl.next.min - totalEntries} הודעות לרמה "${lvl.next.title}"` : "הגעת לרמה הגבוהה ביותר"} · לפי 30 הימים האחרונים</div>
                </div>
              </div>
              <div className="relative grid grid-cols-3 gap-2 mt-3">
                {[["הודעות", totalEntries], ["ערכים שנגעת בהם", touchedCount], ["רצף שיא", fxStats.best]].map(([label, val]) => (
                  <div key={label} className="rounded-xl bg-black/30 py-2 text-center">
                    <AnimatedNumber value={val} className="text-lg font-black text-zinc-100 tabular-nums" />
                    <div className="text-[9px] text-zinc-500 font-bold">{label}</div>
                  </div>
                ))}
              </div>
              <div className="relative flex items-center justify-between mt-3.5 px-1">
                {[3, 7, 14, 30].map((m) => {
                  const got = fxStats.best >= m;
                  return (
                    <div key={m} className="flex flex-col items-center gap-1">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center" style={got ? { background: "linear-gradient(135deg, #f97316, #22c55e)", boxShadow: "0 0 12px #f9731699", animation: "fxScaleIn 0.5s ease-out both" } : { backgroundColor: "#18181b", boxShadow: "0 0 0 1px #3f3f46 inset" }}>
                        {got ? <Flame size={15} className="text-white" /> : <Lock size={12} className="text-zinc-600" />}
                      </div>
                      <span className={`text-[9px] font-black ${got ? "text-orange-400" : "text-zinc-600"}`}>{m} ימים</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden" style={{ background: "var(--card-base)", boxShadow: "0 0 0 1.5px #14b8a635 inset", animation: "vlFadeUp 0.35s ease-out 0.1s both" }}>
              {[["top-2 right-2", "border-t-2 border-r-2"], ["top-2 left-2", "border-t-2 border-l-2"]].map(([pos, border], i) => (
                <div key={i} className={`absolute ${pos} w-3.5 h-3.5 ${border} border-teal-500/50 pointer-events-none`} style={{ animation: `vlCorner 3s ease-in-out ${i * 0.5}s infinite` }} />
              ))}
              <div className="flex items-center gap-2 p-3.5" style={{ background: "linear-gradient(120deg, #14b8a622, transparent 80%)" }}>
                <ClipboardCheck size={15} className="text-teal-400 shrink-0" />
                <div className="flex-1 text-[13px] font-black text-zinc-100">סיכום שבועי</div>
                <span className="text-[10px] text-zinc-500 tabular-nums">{engagedCount} ערכים · {weekEntries.length} הודעות</span>
                <button aria-label="צמצם" onClick={() => setSummaryCollapsed((s) => !s)} className="w-6 h-6 rounded-full bg-black/40 flex items-center justify-center text-zinc-500">
                  {summaryCollapsed ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
                </button>
              </div>
              {!summaryCollapsed && (
                <div className="p-3.5 pt-1 space-y-3">
                  {tableRows.length === 0 ? (
                    <div className="rounded-xl bg-black/30 p-5 text-center">
                      <Edit2 size={20} className="text-teal-400 mx-auto mb-1.5" />
                      <div className="text-[12px] font-bold text-zinc-300">הטבלה תתמלא ברגע שתכתוב על ערך</div>
                      <div className="text-[10.5px] text-zinc-600 mt-0.5">רק ערכים שכתבת עליהם ושקיבלו תגובה נכנסים לטבלה ולמשוב</div>
                    </div>
                  ) : (
                    <div className="rounded-xl overflow-hidden border border-zinc-800">
                      <div className="grid text-[10px] font-black text-teal-300 px-2.5 py-2" style={{ gridTemplateColumns: "1.1fr 1fr 2fr", background: "linear-gradient(90deg, #14b8a625, #14b8a608)" }}>
                        <span>ערך</span><span>הודעות</span><span>תובנת AI</span>
                      </div>
                      {tableRows.map((r, i) => {
                        const RIcon = r.meta.icon;
                        const insight = r.latest?.aiResponse ? (r.latest.aiResponse.match(/^[^.!?]*[.!?]?/)?.[0] || r.latest.aiResponse) : "אין עדיין תגובה";
                        return (
                          <button key={r.v.id} onClick={() => openTrack(r.v)} className="w-full grid items-center px-2.5 py-2.5 text-right gap-2 active:opacity-70 transition" style={{ gridTemplateColumns: "1.1fr 1fr 2fr", backgroundColor: i % 2 === 0 ? "#0a0a0a" : "#111113", animation: `vlFadeUp 0.3s ease-out ${i * 0.05}s both` }}>
                            <span className="flex items-center gap-1.5 min-w-0">
                              <RIcon size={12} className="shrink-0" style={{ color: r.meta.hex }} />
                              <span className="text-[12px] font-black truncate" style={{ color: r.meta.hex }}>{r.v.title}</span>
                            </span>
                            <span className="flex items-center gap-1.5">
                              <span className="text-[12px] font-black text-zinc-200 tabular-nums w-4">{r.count}</span>
                              <span className="flex-1 h-1.5 rounded-full bg-zinc-800 overflow-hidden"><span className="block h-full rounded-full" style={{ width: `${(r.count / maxCount) * 100}%`, backgroundColor: r.meta.hex }} /></span>
                            </span>
                            <span className="text-[10.5px] text-zinc-400 leading-snug" style={clamp(2)}>{insight}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {weeklyValueSummary ? (
                    <div className="rounded-xl p-3" style={{ background: "linear-gradient(120deg, #14b8a618, transparent 75%)", boxShadow: "0 0 0 1.5px #14b8a640 inset", animation: "vlFadeUp 0.3s ease-out both" }}>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Bot size={13} className="text-teal-400" />
                        <span className="text-[10px] font-black uppercase text-teal-400 flex-1">משוב AI שבועי</span>
                        <button aria-label="העתק" onClick={() => copyText(shareText)} className="text-zinc-500"><Copy size={12} /></button>
                        <button aria-label="רענן" onClick={getWeeklyValueSummary} disabled={loadingWeeklyValueSummary} className="text-zinc-500 disabled:opacity-50">{loadingWeeklyValueSummary ? <Loader2 size={12} className="animate-spin" /> : <RefreshCw size={12} />}</button>
                      </div>
                      <div className="text-[12px] text-zinc-300 leading-relaxed">{weeklyValueSummary.reasoning}</div>
                      {weeklyValueSummary.focusAreas?.length > 0 && (
                        <div className="mt-2.5">
                          <div className="text-[10px] font-black text-emerald-400 mb-1">התמקדת ב</div>
                          <div className="flex flex-wrap gap-1">{weeklyValueSummary.focusAreas.map((a) => <span key={a} className="text-[10.5px] font-bold rounded-full px-2 py-0.5" style={{ backgroundColor: "#10b98120", color: "#34d399" }}>{a}</span>)}</div>
                        </div>
                      )}
                      {weeklyValueSummary.missedAreas?.length > 0 && (
                        <div className="mt-2.5">
                          <div className="text-[10px] font-black text-amber-400 mb-1">כדאי לתת תשומת לב</div>
                          <div className="flex flex-wrap gap-1">{weeklyValueSummary.missedAreas.map((a) => <span key={a} className="text-[10.5px] font-bold rounded-full px-2 py-0.5" style={{ backgroundColor: "#f59e0b20", color: "#fbbf24" }}>{a}</span>)}</div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button onClick={getWeeklyValueSummary} disabled={loadingWeeklyValueSummary || tableRows.length === 0} className="w-full rounded-xl py-2.5 text-[12px] font-bold flex items-center justify-center gap-1.5 disabled:opacity-40 active:scale-[0.97] transition" style={{ color: "#5eead4", backgroundColor: "#14b8a612", boxShadow: "0 0 0 1.5px #14b8a640 inset" }}>
                      {loadingWeeklyValueSummary ? <Loader2 size={13} className="animate-spin" /> : <Bot size={13} />}
                      {loadingWeeklyValueSummary ? "ה-AI מנתח את השבוע..." : "קבל משוב AI שבועי מלא"}
                    </button>
                  )}
                </div>
              )}
            </div>

            <HomeDivider hex="#22c55e" />
            <FxSectionHead icon={Activity} title="מאזן ערכים" hex="#14b8a6" right={<span className="text-[10px] text-zinc-600 font-bold">7 ימים אחרונים</span>} />
            <div className="relative rounded-2xl overflow-hidden p-4" style={{ background: "var(--card-base)", boxShadow: "0 0 0 1.5px #14b8a630 inset" }}>
              {weekEntries.length === 0 ? (
                <div className="text-center py-5">
                  <div className="w-12 h-12 rounded-2xl mx-auto mb-2 flex items-center justify-center bg-teal-500/15" style={{ animation: "fxFloat 3s ease-in-out infinite" }}><Activity size={20} className="text-teal-400" /></div>
                  <div className="text-[12px] font-bold text-zinc-300">הגרפים יתמלאו ברגע שתכתוב על ערך</div>
                  <div className="text-[10.5px] text-zinc-600 mt-0.5">מאזן בין הערכים, התפלגות ופעילות יומית</div>
                </div>
              ) : (
                <>
                  <FxRadar items={radarItems} hex="#14b8a6" />
                  <div className="flex items-center gap-4 mt-3">
                    <FxDonut segments={donutSegs} size={112} stroke={14}>
                      <AnimatedNumber value={weekEntries.length} className="text-2xl font-black text-zinc-50 tabular-nums leading-none" />
                      <span className="text-[9px] text-zinc-500 font-bold mt-0.5">הודעות</span>
                    </FxDonut>
                    <div className="flex-1 min-w-0 space-y-1">
                      {perValueWeek.filter((x) => x.count > 0).map((x) => (
                        <div key={x.v.id} className="flex items-center gap-1.5 text-[10.5px]">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: x.meta.hex }} />
                          <span className="flex-1 truncate text-zinc-300">{x.v.title}</span>
                          <span className="tabular-nums text-zinc-500 font-bold">{x.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-end gap-1.5 h-16 mt-4">
                    {last7.map((d, i) => (
                      <div key={d.key} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                        <div className="w-full rounded-t-md" style={{ height: `${Math.max(6, (perDayCounts[i] / dayMax) * 100)}%`, background: d.isToday ? "linear-gradient(180deg, #22c55e, #14b8a6)" : "linear-gradient(180deg, #14b8a6aa, #14b8a633)", transformOrigin: "bottom", animation: `fxGrow 0.6s ease-out ${i * 0.06}s both`, opacity: perDayCounts[i] ? 1 : 0.35 }} />
                        <span className="text-[9px] text-zinc-600 font-bold">{d.label}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <FxSectionHead icon={Heart} title="הערכים שלי" hex="#22c55e" right={<span className="text-[10px] text-zinc-600 font-bold tabular-nums">{list.length}</span>} />

            <div className="relative">
              <input value={valueSearch} onChange={(ev) => setValueSearch(ev.target.value)} placeholder="חיפוש ערך..." className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pr-9 pl-8 py-2 text-[13px] text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-teal-500/40" />
              <Compass size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
              {valueSearch && <button aria-label="סגור" onClick={() => setValueSearch("")} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-600"><X size={14} /></button>}
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
              {[["all", "הכל"], ["today", "כתבתי היום"], ["notyet", "טרם כתבתי"]].map(([id, label]) => (
                <button key={id} onClick={() => setValueFilter(id)} className="shrink-0 text-[11px] font-bold rounded-full px-3 py-1.5 border transition" style={valueFilter === id ? { backgroundColor: "#14b8a622", borderColor: "#14b8a6", color: "#5eead4" } : { borderColor: "#3f3f46", color: "#71717a" }}>{label}</button>
              ))}
              <button onClick={() => setValueSort((s) => (s === "name" ? "active" : "name"))} className="shrink-0 mr-auto text-[11px] font-bold rounded-full px-3 py-1.5 border border-zinc-700 text-zinc-400">
                {valueSort === "name" ? "לפי שם" : "לפי פעילות"}
              </button>
            </div>
            {valueRecent.length > 0 && !valueSearch.trim() && (
              <div className="flex gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                {valueRecent.map((rid) => {
                  const rv = coreValues.find((x) => x.id === rid);
                  if (!rv) return null;
                  const RM = metaOf(rv);
                  return (
                    <button key={rid} onClick={() => openTrack(rv)} className="shrink-0 flex items-center gap-1.5 rounded-full pl-3 pr-2 py-1.5 border" style={{ borderColor: `${RM.hex}45`, backgroundColor: `${RM.hex}10` }}>
                      <Clock size={10} style={{ color: RM.hex }} />
                      <span className="text-[11px] font-bold" style={{ color: RM.hex }}>{rv.title}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {list.length === 0 ? (
              <div className="rounded-2xl bg-zinc-900/50 p-7 text-center text-[13px] text-zinc-500">לא נמצאו ערכים שמתאימים</div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {list.map((v, i) => {
                  const meta = metaOf(v);
                  const CardIcon = meta.icon;
                  const ents = entriesByValue[v.id] || [];
                  const doneToday = ents.some((e) => dayKeyOf(e.createdAt) === todayKeyV);
                  const isFav = valueFavorites.includes(v.id);
                  const isRead = readStories.includes(v.id);
                  const weekCount = weekEntries.filter((e) => e.valueId === v.id).length;
                  const dotDays = last7.map((d) => ents.some((e) => dayKeyOf(e.createdAt) === d.key));
                  const isTop = topValueId === v.id;
                  return (
                    <div key={v.id} {...fxTilt(7)} className="relative rounded-2xl overflow-hidden" style={{ background: `linear-gradient(150deg, ${meta.hex}24, transparent 65%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${meta.hex}38 inset`, animation: `vlFadeUp 0.35s ease-out ${i * 0.05}s backwards`, ...fxTiltStyle }}>
                      <div aria-hidden="true" className="absolute top-0 inset-x-0 h-[3px] pointer-events-none" style={{ background: `linear-gradient(90deg, transparent, ${meta.hex}, transparent)`, animation: "fxBar 3.5s ease-in-out infinite" }} />
                      <CardIcon aria-hidden="true" size={110} className="absolute -bottom-5 -left-4 pointer-events-none" style={{ color: meta.hex, opacity: 0.07 }} />
                      <div className="absolute -left-5 -bottom-5 w-16 h-16 rounded-full blur-2xl opacity-25 pointer-events-none" style={{ backgroundColor: meta.hex }} />
                      <FxSpot />
                      {isFav && (
                        <div aria-hidden="true" className="absolute top-0 left-0 w-9 h-9 pointer-events-none" style={{ background: "linear-gradient(135deg, #fbbf24 0%, #fbbf24 50%, transparent 50%)" }}>
                          <Star size={9} className="absolute top-1 left-1 text-black" fill="#000" />
                        </div>
                      )}
                      <button onClick={() => openTrack(v)} className="relative w-full text-right p-3.5 pb-2 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <FxRing size={48} stroke={3} pct={Math.min(100, (weekCount / 3) * 100)} hex={meta.hex}>
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `linear-gradient(145deg, ${meta.hex}35, ${meta.hex}12)`, boxShadow: `0 0 0 1.5px ${meta.hex}55 inset` }}>
                              <CardIcon size={17} style={{ color: meta.hex }} />
                            </div>
                          </FxRing>
                          <div className="flex items-center gap-1">
                            {isTop && <span className="w-5 h-5 rounded-full flex items-center justify-center" title="הערך הפעיל ביותר השבוע" style={{ background: "linear-gradient(135deg, #fde047, #f59e0b)", boxShadow: "0 0 8px #f59e0b99", animation: "vlPop 0.5s ease-out" }}><Trophy size={10} className="text-black" /></span>}
                            {doneToday && <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center" style={{ animation: "vlPop 0.4s ease-out" }}><Check size={11} className="text-black" /></span>}
                            <span className="text-[10px] font-bold rounded-full px-2 py-0.5 tabular-nums" style={{ backgroundColor: ents.length ? `${meta.hex}22` : "#27272a", color: ents.length ? meta.hex : "#52525b" }}>{ents.length}</span>
                          </div>
                        </div>
                        <span className="text-[14px] font-black" style={{ backgroundImage: `linear-gradient(90deg, #ffffff, ${meta.hex})`, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent" }}>{v.title}</span>
                        <span className="text-[10px] text-zinc-500 leading-snug" style={clamp(2)}>{v.body}</span>
                        <div className="flex items-center gap-1 mt-0.5" aria-label="ימים עם הודעות ב-7 הימים האחרונים">
                          {dotDays.map((on, di) => <span key={di} className="rounded-full" style={{ width: 5, height: 5, backgroundColor: on ? meta.hex : "#27272a", boxShadow: on ? `0 0 5px ${meta.hex}` : "none" }} />)}
                        </div>
                      </button>
                      <div className="relative flex items-center justify-between px-3.5 pb-3">
                        <button onClick={() => openStory(v)} className="flex items-center gap-1 text-[10.5px] font-bold" style={{ color: meta.hex }}>
                          <BookOpen size={11} /> {isRead ? "נקרא" : "סיפור"}
                        </button>
                        <button aria-label="מועדפים" onClick={(ev) => toggleFav(v.id, ev)}><Star size={13} className={isFav ? "text-amber-400" : "text-zinc-700"} fill={isFav ? "#fbbf24" : "none"} /></button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })()}
      </>
    </div>
    </>
  );
}

/* ============================== CALENDAR TAB ============================== */

function CoachChat({ warMode, showToast, profile, userId, isPremium }) {
  const STORAGE_KEY = "sayert_chat_history";
  const DAILY_LIMIT_KEY = "sayert_chat_daily_count";
  const [dailyCount, setDailyCount] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DAILY_LIMIT_KEY) || "null");
      if (saved && saved.date === toKey(new Date())) return saved.count;
    } catch (e) {}
    return 0;
  });
  const DAILY_FREE_LIMIT = 3;
  const dailyLimitReached = !isPremium && dailyCount >= DAILY_FREE_LIMIT;
  function incrementDailyCount() {
    setDailyCount((prev) => {
      const next = prev + 1;
      try { localStorage.setItem(DAILY_LIMIT_KEY, JSON.stringify({ date: toKey(new Date()), count: next })); } catch (e) {}
      return next;
    });
  }
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [{ role: "assistant", text: warMode ? "כאן מאמן החירום. איך אני יכול לעזור לך בתוכנית ה-6 שבועות?" : "היי! אני המאמן הטקטי שלך. שאל אותי על תזונה, שינה, פציעות או כל דבר אחר." }];
  });
  const DRAFT_KEY = "sayert_chat_draft";
  const [input, setInput] = useState(() => {
    try { return localStorage.getItem(DRAFT_KEY) || ""; } catch (e) { return ""; }
  });
  const [loading, setLoading] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [listening, setListening] = useState(false);
  const [justSent, setJustSent] = useState(false);
  const recognitionRef = useRef(null);
  const aiConfigured = useSupabase() || Boolean(CONFIG.GEMINI_API_KEY);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const textareaRef = useRef(null);
  const scrollRef = useRef(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [showScrollTopBtn, setShowScrollTopBtn] = useState(false);
  const [chatFontScale, setChatFontScale] = useState(1);
  const [quotedMsg, setQuotedMsg] = useState(null);
  const [chatSearch, setChatSearch] = useState("");
  const [showChatSearch, setShowChatSearch] = useState(false);

  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distanceFromBottom > 200);
    setShowScrollTopBtn(el.scrollTop > 300);
  }
  function scrollToBottom() {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }
  function scrollToTopOfChat() {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }
  function quoteMessage(text) {
    setQuotedMsg(text);
    textareaRef.current?.focus();
  }
  function shareChat() {
    const text = messages.map((m) => `${m.role === "user" ? "אני" : "מאמן"}: ${m.text}`).join("\n\n");
    if (navigator.share) { navigator.share({ text }); return; }
    navigator.clipboard?.writeText(text);
    showToast("השיחה הועתקה", "success");
  }

  // Draft auto-save: never lose what you were typing if you navigate away and back.
  useEffect(() => {
    try {
      if (input) localStorage.setItem(DRAFT_KEY, input);
      else localStorage.removeItem(DRAFT_KEY);
    } catch (e) {}
  }, [input]);

  // Voice input via the browser's native speech recognition - no extra dependency.
  function toggleVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { showToast("זיהוי קול לא נתמך בדפדפן הזה", "error"); return; }
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = "he-IL";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    rec.start();
    setListening(true);
  }

  const SUGGESTIONS = warMode
    ? ["איך לשמור על כוח בלי חדר כושר?", "כמה זמן מנוחה בין אימונים?", "מה לאכול לפני אימון בבית?"]
    : ["איך לשפר זמן ריצת 2000?", "כמה שינה אני צריך?", "מה לאכול לפני גיבוש?", "איך למנוע פציעות ברגליים?"];

  function copyMessage(text, idx) {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    });
  }
  function sendSuggestion(text) {
    send(text);
  }

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); } catch (e) {}
  }, [messages]);

  function clearChat() {
    const fresh = [{ role: "assistant", text: warMode ? "כאן מאמן החירום. איך אני יכול לעזור לך בתוכנית ה-6 שבועות?" : "היי! אני המאמן הטקטי שלך. שאל אותי על תזונה, שינה, פציעות או כל דבר אחר." }];
    setMessages(fresh);
    setConfirmClear(false);
    showToast("הצ׳אט נמחק", "success");
  }

  async function send(overrideText) {
    const raw = (overrideText ?? input).trim();
    if (!raw) return;
    if (dailyLimitReached) {
      showToast?.("הגעת למכסת 3 ההודעות היומית בגרסה החינמית - שדרג לפרימיום להודעות ללא הגבלה", "error");
      return;
    }
    incrementDailyCount();
    const text = quotedMsg ? `בהמשך למה שנאמר: "${quotedMsg.slice(0, 80)}"\n\n${raw}` : raw;
    setMessages((m) => [...m, { role: "user", text: raw, ts: Date.now() }]);
    setInput("");
    setQuotedMsg(null);
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setJustSent(true);
    setTimeout(() => setJustSent(false), 400);
    setLoading(true);
    try {
      const sys = warMode
        ? "אתה מאמן כושר קרבי עילי במצב חירום. בכל תשובה, התבסס במפורש על עקרונות מבוססי-מחקר מתחום מדעי הספורט האקדמיים (כמו עומס הדרגתי, פריודיזציה, אזורי דופק אירוביים, זמני התאוששות שריר) - ברמה הנלמדת במוסדות מובילים כמו Stanford ו-Harvard - אך תרגם אותם לשפה תומכת, פשוטה ותכליתית לבני נוער 16-19 בתוכנית אימון ביתית של 6 שבועות לקראת גיבוש. ענה בעברית קצרה מאוד וממוקדת - עד 4-5 משפטים לכל היותר, בלי הקדמות מיותרות, ברורה, מדעית אך נגישה, בלי ייעוץ רפואי מסוכן."
        : "אתה מאמן כושר קרבי עילי, מקצועי ותומך. בכל תשובה, ציין ויישם באופן מפורש עקרונות מבוססי-מחקר מתחום מדעי ביצועי הספורט (כמו עומס הדרגתי, התאוששות שרירית, אימון אינטרוולים, תזונת ספורט) - ברמה האקדמית הנלמדת במוסדות מובילים בעולם (Stanford, Harvard) - אך הסבר זאת תמיד בפשטות ובגובה העיניים לבני נוער 16-19 המתכוננים לגיבושים צבאיים. ענה בעברית קצרה מאוד וממוקדת - עד 4-5 משפטים לכל היותר, בלי הקדמות מיותרות, בלי ייעוץ רפואי מסוכן.";
      const reply = await aiChat(sys, text, messages);
      setMessages((m) => [...m, { role: "assistant", text: reply, ts: Date.now() }]);
    } catch (e) {
      if (aiConfigured) showToast(`שגיאת AI: ${e.message || "לא ידוע"} - מוצגת תשובה מקומית`, "info");
      await new Promise((r) => setTimeout(r, 300));
      setMessages((m) => [...m, { role: "assistant", text: localCoachReply(text) }]);
    } finally {
      setLoading(false);
    }
  }

  const markdownComponents = {
    p: ({ children }) => <p className="mb-2">{children}</p>,
    strong: ({ children }) => <strong className="font-black text-white">{children}</strong>,
    ul: ({ children }) => <ul className="list-disc pr-4 space-y-1 mb-2">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal pr-4 space-y-1 mb-2">{children}</ol>,
    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
    h1: ({ children }) => <div className="font-black text-base text-white mb-1.5">{children}</div>,
    h2: ({ children }) => <div className="font-black text-base text-white mb-1.5">{children}</div>,
    h3: ({ children }) => <div className="font-bold text-white mb-1">{children}</div>,
  };

  return (
    <div className="fx-root flex flex-col h-full relative">
      <FxStyles />
      <FxAmbience hex={warMode ? "#dc2626" : "#10b981"} hex2="#a855f7" hex3="#38bdf8" icons={[Bot, Target, Zap]} particles={8} dots />
      <div className="px-4 py-3 border-b flex items-center justify-between shrink-0 bg-black/50 tech-grid relative overflow-hidden" style={{ borderColor: warMode ? "#dc262640" : "#10b98130" }}>
        <div className="absolute -right-6 -top-8 w-24 h-24 rounded-full blur-2xl opacity-25" style={{ backgroundColor: warMode ? "#dc2626" : "#10b981", animation: "chatHeaderPulse 3.5s ease-in-out infinite" }} />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className="absolute rounded-full" style={{ width: 2, height: 2, backgroundColor: warMode ? "#dc2626" : "#10b981", right: `${20 + i * 22}%`, top: `${20 + (i % 2) * 40}%`, opacity: 0.4, animation: `chatDust ${4 + i}s ease-in-out ${i * 0.3}s infinite` }} />
          ))}
        </div>
        <style>{`
          @keyframes chatHeaderPulse {
            0%, 100% { opacity: 0.15; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.15); }
          }
          @keyframes msgIn {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes chatDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(4px,-6px); opacity: 0.6; } }
          @keyframes onlineRipple { 0% { box-shadow: 0 0 0 0 rgba(16,185,129,0.5); } 100% { box-shadow: 0 0 0 6px rgba(16,185,129,0); } }
        `}</style>
        <div className="flex items-center gap-2 relative">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${warMode ? "border-red-500/40 bg-red-500/10" : "border-emerald-500/40 bg-emerald-500/10"}`}>
            <Bot size={15} className={warMode ? "text-red-400" : "text-emerald-400"} />
          </div>
          <div>
            <div className={`text-[13px] font-bold ${warMode ? "text-red-400" : "text-emerald-400"}`}>{warMode ? "מאמן חירום" : "מאמן טקטי"}</div>
            {!isPremium ? (
              <div className={`text-[11px] flex items-center gap-1 ${dailyLimitReached ? "text-amber-400 font-bold" : "text-zinc-500"}`}>
                <Lock size={9} /> {dailyCount}/{DAILY_FREE_LIMIT} הודעות היום (חינמי)
              </div>
            ) : (
              <div className="text-[11px] text-zinc-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: "onlineRipple 1.6s ease-out infinite" }} /> זמין עכשיו
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1.5 relative">
          <button aria-label="חיפוש" onClick={() => setShowChatSearch((s) => !s)} className={`w-7 h-7 rounded-lg border flex items-center justify-center transition ${showChatSearch ? "border-emerald-500/60 text-emerald-400" : "border-zinc-700 text-zinc-400"}`}>
            <Compass size={13} />
          </button>
          <button onClick={() => setChatFontScale((s) => (s >= 1.2 ? 0.9 : Math.round((s + 0.15) * 100) / 100))} className="w-7 h-7 rounded-lg border border-zinc-700 flex items-center justify-center text-zinc-400 text-[10px] font-black">
            A+
          </button>
          <button aria-label="שלח" onClick={shareChat} className="w-7 h-7 rounded-lg border border-zinc-700 flex items-center justify-center text-zinc-400">
            <Send size={12} />
          </button>
          {confirmClear ? (
            <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/40 rounded-lg px-2 py-1.5">
              <span className="text-[11px] text-red-300 font-semibold">למחוק?</span>
              <button onClick={clearChat} className="text-[12px] font-black text-red-400 hover:text-red-300 px-1">כן</button>
              <button onClick={() => setConfirmClear(false)} className="text-[12px] font-bold text-zinc-500 hover:text-zinc-300 px-1">לא</button>
            </div>
          ) : (
            <button aria-label="מחק" onClick={() => setConfirmClear(true)} className="w-7 h-7 rounded-lg border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-red-400 hover:border-red-500/50 transition">
              <Trash2 size={13} />
            </button>
          )}
        </div>
      </div>

      {showChatSearch && (
        <div className="px-4 py-2 border-b border-zinc-800 bg-black/30 shrink-0">
          <div className="relative">
            <input value={chatSearch} onChange={(e) => setChatSearch(e.target.value)} placeholder="חיפוש בשיחה..." className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pr-8 pl-3 py-1.5 text-[13px] text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/40" />
            <Compass size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-600" />
          </div>
        </div>
      )}

      <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-y-auto p-4 space-y-3 relative">
        {messages.filter((m) => !chatSearch.trim() || m.text.includes(chatSearch.trim())).map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`} style={{ animation: "msgIn 0.3s ease-out" }}>
            <div className={`flex items-end gap-2 max-w-[85%] group ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              {m.role !== "user" ? (
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mb-0.5 ${warMode ? "bg-red-500/15 border border-red-500/40" : "bg-emerald-500/15 border border-emerald-500/40"}`}>
                  <Bot size={12} className={warMode ? "text-red-400" : "text-emerald-400"} />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 mb-0.5 overflow-hidden">
                  {profile?.photoUrl ? <img src={profile.photoUrl} alt="" className="w-full h-full object-cover" /> : <span className="text-[10px] font-black text-black">{(profile?.fullName || "?").trim().charAt(0)}</span>}
                </div>
              )}
              <div className="flex flex-col gap-1">
                <div
                  className={`relative overflow-hidden px-3.5 py-2.5 rounded-2xl ${
                    m.role === "user"
                      ? "text-black rounded-bl-sm"
                      : warMode
                      ? "border border-red-500/30 text-zinc-200 rounded-br-sm"
                      : "border border-zinc-800 text-zinc-200 rounded-br-sm"
                  }`}
                  style={{
                    background: m.role === "user"
                      ? "linear-gradient(135deg, #10b981, #059669)"
                      : warMode
                      ? "linear-gradient(135deg, #1c0a0a, #2a0f0f)"
                      : "linear-gradient(135deg, #18181b, #0f0f11)",
                    fontSize: `${chatFontScale}em`,
                    boxShadow: m.role !== "user" && i === messages.length - 1 ? `0 0 0 1px ${warMode ? "#dc262655" : "#10b98155"}, 0 0 18px -4px ${warMode ? "#dc2626" : "#10b981"}88` : undefined,
                  }}
                >
                  {m.role !== "user" && (
                    <div className="flex items-center gap-1.5 mb-1.5" style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", direction: "ltr", unicodeBidi: "isolate" }}>
                      <span className="w-1 h-1 rounded-full" style={{ background: warMode ? "#f87171" : "#34d399", boxShadow: `0 0 6px ${warMode ? "#f87171" : "#34d399"}` }} />
                      <span className="text-[9px] font-black tracking-[0.22em]" style={{ color: warMode ? "#f87171" : "#34d399" }}>{warMode ? "AI.EMERGENCY" : "AI.COACH"}</span>
                    </div>
                  )}
                  {m.role === "user" ? (
                    <div className="leading-relaxed break-words font-semibold">{m.text}</div>
                  ) : (
                    <div className="leading-relaxed break-words [&>*:last-child]:mb-0">
                      <ReactMarkdown components={markdownComponents}>{m.text}</ReactMarkdown>
                    </div>
                  )}
                </div>
                <div className={`flex items-center gap-2 ${m.role === "user" ? "self-end flex-row-reverse" : "self-start"}`}>
                  {m.role !== "user" && (
                    <button onClick={() => copyMessage(m.text, i)} className="flex items-center gap-1 text-[11px] text-zinc-600 hover:text-zinc-400 transition px-1">
                      {copiedIdx === i ? (
                        <><Check size={11} className="text-emerald-400" /> <span className="text-emerald-400">הועתק</span></>
                      ) : (
                        <><Copy size={11} /> העתק</>
                      )}
                    </button>
                  )}
                  <button onClick={() => quoteMessage(m.text)} className="flex items-center gap-1 text-[11px] text-zinc-600 hover:text-zinc-400 transition px-1 opacity-0 group-hover:opacity-100">
                    <ChevronLeft size={11} /> צטט
                  </button>
                  {m.ts && (
                    <span className="text-[10px] text-zinc-600 px-1 opacity-0 group-hover:opacity-100 transition">
                      {new Date(m.ts).toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex items-end gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${warMode ? "bg-red-500/15 border border-red-500/40" : "bg-emerald-500/15 border border-emerald-500/40"}`}>
                <Bot size={12} className={warMode ? "text-red-400" : "text-emerald-400"} />
              </div>
              <div className={`px-4 py-3 rounded-2xl rounded-br-sm flex items-center gap-1 ${warMode ? "bg-red-950/40 border border-red-500/30" : "bg-zinc-900 border border-zinc-800"}`}>
                {[0, 1, 2].map((d) => (
                  <span key={d} className={`w-1.5 h-1.5 rounded-full ${warMode ? "bg-red-400" : "bg-emerald-400"}`} style={{ animation: `typingDot 1.4s ease-in-out ${d * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        {messages.length <= 1 && !loading && (
          <div className="flex flex-wrap gap-2 pt-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => sendSuggestion(s)}
                className={`text-[13px] font-semibold rounded-full px-3.5 py-2 border transition active:scale-95 ${warMode ? "border-red-500/30 text-red-300 hover:bg-red-500/10" : "border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10"}`}
              >
                {s}
              </button>
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>
      {showScrollBtn && (
        <button aria-label="הרחב"
          onClick={scrollToBottom}
          className="absolute left-1/2 -translate-x-1/2 bottom-24 w-9 h-9 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center shadow-lg active:scale-90 transition z-10"
        >
          <ChevronDown size={16} className="text-zinc-300" />
        </button>
      )}
      {showScrollTopBtn && (
        <button aria-label="צמצם"
          onClick={scrollToTopOfChat}
          className="absolute left-1/2 -translate-x-1/2 top-16 w-9 h-9 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center shadow-lg active:scale-90 transition z-10"
        >
          <ChevronUp size={16} className="text-zinc-300" />
        </button>
      )}
      {quotedMsg && (
        <div className="px-3 pt-2 flex items-center gap-2 border-t shrink-0" style={{ borderColor: warMode ? "#dc262630" : "#10b98125" }}>
          <div className={`w-1 self-stretch rounded-full ${warMode ? "bg-red-500" : "bg-emerald-500"}`} />
          <div className="flex-1 min-w-0 text-[12px] text-zinc-500 truncate py-1">{quotedMsg}</div>
          <button aria-label="סגור" onClick={() => setQuotedMsg(null)} className="text-zinc-600 hover:text-zinc-400"><X size={14} /></button>
        </div>
      )}
      <div className="p-3 border-t flex items-end gap-2" style={{ borderColor: warMode ? "#dc262630" : "#10b98125", background: `linear-gradient(180deg, transparent, ${warMode ? "#dc262608" : "#10b98108"}), rgba(0,0,0,0.4)` }}>
        <style>{`
          @keyframes typingDot {
            0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
            30% { opacity: 1; transform: translateY(-3px); }
          }
          @keyframes sentPulse {
            0% { transform: scale(1); }
            40% { transform: scale(0.85); }
            100% { transform: scale(1); }
          }
          @keyframes micPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(239,68,68,0.5); }
            50% { box-shadow: 0 0 0 8px rgba(239,68,68,0); }
          }
        `}</style>
        <div className={`flex-1 flex items-end gap-1.5 bg-zinc-950 border rounded-xl px-2 py-1.5 focus-within:ring-2 transition-all duration-300 ${warMode ? "border-red-500/30 focus-within:ring-red-500/40 focus-within:border-red-500/60" : "border-emerald-500/30 focus-within:ring-emerald-500/40 focus-within:border-emerald-500/60"}`}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = Math.min(112, e.target.scrollHeight) + "px";
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder="הקלד הודעה... (Shift+Enter לשורה חדשה)"
            rows={1}
            className="flex-1 bg-transparent px-2 py-1.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none resize-none"
            style={{ maxHeight: 112 }}
          />
          {input && (
            <button aria-label="סגור" onClick={() => { setInput(""); if (textareaRef.current) textareaRef.current.style.height = "auto"; }} className="shrink-0 w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center mb-1">
              <X size={12} className="text-zinc-400" />
            </button>
          )}
          <button aria-label="הקלטה"
            onClick={toggleVoiceInput}
            className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center mb-0.5 transition ${listening ? "bg-red-500 text-white" : "bg-zinc-800 text-zinc-400"}`}
            style={listening ? { animation: "micPulse 1.5s ease-in-out infinite" } : undefined}
          >
            <Mic size={14} />
          </button>
        </div>
        <button aria-label="שלח"
          onClick={send}
          disabled={loading || !input.trim()}
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 disabled:opacity-30 border transition ${warMode ? "bg-red-600 border-red-400" : "bg-emerald-500 border-emerald-400"}`}
          style={justSent ? { animation: "sentPulse 0.4s ease-out" } : undefined}
        >
          <Send size={17} className={warMode ? "text-white" : "text-black"} />
        </button>
      </div>
    </div>
  );
}

function ChatTab({ warMode, showToast, profile, userId, isPremium }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-hidden">
        <CoachChat warMode={warMode} showToast={showToast} profile={profile} userId={userId} isPremium={isPremium} />
      </div>
    </div>
  );
}

/* ============================== PATH TAB (המסלול שלי) ============================== */

const WEEK_DAYS_HE = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

/* ============================== QUESTIONNAIRE KIT ("qz") ============================== */
const QZ_CSS = `
@keyframes qzIn { from { opacity: 0; transform: translateY(12px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes qzPop { 0% { transform: scale(0); } 60% { transform: scale(1.3); } 100% { transform: scale(1); } }
@keyframes qzPing { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(2.4); opacity: 0; } }
@keyframes qzShine { 0% { transform: translateX(130%) skewX(-18deg); } 100% { transform: translateX(-330%) skewX(-18deg); } }
@keyframes qzSel { 0%,100% { box-shadow: 0 0 10px -2px var(--qh); } 50% { box-shadow: 0 0 22px 0 var(--qh); } }
@keyframes qzCta { 0%,100% { box-shadow: 0 0 18px -2px var(--qh); } 50% { box-shadow: 0 0 34px 2px var(--qh); } }
@keyframes qzFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@keyframes qzDrift { 0% { transform: translate(0,0); opacity: 0; } 20% { opacity: .8; } 100% { transform: translate(var(--dx,10px),-60px); opacity: 0; } }
@keyframes qzRing { from { stroke-dashoffset: var(--c); } to { stroke-dashoffset: var(--to); } }
/* option buttons inside any question body */
.qz-body button { position: relative; overflow: hidden; transition: transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .3s, background-color .3s, border-color .3s; }
.qz-body button:active { transform: scale(.93); }
.qz-body button[class*="/15"] { animation: qzSel 2.4s ease-in-out infinite; }
.qz-body button[class*="/15"]::before { content: "✓"; position: absolute; top: 3px; left: 5px; width: 15px; height: 15px; border-radius: 50%; font-size: 9px; font-weight: 900; line-height: 15px; text-align: center; color: #000; background: var(--qh); animation: qzPop .35s ease-out both; }
.qz-body button[class*="/15"]::after { content: ""; position: absolute; inset-block: 0; width: 30%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.18), transparent); animation: qzShine 3.2s ease-in-out infinite; pointer-events: none; }
`;

const QZ_SECTIONS = [
  { id: "gibush", label: "גיבוש", icon: Target, req: true },
  { id: "days", label: "ימים", icon: CalendarDays, req: true },
  { id: "group", label: "קבוצה", icon: Users, req: true },
  { id: "time", label: "שעה", icon: Clock, req: true },
  { id: "access", label: "גישה", icon: Waves, req: true },
  { id: "run", label: "ריצה", icon: Footprints, req: true },
  { id: "dims", label: "שיפור", icon: TrendingUp, req: false },
  { id: "notes", label: "הערות", icon: Pencil, req: false },
];

function QzHero({ answered, answeredCount, total, hex, gibushName, onGo, days, firstUnanswered, chips }) {
  const pct = Math.round((answeredCount / total) * 100);
  const r = 24, c = 2 * Math.PI * r;
  const secLeft = Math.max(0, (total - answeredCount) * 8);
  const fired = useRef(false);
  const coach = answeredCount === 0 ? ["בוא נכיר אותך קצת...", "כל תשובה מקרבת אותך למסלול מדויק", "זה לוקח פחות מדקה"] : answeredCount < total ? ["מצוין, ממשיכים!", "עוד קצת ואתה שם", "התוכנית מתחדדת עם כל תשובה"] : ["הכל מוכן! אפשר לבנות את התוכנית"];
  useEffect(() => { if (answeredCount === total && !fired.current) { fired.current = true; try { fxConfetti([hex, "#fbbf24", "#fff"], { count: 36 }); navigator.vibrate?.([20, 40, 20]); } catch (e) {} } }, [answeredCount, total, hex]);
  return (
    <div {...fxTilt(4)} className="relative rounded-3xl overflow-hidden p-4" style={{ ...fxTiltStyle, "--qh": hex, background: `radial-gradient(ellipse 130% 100% at 85% -20%, ${hex}30, transparent 60%), #06080a`, boxShadow: `0 0 0 1.5px ${hex}44, 0 14px 40px -18px ${hex}` }}>
      <style>{QZ_CSS}</style>
      <FxSpot radius="1.5rem" />
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />
      <div className="absolute -right-8 -top-10 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none" style={{ backgroundColor: hex, animation: "hbAurora 11s ease-in-out infinite" }} />
      {Array.from({ length: 7 }).map((_, i) => <span key={i} className="absolute bottom-2 w-[3px] h-[3px] rounded-full pointer-events-none" style={{ left: `${10 + i * 13}%`, backgroundColor: hex, boxShadow: `0 0 6px ${hex}`, "--dx": `${(i % 3 - 1) * 16}px`, animation: `qzDrift ${3.5 + (i % 3)}s ease-out ${i * 0.6}s infinite` }} />)}
      <HudCorners hex={hex} corners={4} inset={7} />
      <div className="relative flex items-center gap-3.5">
        <div className="relative w-[60px] h-[60px] shrink-0">
          <svg viewBox="0 0 60 60" className="-rotate-90 w-full h-full"><circle cx="30" cy="30" r={r} fill="none" stroke="#1f1f23" strokeWidth="5" /><circle cx="30" cy="30" r={r} fill="none" stroke={hex} strokeWidth="5" strokeLinecap="round" strokeDasharray={c} style={{ "--c": c, "--to": c * (1 - pct / 100), strokeDashoffset: c * (1 - pct / 100), animation: "qzRing 1.2s ease-out", filter: `drop-shadow(0 0 5px ${hex})`, transition: "stroke-dashoffset .8s ease-out" }} /></svg>
          <div className="absolute inset-0 flex items-center justify-center text-[14px] font-black text-white tabular-nums">{pct}%</div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[10px] font-black tracking-[0.25em]" style={{ color: hex }}>MISSION SETUP{gibushName ? ` · ${gibushName}` : ""}</div>
          <div className="text-[18px] font-black text-white leading-tight mt-0.5">בונים לך מסלול אישי</div>
          <div className="text-[12px] text-zinc-400 mt-1 h-4"><Typewriter phrases={coach} speed={40} hold={1500} /></div>
        </div>
      </div>
      {/* step rail */}
      <div className="relative mt-4 flex items-start justify-between px-1">
        <div className="absolute top-[13px] right-4 left-4 h-[2px] bg-zinc-800 rounded-full" />
        <div className="absolute top-[13px] right-4 h-[2px] rounded-full" style={{ width: `calc((100% - 32px) * ${QZ_SECTIONS.filter((s) => answered[s.id] && s.req).length / (QZ_SECTIONS.length - 1)})`, background: `linear-gradient(270deg, ${hex}, ${hex}88)`, boxShadow: `0 0 8px ${hex}`, transition: "width .6s ease-out", maxWidth: "calc(100% - 32px)" }} />
        {QZ_SECTIONS.map((s) => {
          const ok = answered[s.id] && (s.req || s.id === "dims" ? answered[s.id] : false); const cur = s.id === firstUnanswered;
          return (
            <button key={s.id} onClick={() => { try { navigator.vibrate?.(8); } catch (e) {} onGo(s.id); }} className="relative z-10 flex flex-col items-center gap-1 active:scale-90 transition" aria-label={s.label}>
              {cur && <span className="absolute top-0 w-[27px] h-[27px] rounded-full" style={{ backgroundColor: hex, animation: "qzPing 1.8s ease-out infinite" }} />}
              <span className="relative w-[27px] h-[27px] rounded-full flex items-center justify-center" style={ok ? { backgroundColor: hex, boxShadow: `0 0 12px ${hex}` } : cur ? { background: "#0b0b0c", boxShadow: `0 0 0 2px ${hex}` } : { background: "#0b0b0c", boxShadow: "0 0 0 1.5px #3f3f46" }}>
                {ok ? <Check size={13} strokeWidth={3.5} className="text-black" style={{ animation: "qzPop .4s ease-out" }} /> : <s.icon size={12} style={{ color: cur ? hex : "#71717a" }} />}
              </span>
              <span className="text-[9px] font-bold" style={{ color: ok || cur ? "#e4e4e7" : "#52525b" }}>{s.label}</span>
            </button>
          );
        })}
      </div>
      {/* live chips */}
      {chips.length > 0 && (
        <div className="relative mt-3.5 flex flex-wrap gap-1.5">
          {chips.map((c, i) => <span key={c.k} className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-black" style={{ background: `${c.hex}1c`, color: c.hex, boxShadow: `0 0 0 1px ${c.hex}44`, animation: `qzIn .4s ease-out ${i * 0.05}s both` }}><c.icon size={11} />{c.t}</span>)}
        </div>
      )}
      {/* week rhythm + eta */}
      <div className="relative mt-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1" dir="ltr">{Array.from({ length: 7 }).map((_, i) => <span key={i} className="w-[9px] h-[22px] rounded-full" style={{ background: i < (days || 0) ? hex : "#1f1f23", boxShadow: i < (days || 0) ? `0 0 8px ${hex}` : "none", transition: "all .5s", transitionDelay: `${i * 40}ms` }} />)}<span className="text-[10px] text-zinc-500 font-bold mr-1.5 ml-0">{days ? `${days} אימונים בשבוע` : "קצב שבועי"}</span></div>
        <span className="text-[10.5px] font-bold text-zinc-500 flex items-center gap-1"><Clock size={11} />{answeredCount === total ? "מוכן" : `~${secLeft} שנ׳`}</span>
      </div>
      <div className="relative mt-3 h-2 rounded-full bg-black/60 overflow-hidden"><div className="h-full rounded-full relative overflow-hidden" style={{ width: `${Math.max(3, pct)}%`, background: `linear-gradient(270deg, ${hex}, ${hex}aa)`, boxShadow: `0 0 12px ${hex}`, transition: "width .7s ease-out" }}><div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)", animation: "qzShine 2.2s linear infinite" }} /></div></div>
    </div>
  );
}

function QzReady({ hex }) {
  return (
    <div className="relative rounded-2xl p-3.5 flex items-center gap-3 overflow-hidden" style={{ "--qh": hex, background: `linear-gradient(135deg, ${hex}26, #07090a 70%)`, boxShadow: `0 0 0 1.5px ${hex}66`, animation: "qzIn .5s ease-out, qzCta 2.5s ease-in-out infinite" }}>
      <div className="absolute inset-y-0 w-1/4 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent)", animation: "qzShine 3s ease-in-out infinite" }} />
      <span className="relative w-10 h-10 rounded-xl bg-black/60 flex items-center justify-center" style={{ boxShadow: `0 0 0 1px ${hex}88, 0 0 16px ${hex}66`, animation: "qzFloat 3s ease-in-out infinite" }}><Sparkles size={19} style={{ color: hex }} /></span>
      <div className="relative"><div className="text-[14px] font-black text-white">הכל מוכן!</div><div className="text-[11.5px] text-zinc-400">התוכנית תיבנה בדיוק לפי התשובות שלך</div></div>
    </div>
  );
}


function QAccordionItem({ id, icon: Icon, hex, title, summary, isAnswered, isExpanded, onToggle, children, index, optional, itemRef }) {
  const secIdx = QZ_SECTIONS.findIndex((x) => x.id === id);
  return (
    <div
      ref={itemRef}
      className="relative rounded-2xl overflow-hidden"
      style={{
        "--qh": hex,
        background: isExpanded ? `linear-gradient(135deg, ${hex}22, #07090a 70%)` : isAnswered ? `linear-gradient(135deg, ${hex}0d, #0a0a0b 70%)` : "var(--card-base-alt)",
        boxShadow: isExpanded ? `0 0 0 1.5px ${hex}80, 0 10px 30px -14px ${hex}` : `0 0 0 1px ${isAnswered ? hex + "55" : "#27272a"}`,
        transform: isExpanded ? "scale(1.012)" : "scale(1)",
        transition: "transform .35s cubic-bezier(.34,1.3,.64,1), box-shadow .35s, background .35s",
        animation: `qzIn 0.45s ease-out ${(index || 0) * 0.06}s both`,
      }}
    >
      <div className="absolute right-0 top-3 bottom-3 w-[3px] rounded-full" style={{ background: isExpanded || isAnswered ? hex : "transparent", boxShadow: isExpanded ? `0 0 10px ${hex}` : "none", transition: "all .3s" }} />
      {secIdx >= 0 && <div className="absolute left-3 top-1 text-[40px] font-black leading-none pointer-events-none select-none" style={{ color: `${hex}${isExpanded ? "26" : "12"}` }}>{String(secIdx + 1).padStart(2, "0")}</div>}
      {isExpanded && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-y-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${hex}18, transparent)`, animation: "qzShine 3.4s ease-in-out infinite" }} />
        </div>
      )}
      <button onClick={() => { try { navigator.vibrate?.(8); } catch (e) {} onToggle(); }} className="relative w-full flex items-center gap-3 px-4 py-3.5 text-right active:scale-[0.99] transition">
        <div className="relative w-10 h-10 shrink-0">
          {isExpanded && <span className="absolute inset-0 rounded-xl" style={{ backgroundColor: hex, animation: "qzPing 2s ease-out infinite", opacity: 0.5 }} />}
          <div className="relative w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: isAnswered ? hex : `${hex}22`, boxShadow: isAnswered ? `0 0 14px ${hex}88` : `0 0 0 1px ${hex}33` }}>
            {isAnswered ? <Check size={17} strokeWidth={3.5} className="text-black" style={{ animation: "qzPop .4s ease-out" }} /> : <Icon size={17} style={{ color: hex }} />}
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[13.5px] font-black text-zinc-100 flex items-center gap-1.5 flex-wrap">
            {title}
            {optional ? <span className="text-[10px] font-semibold text-zinc-600">(לא חובה)</span> : !isAnswered && <span className="text-[9px] font-black rounded-full px-1.5 py-0.5" style={{ color: hex, background: `${hex}1c` }}>חובה</span>}
          </div>
          {!isExpanded && summary && <div className="inline-flex items-center gap-1 text-[11px] mt-1 font-black rounded-full px-2 py-0.5 max-w-full truncate" style={{ color: hex, background: `${hex}1a`, boxShadow: `0 0 0 1px ${hex}33` }}>{summary}</div>}
          {!isExpanded && !summary && <div className="text-[11px] text-zinc-600 mt-0.5">לחצו לבחירה</div>}
        </div>
        <ChevronDown size={16} className="text-zinc-500 shrink-0" style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .35s cubic-bezier(.34,1.5,.64,1)" }} />
      </button>
      <div style={{ display: "grid", gridTemplateRows: isExpanded ? "1fr" : "0fr", transition: "grid-template-rows .4s cubic-bezier(.22,1,.36,1)" }}>
        <div style={{ overflow: "hidden" }}><div className="qz-body relative px-4 pb-4" style={{ "--qh": hex }} onClick={(e) => { if (e.target.closest("button")) { try { navigator.vibrate?.(10); } catch (er) {} } }}>{children}</div></div>
      </div>
    </div>
  );
}

/* ============================== WEEK COMMAND CENTER ============================== */
// The weekly schedule as a "mission control" HUD: a hex-node week rail (tap to select, drag a
// workout from one node onto another to move/swap it), a mission panel for the selected day,
// a training-load spectrum with overload detection, and an AI scan terminal.
const WCC_LEVEL_LOAD = { "בסיס": 1, "בסיס+": 2, "בינוני": 3, "בינוני+": 4, "מתקדם": 5, "מתקדם+": 6, "קשה": 7, "קשה מאוד": 8, "קשה מאוד+": 9 };
function wccWorkoutMeta(session, trainingContent) {
  const list = trainingContent || [];
  const w = list.find((t) => t.id === session.contentId) || list.find((t) => t.title === session.title);
  if (!w) return { level: null, load: 4, exercises: null, split: null };
  const lines = (w.body || "").split("\n").map((l) => l.trim());
  const lv = lines.find((l) => l.startsWith("LEVEL|"));
  const sp = lines.find((l) => l.startsWith("SPLIT|"));
  const level = lv ? lv.slice(6) : (w.difficulty || null);
  const exercises = lines.filter((l) => l.includes("|") && !/^(LEVEL|SPLIT|META)\|/.test(l)).length;
  return { level, load: WCC_LEVEL_LOAD[level] || 4, exercises: exercises || null, split: sp ? sp.slice(6) : null };
}
const WCC_STATUS = {
  rest: { label: "RECOVERY", he: "התאוששות", hex: "#a78bfa" },
  done: { label: "COMPLETE", he: "הושלם", hex: "#10b981" },
  missed: { label: "OVERDUE", he: "באיחור", hex: "#ef4444" },
  active: { label: "ACTIVE", he: "פעיל עכשיו", hex: "#22d3ee" },
  group: { label: "GROUP", he: "אימון קבוצתי", hex: "#06b6d4" },
  queued: { label: "QUEUED", he: "בתור", hex: "#f59e0b" },
};
const WCC_RECOVERY_TIPS = ["שינה של 8 שעות היא האימון הכי חשוב היום", "שתה מים, מתח קל, והליכה של 20 דקות", "גם שריר צריך לנוח כדי לגדול", "בדוק איפה כואב, ותן לזה זמן", "ארוחה עשירה בחלבון + פחמימות מורכבות"];
const WCC_HEX = "22,2 41,13 41,35 22,46 3,35 3,13";
const WCC_MONO = { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", direction: "ltr", unicodeBidi: "isolate" };
const WCC_CSS = `
  @keyframes wccComet { from { left: -25%; } to { left: 115%; } }
  @keyframes wccMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes wccStamp { 0% { transform: rotate(-12deg) scale(2.2); opacity: 0; } 60% { transform: rotate(-12deg) scale(0.95); opacity: 1; } 100% { transform: rotate(-12deg) scale(1); opacity: 0.9; } }
  @keyframes wccOrbit { from { transform: rotate(0deg) translateX(26px) rotate(0deg); } to { transform: rotate(360deg) translateX(26px) rotate(-360deg); } }
  @keyframes wccSelectIn { from { transform: scale(0.85); } to { transform: scale(1); } }
  @keyframes wccPanelIn { from { opacity: 0; transform: translateY(8px); filter: blur(3px); } to { opacity: 1; transform: none; filter: none; } }
`;

function WeekCommandCenter({ plan, completedKeys, selectedDay, onSelectDay, gibushDayIdx, gibushHex, daysToGibush, trainingContent, streak, onToggleComplete, onOpenContent, onSnooze, onSwap, onRemove, onMoveSession, moveUndo, onUndoMove, sessionTips, loadingTipKey, onGetTip, aiText, aiLoading, onAiScan, onCloseAi, onCopy, copied, search, setSearch, fontScale, score, onOpenBuilder }) {
  const weekly = plan.weeklyPlan;
  const todayIdx = new Date().getDay();
  const sunday = new Date(); sunday.setDate(sunday.getDate() - todayIdx);
  const dateOf = (i) => { const d = new Date(sunday); d.setDate(d.getDate() + i); return d; };
  const LETTERS = ["א", "ב", "ג", "ד", "ה", "ו", "ש"];
  const ACCENT = "#22d3ee";
  const [searchOpen, setSearchOpen] = useState(false);
  const [drag, setDrag] = useState(null);
  const dragRef = useRef(null);
  const suppressRef = useRef(false);
  const moveRef = useRef(onMoveSession);
  moveRef.current = onMoveSession;

  const days = weekly.map((day, i) => {
    const sessions = day.sessions || [];
    const first = sessions[0];
    const dim = first ? PLAN_DIMENSIONS.find((d) => d.id === first.dimension) : null;
    const done = sessions.filter((_, si) => completedKeys[`${i}_${si}`]).length;
    const meta = first ? wccWorkoutMeta(first, trainingContent) : null;
    const gInt = day.group ? (day.group.intensity || "medium") : null;
    const gLoad = gInt ? (GAME_GROUP_LOAD[gInt] || 6) : 0;
    const status = !sessions.length ? (gInt ? "group" : "rest") : done === sessions.length ? "done" : i < todayIdx ? "missed" : i === todayIdx ? "active" : "queued";
    const q = search.trim();
    const match = !q || sessions.some((s) => s.title.includes(q) || (s.category || "").includes(q));
    return { i, day, sessions, first, hex: first ? (dim?.hex || "#10b981") : gInt ? "#06b6d4" : "#52525b", done, meta, status, match: match || (!!gInt && !q), load: Math.min(12, (sessions.length ? (meta?.load || 4) : 0) + gLoad), gInt, gLoad };
  });
  const totalSessions = days.reduce((a, d) => a + d.sessions.length, 0);
  const doneSessions = days.reduce((a, d) => a + d.done, 0);
  const syncPct = totalSessions ? Math.round((doneSessions / totalSessions) * 100) : 0;
  const loadWarn = days.some((d, k) => k > 0 && d.load >= 7 && days[k - 1].load >= 7);
  const nextMission = (() => { for (let k = todayIdx; k < days.length; k++) { if (days[k].sessions.length && days[k].done < days[k].sessions.length) return days[k]; } return null; })();
  const sel = days[selectedDay] || days[todayIdx] || days[0];
  const st = WCC_STATUS[sel.status];
  const beamPct = days.length > 1 ? (todayIdx / (days.length - 1)) * 100 : 0;
  const rel = (i) => (i === todayIdx ? "היום" : i === todayIdx + 1 ? "מחר" : `בעוד ${i - todayIdx} ימים`);
  const groupCount = days.filter((d) => d.gInt).length;
  const ticker = [
    `SYNC ${doneSessions}/${totalSessions}`,
    groupCount ? `GROUP DAYS ${groupCount}` : null,
    `STREAK ${streak || 0}D`,
    daysToGibush != null && daysToGibush >= 0 ? `GIBUSH T-${daysToGibush}D` : null,
    nextMission ? `NEXT: ${nextMission.first.title} · ${rel(nextMission.i)}` : "ALL MISSIONS CLEAR",
    loadWarn ? "WARNING: HIGH LOAD STREAK" : "LOAD BALANCED",
  ].filter(Boolean);

  // Drag a workout from one day node onto another: moves it to a free day, or swaps with a booked one.
  useEffect(() => {
    const overOf = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); const v = el?.closest?.("[data-wcc-day]")?.getAttribute("data-wcc-day"); return v != null ? Number(v) : null; };
    function move(e) {
      const d = dragRef.current; if (!d) return;
      const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
      if (!d.active) {
        if (Math.hypot(dx, dy) < 10) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.5) { dragRef.current = null; return; }
        d.active = true;
        try { navigator.vibrate?.(10); } catch (err) {}
      }
      setDrag({ from: d.from, x: e.clientX, y: e.clientY, over: overOf(e) });
    }
    function up(e) {
      const d = dragRef.current; dragRef.current = null;
      if (!d || !d.active) return;
      const over = overOf(e);
      setDrag(null);
      suppressRef.current = true;
      setTimeout(() => { suppressRef.current = false; }, 0);
      if (over != null && over !== d.from) { try { navigator.vibrate?.([12, 30, 12]); } catch (err) {} moveRef.current(d.from, over); }
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
  }, []);
  function onNodeDown(e, i) {
    if (!(weekly[i].sessions || []).length) return;
    dragRef.current = { from: i, sx: e.clientX, sy: e.clientY, active: false };
  }

  return (
    <div className="relative rounded-3xl overflow-hidden" style={{ background: "#06070a", boxShadow: `0 0 0 1px ${ACCENT}30 inset, 0 24px 70px -28px ${ACCENT}66` }}>
      <style>{WCC_CSS}</style>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(#ffffff07 1px, transparent 1px), linear-gradient(90deg, #ffffff07 1px, transparent 1px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(180deg, #000, transparent 85%)", WebkitMaskImage: "linear-gradient(180deg, #000, transparent 85%)" }} />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-16 pointer-events-none" style={{ background: `linear-gradient(180deg, transparent, ${ACCENT}1c, transparent)`, animation: "fxScan 6s linear infinite" }} />
      <FxFrame hex={ACCENT} hex2="#a855f7" radius="1.5rem" />
      <HudCorners hex={ACCENT} corners={4} inset={9} />

      {/* top bar */}
      <div className="relative px-4 pt-4 flex items-center gap-3">
        <FxRing size={46} stroke={4} pct={syncPct} hex={syncPct === 100 ? "#10b981" : ACCENT}>
          <span className="text-[11px] font-black tabular-nums" style={{ color: syncPct === 100 ? "#10b981" : ACCENT }}>{syncPct}%</span>
        </FxRing>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px #34d399", animation: "fxBlink 1.4s ease-in-out infinite" }} />
            <span className="text-[10px] font-black tracking-[0.25em] text-cyan-300" style={WCC_MONO}>WEEK.SYNC // LIVE</span>
          </div>
          <div className="text-[17px] font-black text-zinc-50 leading-tight">מרכז שליטה שבועי</div>
        </div>
        <div className="flex items-center gap-1.5">
          <button aria-label="חיפוש" onClick={() => setSearchOpen((v) => !v)} className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#ffffff0a", boxShadow: "0 0 0 1px #ffffff14 inset" }}><Compass size={14} className="text-zinc-400" /></button>
          <button aria-label="העתק" onClick={onCopy} className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#ffffff0a", boxShadow: "0 0 0 1px #ffffff14 inset" }}>{copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} className="text-zinc-400" />}</button>
          {score && <button onClick={onOpenBuilder} title="מצב משחק" className="h-8 rounded-xl px-2 flex items-center gap-1 text-[11px] font-black" style={{ ...WCC_MONO, color: score.grade.hex, background: `${score.grade.hex}18`, boxShadow: `0 0 0 1px ${score.grade.hex}66 inset` }}>{score.total}<span className="text-[9px]">{score.grade.id}</span></button>}
        </div>
      </div>
      {searchOpen && (
        <div className="relative px-4 pt-2.5" style={{ animation: "wccPanelIn 0.25s ease-out both" }}>
          <input autoFocus value={search} onChange={(e) => setSearch(e.target.value)} placeholder="סנן אימון או קטגוריה..." className="w-full rounded-xl px-3 py-2 text-[13px] text-zinc-100 placeholder-zinc-600 focus:outline-none" style={{ background: "#0d0f13", boxShadow: `0 0 0 1px ${ACCENT}40 inset` }} />
        </div>
      )}

      {/* live ticker */}
      <div className="relative mt-3 overflow-hidden" style={{ ...WCC_MONO, background: "#ffffff06", borderTop: "1px solid #ffffff0d", borderBottom: "1px solid #ffffff0d" }}>
        <div className="flex whitespace-nowrap py-1.5" style={{ width: "max-content", animation: "wccMarquee 26s linear infinite" }}>
          {[0, 1].map((rep) => (
            <div key={rep} className="flex items-center">
              {ticker.map((t, k) => (
                <span key={k} className="text-[10px] font-bold tracking-wider px-3" style={{ color: t.startsWith("WARNING") ? "#f87171" : k % 2 ? "#a5f3fc" : "#d4d4d8" }}>▸ {t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* week rail */}
      <div className="relative px-3 pt-5 pb-1">
        <div className="absolute" style={{ right: 36, left: 36, top: 46, height: 3 }}>
          <div className="absolute inset-0 rounded-full" style={{ background: "#1c1f26" }} />
          <div className="absolute inset-y-0 right-0 rounded-full" style={{ width: `${beamPct}%`, background: `linear-gradient(270deg, ${ACCENT}, #a855f7)`, boxShadow: `0 0 12px ${ACCENT}` }} />
          <div className="absolute -top-[2px] w-10 h-[7px] rounded-full pointer-events-none" style={{ background: `linear-gradient(90deg, transparent, #fff, transparent)`, opacity: 0.55, animation: "wccComet 3.4s linear infinite" }} />
        </div>
        <div className="relative flex items-start">
          {days.map((d) => {
            const isSel = d.i === sel.i;
            const isToday = d.i === todayIdx;
            const isGibush = gibushDayIdx === d.i;
            const pct = d.sessions.length ? (d.done / d.sessions.length) * 100 : 0;
            const isOver = drag && drag.over === d.i && drag.from !== d.i;
            const isFrom = drag && drag.from === d.i;
            return (
              <div key={d.i} data-wcc-day={d.i} className="flex-1 flex flex-col items-center gap-1" style={{ touchAction: "pan-y", userSelect: "none", opacity: d.match ? 1 : 0.28, transition: "opacity .25s" }}
                onPointerDown={(e) => onNodeDown(e, d.i)}
                onClick={() => { if (suppressRef.current) return; try { navigator.vibrate?.(6); } catch (err) {} onSelectDay(d.i); }}>
                <div className="relative cursor-pointer" style={{ width: 44, height: 48, transform: isSel ? "scale(1.14)" : isOver ? "scale(1.22)" : "none", transition: "transform .25s cubic-bezier(.34,1.56,.64,1)", filter: isSel || isOver ? `drop-shadow(0 0 10px ${isOver ? "#fff" : d.hex})` : "none", opacity: isFrom ? 0.35 : 1 }}>
                  {isToday && !isSel && <span aria-hidden="true" className="absolute inset-1 rounded-full pointer-events-none" style={{ border: `1.5px solid ${ACCENT}`, animation: "fxPing 2s ease-out infinite" }} />}
                  <svg width="44" height="48" viewBox="0 0 44 48" className="absolute inset-0">
                    <polygon points={WCC_HEX} fill={isSel ? `${d.hex}26` : "#0b0d11"} stroke={d.sessions.length ? `${d.hex}40` : d.gInt ? "#06b6d4aa" : "#3f3f46"} strokeWidth={d.sessions.length || d.gInt ? 2 : 1.5} strokeDasharray={d.sessions.length ? undefined : d.gInt ? "5 2" : "3 3"} />
                    {d.sessions.length > 0 && <polygon points={WCC_HEX} fill="none" stroke={d.hex} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" pathLength="100" strokeDasharray={`${pct} 100`} style={{ transition: "stroke-dasharray .7s ease-out", filter: `drop-shadow(0 0 3px ${d.hex})` }} />}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                    <span className="text-[9px] font-bold" style={{ color: isSel ? "#fff" : "#a1a1aa" }}>{LETTERS[d.i]}׳</span>
                    <span className="text-[14px] font-black tabular-nums mt-0.5" style={{ color: isSel || isToday ? "#fff" : "#d4d4d8", ...WCC_MONO }}>{dateOf(d.i).getDate()}</span>
                  </div>
                  {d.status === "done" && <span className="absolute -top-1 -left-0.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center" style={{ animation: "wccSelectIn .3s ease-out" }}><Check size={9} className="text-black" /></span>}
                  {d.status === "missed" && <span className="absolute -top-1 -left-0.5 w-4 h-4 rounded-full bg-red-500 flex items-center justify-center text-[9px] font-black text-white">!</span>}
                  {isGibush && <span className="absolute -top-1.5 -right-1 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: gibushHex, boxShadow: `0 0 8px ${gibushHex}` }}><Target size={9} className="text-black" /></span>}
                  {d.gInt && <span className="absolute -bottom-1 -left-1 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: "#06b6d4", boxShadow: "0 0 8px #06b6d4" }}><Users size={9} className="text-black" /></span>}
                  {d.status === "rest" && <Moon size={9} className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-violet-400" />}
                </div>
                <div className="h-3 text-[8px] font-black" style={{ color: isOver ? "#fff" : isSel ? d.hex : "transparent", ...WCC_MONO }}>{isOver ? "DROP" : "▲"}</div>
              </div>
            );
          })}
        </div>
        <div className="text-center text-[9px] text-zinc-600 font-bold -mt-0.5" style={WCC_MONO}>TAP · SELECT &nbsp;//&nbsp; DRAG · MOVE / SWAP</div>
      </div>

      {drag && drag.x != null && weekly[drag.from]?.sessions?.[0] && (
        <div aria-hidden="true" className="fixed z-[90] pointer-events-none rounded-xl px-3 py-1.5 text-[11px] font-black text-black max-w-[190px] truncate" style={{ left: drag.x, top: drag.y, transform: "translate(-50%, -140%) rotate(-3deg)", background: days[drag.from].hex, boxShadow: `0 10px 30px -6px ${days[drag.from].hex}` }}>
          {weekly[drag.from].sessions[0].title}
        </div>
      )}

      {/* mission panel */}
      <div key={sel.i} className="relative px-4 pt-2 pb-3 space-y-2.5" style={{ animation: "wccPanelIn .35s ease-out both" }}>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black tracking-[0.2em] rounded-md px-2 py-1" style={{ ...WCC_MONO, color: st.hex, background: `${st.hex}1a`, boxShadow: `0 0 0 1px ${st.hex}55 inset` }}>{st.label}</span>
          <span className="text-[13px] font-black text-zinc-100">יום {sel.day.day}{sel.i === todayIdx ? " · היום" : ""}</span>
          <span className="text-[10px] text-zinc-500 font-bold mr-auto" style={WCC_MONO}>{dateOf(sel.i).toLocaleDateString("he-IL", { day: "2-digit", month: "2-digit" })} · {st.he}</span>
        </div>
        {gibushDayIdx === sel.i && (
          <div className="flex flex-wrap gap-1.5">
            {gibushDayIdx === sel.i && <span className="rounded-full px-2.5 py-1 text-[10px] font-black" style={{ background: `${gibushHex}25`, color: gibushHex, boxShadow: `0 0 0 1px ${gibushHex}55 inset` }}>◎ יום הגיבוש</span>}
          </div>
        )}

        {sel.gInt && (
          <div className="relative rounded-2xl p-3.5 overflow-hidden flex items-center gap-3" style={{ background: "repeating-linear-gradient(135deg, #06b6d414 0 7px, transparent 7px 14px), #0a0d10", boxShadow: "0 0 0 1px #06b6d455 inset" }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#06b6d422" }}><Users size={20} className="text-cyan-300" /></div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-black tracking-widest text-cyan-300" style={WCC_MONO}>GROUP SESSION · {GAME_GROUP_LABEL[sel.gInt]}</div>
              <div className="text-[13px] font-black text-zinc-100">אימון קבוצתי ביום הזה</div>
              <div className="text-[10.5px] text-zinc-400 leading-snug mt-0.5">נספר בעומס היומי והשבועי ובניקוד המסלול{sel.sessions.length && sel.load >= 9 ? " · יש כאן עומס כפול, שקול להקל" : ""}</div>
            </div>
          </div>
        )}
        {sel.sessions.length === 0 ? (!sel.gInt &&
          <div className="relative rounded-2xl p-4 overflow-hidden flex items-center gap-4" style={{ background: "radial-gradient(ellipse at 20% 30%, #a78bfa22, transparent 65%), #0b0b10", boxShadow: "0 0 0 1px #a78bfa30 inset" }}>
            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
              <Moon size={26} className="text-violet-300" style={{ filter: "drop-shadow(0 0 8px #a78bfa)" }} />
              <span className="absolute w-1.5 h-1.5 rounded-full bg-violet-200" style={{ animation: "wccOrbit 6s linear infinite", boxShadow: "0 0 6px #ddd6fe" }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-black tracking-widest text-violet-300" style={WCC_MONO}>RECOVERY MODE</div>
              <div className="text-[13px] font-bold text-zinc-200 leading-snug mt-0.5">{WCC_RECOVERY_TIPS[sel.i % WCC_RECOVERY_TIPS.length]}</div>
              <div className="text-[10.5px] text-zinc-500 mt-1">אפשר לגרור לכאן אימון מיום אחר</div>
            </div>
          </div>
        ) : (
          sel.sessions.map((s, si) => {
            const key = `${sel.i}_${si}`;
            const isDone = !!completedKeys[key];
            const dim = PLAN_DIMENSIONS.find((x) => x.id === s.dimension);
            const hex = dim?.hex || "#10b981";
            const bank = TRAINING_BANK.find((b) => b.title === s.category);
            const Icon = bank?.icon || Dumbbell;
            const meta = wccWorkoutMeta(s, trainingContent);
            const lv = meta.level ? WORKOUT_LEVEL_STYLES[meta.level] : null;
            return (
              <div key={si} {...fxTilt(3)} className="relative rounded-2xl overflow-hidden p-3.5" style={{ ...fxTiltStyle, background: `linear-gradient(135deg, ${hex}22, transparent 62%), #0a0b0f`, boxShadow: `0 0 0 1px ${hex}45 inset` }}>
                <FxSpot radius="1rem" />
                <div className="absolute inset-y-3 right-0 w-[3px] rounded-full" style={{ background: hex, boxShadow: `0 0 12px ${hex}` }} />
                {isDone && <div aria-hidden="true" className="absolute top-3 left-3 text-[11px] font-black tracking-[0.2em] rounded-md px-2 py-1 pointer-events-none" style={{ ...WCC_MONO, color: "#10b981", border: "2px solid #10b981", animation: "wccStamp .5s ease-out both", background: "#10b9811a" }}>MISSION COMPLETE</div>}
                <div className="relative flex items-center gap-3">
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center" style={{ clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)", background: `linear-gradient(145deg, ${hex}55, ${hex}18)` }}>
                    <Icon size={20} style={{ color: "#fff" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`font-black text-zinc-50 leading-tight ${isDone ? "opacity-70" : ""}`} style={{ fontSize: `${15 * fontScale}px` }}>{s.title}</div>
                    <div className="flex items-center gap-1 flex-wrap mt-1">
                      <span className="rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: `${hex}1c`, color: hex }}>{dim?.label || s.category}</span>
                      {meta.split && <span className="rounded-full px-2 py-0.5 text-[10px] font-bold bg-white/5 text-zinc-300">{meta.split}</span>}
                    </div>
                  </div>
                </div>
                <div className="relative grid grid-cols-3 gap-1.5 mt-3">
                  <div className="rounded-xl p-2 text-center" style={{ background: "#ffffff08" }}>
                    <div className="text-[8px] font-black tracking-widest text-zinc-500" style={WCC_MONO}>LOAD</div>
                    <div className="flex items-end justify-center gap-[2px] h-4 mt-1">
                      {Array.from({ length: 9 }).map((_, k) => (
                        <span key={k} className="w-[3px] rounded-sm" style={{ height: `${30 + k * 8}%`, background: k < meta.load ? (k < 3 ? "#10b981" : k < 6 ? "#f59e0b" : "#ef4444") : "#27272a" }} />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-xl p-2 text-center" style={{ background: "#ffffff08" }}>
                    <div className="text-[8px] font-black tracking-widest text-zinc-500" style={WCC_MONO}>MOVES</div>
                    <div className="text-[15px] font-black text-zinc-100 tabular-nums" style={WCC_MONO}>{meta.exercises ?? "–"}</div>
                  </div>
                  <div className="rounded-xl p-2 text-center" style={{ background: "#ffffff08" }}>
                    <div className="text-[8px] font-black tracking-widest text-zinc-500" style={WCC_MONO}>LEVEL</div>
                    <div className="text-[11px] font-black mt-0.5" style={{ color: lv?.hex || "#a1a1aa" }}>{meta.level || "–"}</div>
                  </div>
                </div>
                <div className="relative flex items-center gap-1.5 mt-3">
                  <button onClick={() => onOpenContent(s, dim, hex)} className="flex-1 rounded-xl py-2.5 text-[13px] font-black text-black flex items-center justify-center gap-1.5 active:scale-95 transition" style={{ background: `linear-gradient(135deg, ${hex}, ${hex}cc)`, boxShadow: `0 6px 20px -8px ${hex}` }}>
                    <Zap size={14} /> התחל משימה
                  </button>
                  <button onClick={() => onToggleComplete(key)} className="rounded-xl px-3.5 py-2.5 text-[12px] font-black flex items-center gap-1 active:scale-95 transition" style={isDone ? { background: "#10b981", color: "#000" } : { background: "#ffffff0d", color: "#d4d4d8", boxShadow: "0 0 0 1px #ffffff1a inset" }}>
                    <Check size={13} /> {isDone ? "בוצע" : "סמן"}
                  </button>
                  {!isDone && sel.i === todayIdx && <button onClick={() => onSnooze(sel.i, si)} title="דחה למחר" className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-400 hover:text-sky-400" style={{ background: "#ffffff0a" }}><Clock size={14} /></button>}
                  <button onClick={() => onSwap(sel.i, si, s)} title="החלף אימון" className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-400 hover:text-amber-400" style={{ background: "#ffffff0a" }}><RefreshCw size={14} /></button>
                  <button onClick={() => onRemove(sel.i, si)} title="הסר" className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-500 hover:text-red-400" style={{ background: "#ffffff0a" }}><X size={14} /></button>
                </div>
                {sessionTips[key] ? (
                  <div className="relative mt-2.5 flex items-start gap-1.5 text-[11.5px] text-cyan-200 rounded-lg px-2.5 py-2" style={{ background: "#22d3ee0d", boxShadow: "0 0 0 1px #22d3ee25 inset" }}><Bot size={12} className="text-cyan-400 shrink-0 mt-0.5" /> {sessionTips[key]}</div>
                ) : (
                  <button onClick={() => onGetTip(key, s)} disabled={loadingTipKey === key} className="relative mt-2.5 flex items-center gap-1.5 text-[11px] font-bold text-cyan-400 disabled:opacity-50">
                    {loadingTipKey === key ? <Loader2 size={11} className="animate-spin" /> : <Bot size={11} />} {loadingTipKey === key ? "מנתח..." : "טיפ ביצוע מ-AI"}
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* load spectrum */}
      <div className="relative px-4 pb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[9px] font-black tracking-[0.2em] text-zinc-500" style={WCC_MONO}>LOAD SPECTRUM</span>
          {loadWarn ? <span className="text-[10px] font-black text-red-400 flex items-center gap-1"><Flame size={10} /> עומס גבוה ברצף - שקול מנוחה</span> : <span className="text-[10px] font-bold text-emerald-400/80">עומס מאוזן</span>}
        </div>
        <div className="flex items-end gap-1.5 h-14">
          {days.map((d) => (
            <button key={d.i} onClick={() => onSelectDay(d.i)} className="flex-1 h-full flex flex-col justify-end items-center gap-1">
              <div className="w-full rounded-[3px]" style={{ height: `${d.load ? d.load * 10 : 6}%`, minHeight: 4, background: d.sessions.length ? (d.status === "done" ? `linear-gradient(180deg, ${d.hex}, ${d.hex}77)` : `repeating-linear-gradient(135deg, ${d.hex}66 0 3px, transparent 3px 6px)`) : "#17181d", boxShadow: d.i === todayIdx ? `0 0 12px ${d.hex}` : "none", outline: d.i === sel.i ? `1px solid ${d.hex}` : "none", outlineOffset: 1, transformOrigin: "bottom", animation: `fxGrow .6s ease-out ${d.i * 0.05}s both` }} />
            </button>
          ))}
        </div>
      </div>

      {/* footer */}
      <div className="relative px-4 pb-4 space-y-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={onAiScan} disabled={aiLoading} className="rounded-xl px-3 py-2 text-[11px] font-black flex items-center gap-1.5 disabled:opacity-50 active:scale-95 transition" style={{ ...WCC_MONO, color: "#a5f3fc", background: "#22d3ee14", boxShadow: "0 0 0 1px #22d3ee50 inset" }}>
            {aiLoading ? <Loader2 size={12} className="animate-spin" /> : <Bot size={12} />} AI.SCAN
          </button>
          <button onClick={onOpenBuilder} className="rounded-xl px-3 py-2 text-[11px] font-black flex items-center gap-1.5 active:scale-95 transition" style={{ ...WCC_MONO, color: "#e9d5ff", background: "#a855f714", boxShadow: "0 0 0 1px #a855f755 inset" }}><Sparkles size={12} /> GAME.MODE</button>
          {nextMission && <span className="text-[11px] text-zinc-400 font-bold truncate flex-1 min-w-0">הבאה: <span className="text-zinc-200">{nextMission.first.title}</span> · {rel(nextMission.i)}</span>}
          {moveUndo && <button onClick={onUndoMove} className="rounded-xl px-3 py-2 text-[11px] font-black text-amber-300" style={{ background: "#f59e0b14", boxShadow: "0 0 0 1px #f59e0b50 inset" }}>↺ בטל הזזה</button>}
        </div>
        {(aiText || aiLoading) && (
          <div className="rounded-xl p-3" style={{ background: "#040506", boxShadow: "0 0 0 1px #22d3ee35 inset" }}>
            <div className="flex items-center gap-2 mb-1.5 text-cyan-400 text-[10px] font-bold" style={WCC_MONO}>
              <span>$ ai.scan --week --deep</span>
              <button aria-label="סגור" onClick={onCloseAi} className="ml-auto text-zinc-600"><X size={12} /></button>
            </div>
            {aiLoading ? <div className="text-[12px] text-cyan-200/80">מנתח עומסים, מנוחה וגיוון<span className="animate-pulse">...</span></div> : <div className="text-[12px] text-zinc-300 leading-relaxed"><FxTypewriter text={aiText} speed={12} /></div>}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================== PLAN ENGINE ============================== */
// Pure logic behind "game mode": scores any weekly plan out of 100, enforces the rules of a
// sane week (no overload, real rest, group days counted), recommends workouts by their effect
// on the score, and can build / optimise a week on its own. No UI in here, so it is testable.
const GAME_LEVEL_RULES = {
  "מתחילים": { maxActive: 4, loadCap: 20, maxHard: 1, maxPersonalLoad: 4, daysLo: 2, daysHi: 3 },
  "מתקדם": { maxActive: 5, loadCap: 30, maxHard: 2, maxPersonalLoad: 6, daysLo: 3, daysHi: 4 },
  "לפני גיבוש": { maxActive: 5, loadCap: 36, maxHard: 3, maxPersonalLoad: 8, daysLo: 4, daysHi: 5 },
  "לפני גיוס": { maxActive: 5, loadCap: 36, maxHard: 3, maxPersonalLoad: 8, daysLo: 4, daysHi: 5 },
};
const gameRules = (level) => GAME_LEVEL_RULES[level] || GAME_LEVEL_RULES["מתקדם"];
const GAME_GROUP_LOAD = { light: 3, medium: 6, heavy: 8 };
const GAME_GROUP_LABEL = { light: "קל", medium: "בינוני", heavy: "כבד" };
const GAME_FAMILY_DIMS = { cardio: ["endurance", "sprint"], upper: ["upper"], lower: ["lower"], core: ["core"], endur: ["muscular_endurance"], water: ["water"], mental: ["mental", "teamwork"] };
// The bank category that is "the real thing" for each gibush, so a swimming workout counts for שייטת
// even though a מטכ"ל workout shares more generic dimensions with it.
const GAME_FOCUS_CATEGORY = { "גיבוש מטכ\"ל": "מטכ\"ל", "יום סיירות": "יום סיירות", "גיבוש טיס": "טייס", "גיבוש שייטת": "שייטת", "גיבוש חובלים": "חובלים" };
const GAME_AXES = [
  { id: "cardio", label: "סיבולת לב-ריאה", fams: ["cardio"], dims: ["endurance", "sprint"] },
  { id: "endur", label: "סיבולת שרירית", fams: ["endur"], dims: ["muscular_endurance"] },
  { id: "upper", label: "כוח עליון", fams: ["upper"], dims: ["upper", "explosive"] },
  { id: "lower", label: "כוח תחתון", fams: ["lower"], dims: ["lower"] },
  { id: "core", label: "ליבה", fams: ["core"], dims: ["core"] },
  { id: "special", label: "ספציפי ליעד", fams: ["water", "mental"], dims: ["water", "mental", "teamwork", "navigation", "gear"] },
];
function gamePhase(daysToGibush) {
  if (daysToGibush == null || daysToGibush < 0) return { id: "base", label: "בסיס", capMult: 1, maxHardOverride: null, hex: "#38bdf8", note: "אין תאריך גיבוש עתידי - בונים בסיס רחב" };
  if (daysToGibush >= 43) return { id: "base", label: "בסיס", capMult: 0.9, maxHardOverride: null, hex: "#38bdf8", note: "בונים בסיס של סיבולת וכוח, בלי למהר" };
  if (daysToGibush >= 15) return { id: "build", label: "בנייה", capMult: 1, maxHardOverride: null, hex: "#10b981", note: "מעלים נפח ועצימות בהדרגה" };
  if (daysToGibush >= 8) return { id: "peak", label: "שיא", capMult: 1.05, maxHardOverride: null, hex: "#f59e0b", note: "שבועיים אחרונים של עומס מלא, בלי להמציא דברים חדשים" };
  return { id: "taper", label: "טייפר", capMult: 0.6, maxHardOverride: 0, hex: "#a78bfa", note: "שבוע אחרון: מורידים עומס, ישנים, מגיעים רעננים" };
}
const _gameFamCache = new Map();
function gameWorkoutFamilies(w) {
  if (!w) return [];
  const key = w.id || w.title;
  if (_gameFamCache.has(key)) return _gameFamCache.get(key);
  const t = w.title || ""; const c = w.catId || "";
  const fam = new Set();
  if (c === "אימוני חדר כושר" || c === "אימונים ללא ציוד") {
    const full = /full body|פול בודי/i.test(t);
    const lower = /legs|lower|quad|glute|posterior|רגליים|שרשרת אחורית/i.test(t);
    const core = /ליבה|core|יציבה סטטית/i.test(t);
    if (full) { fam.add("upper"); fam.add("lower"); }
    else if (lower) fam.add("lower");
    else if (core) fam.add("core");
    else fam.add("upper");
    if (/legs & abs/i.test(t)) fam.add("core");
    if (/emom|פירמידה|מטבולי|סיבולת/i.test(t)) { fam.add("endur"); if (/emom/i.test(t)) fam.add("cardio"); }
  } else if (c === "כושר קרבי כללי") { fam.add("cardio"); fam.add("endur"); }
  else if (c === "יום סיירות") { fam.add("cardio"); fam.add("endur"); fam.add("lower"); }
  else if (c === "מטכ\"ל") { fam.add("endur"); fam.add("cardio"); fam.add("core"); }
  else if (c === "שייטת") { fam.add("water"); fam.add("cardio"); }
  else if (c === "חובלים") { fam.add("water"); fam.add("endur"); }
  else if (c === "טייס") { fam.add("mental"); fam.add("cardio"); }
  else { fam.add("endur"); }
  const out = [...fam];
  _gameFamCache.set(key, out);
  return out;
}
const _gameBankCache = new WeakMap();
function gameBankIndex(bank) {
  let ix = _gameBankCache.get(bank);
  if (!ix) { ix = { byId: new Map(bank.map((w) => [w.id, w])), byTitle: new Map(bank.map((w) => [w.title, w])) }; _gameBankCache.set(bank, ix); }
  return ix;
}
function gameWorkoutOf(session, bank) {
  if (!session) return null;
  const ix = gameBankIndex(bank);
  return ix.byId.get(session.contentId) || ix.byTitle.get(session.title) || null;
}
const gameClamp = (v, a, b) => Math.max(a, Math.min(b, v));

function scorePlan(weeklyPlan, ctx) {
  const { bank, level, focusType, daysToGibush } = ctx;
  const rules = gameRules(level);
  const phase = gamePhase(daysToGibush);
  const focus = focusType ? GIBUSH_TRAINING_FOCUS[focusType] : null;
  const days = weeklyPlan.map((d, i) => {
    const s = (d.sessions || [])[0] || null;
    const w = s ? gameWorkoutOf(s, bank) : null;
    const personal = s ? (w ? w.load : 4) : 0;
    const gInt = d.group ? (d.group.intensity || "medium") : null;
    const group = gInt ? (GAME_GROUP_LOAD[gInt] || 6) : 0;
    return { i, day: d.day, session: s, w, personal, group, gInt, total: Math.min(12, personal + group), active: !!s || !!gInt, families: w ? gameWorkoutFamilies(w) : [] };
  });
  const warnings = [];
  const hardDay = (d) => d.total >= 7;
  const sessions = days.filter((d) => d.session);
  const groupDays = days.filter((d) => d.gInt);

  // ---- 1. load safety (30): the heart of the game - no heavy overload ----
  let safety = 30; const safetyNotes = [];
  days.forEach((d) => {
    if (d.total >= 11) { safety -= 10; warnings.push({ sev: "danger", text: `יום ${d.day}: עומס כפול (אימון אישי כבד + אימון קבוצתי) - סכנת פציעה` }); safetyNotes.push(`עומס כפול ביום ${d.day} (-10)`); }
    else if (d.total >= 9) { safety -= 5; warnings.push({ sev: "warn", text: `יום ${d.day}: עומס גבוה מאוד ביום אחד` }); safetyNotes.push(`עומס גבוה מאוד ביום ${d.day} (-5)`); }
  });
  for (let i = 0; i < days.length - 1; i++) {
    if (hardDay(days[i]) && hardDay(days[i + 1])) { safety -= 6; warnings.push({ sev: "danger", text: `${days[i].day} ו${days[i + 1].day}: שני ימים קשים ברצף בלי התאוששות` }); safetyNotes.push(`ימים קשים ברצף: ${days[i].day}-${days[i + 1].day} (-6)`); }
  }
  let run = 0;
  for (let i = 0; i <= days.length; i++) {
    const heavyish = i < days.length && days[i].active && days[i].total >= 5;
    if (heavyish) run++;
    else { if (run >= 3) { safety -= 4; warnings.push({ sev: "warn", text: `${run} ימי עומס רצופים - גוף צריך הפסקה באמצע` }); safetyNotes.push(`${run} ימי עומס רצופים (-4)`); } run = 0; }
  }
  const weeklyLoad = days.reduce((a, d) => a + d.total, 0);
  const cap = Math.round(rules.loadCap * phase.capMult);
  if (weeklyLoad > cap) { const pen = Math.min(10, Math.ceil((weeklyLoad - cap) / 2)); safety -= pen; warnings.push({ sev: "warn", text: `עומס שבועי ${weeklyLoad} מעל התקרה לרמה שלך (${cap})` }); safetyNotes.push(`עומס שבועי מעל התקרה (-${pen})`); }
  const hardCount = days.filter(hardDay).length;
  const maxHard = phase.maxHardOverride != null ? phase.maxHardOverride : rules.maxHard;
  if (hardCount > maxHard) { const pen = 4 * (hardCount - maxHard); safety -= pen; warnings.push({ sev: phase.id === "taper" ? "danger" : "warn", text: phase.id === "taper" ? "שבוע טייפר: אין מקום לימים קשים" : `${hardCount} ימים קשים - מומלץ עד ${maxHard} לרמה שלך` }); safetyNotes.push(`יותר מדי ימים קשים (-${pen})`); }
  safety = gameClamp(safety, 0, 30);
  if (safetyNotes.length === 0) safetyNotes.push("העומס מבוקר - אין עומס חזק מדי");

  // ---- 2. recovery (15) ----
  const restDays = days.filter((d) => !d.active).length;
  const minRest = 7 - rules.maxActive;
  let recovery = restDays < 1 ? 0 : Math.min(15, Math.round(15 * restDays / minRest));
  const recNotes = [];
  if (restDays < 1) { warnings.push({ sev: "danger", text: "אין אף יום מנוחה בשבוע" }); recNotes.push("אין יום מנוחה"); }
  else if (restDays < minRest) { warnings.push({ sev: "info", text: `מומלץ לפחות ${minRest} ימי מנוחה בשבוע` }); recNotes.push(`${restDays} ימי מנוחה מתוך ${minRest} מומלצים`); }
  else recNotes.push(`${restDays} ימי מנוחה`);
  let afterHard = 0;
  for (let i = 0; i < days.length - 1; i++) if (hardDay(days[i]) && days[i + 1].total >= 5 && !hardDay(days[i + 1])) afterHard++;
  if (afterHard) { recovery -= Math.min(5, afterHard * 2); recNotes.push("יום קשה בלי יום קל אחריו"); }
  recovery = gameClamp(recovery, 0, 15);

  // ---- 3. balance (20): coverage of the body + variety ----
  const fams = new Set(); sessions.forEach((d) => d.families.forEach((f) => fams.add(f)));
  const engine = ["cardio", "endur", "water", "mental"].some((f) => fams.has(f));
  const missingBody = [["upper", "פלג עליון"], ["lower", "פלג תחתון"], ["core", "ליבה"]].filter(([f]) => !fams.has(f)).map(([, l]) => l);
  if (!engine) missingBody.push("סיבולת");
  const coverage = 4 - missingBody.length;
  const required = Math.min(4, sessions.length);
  const cover = sessions.length === 0 ? 0 : Math.round(12 * Math.min(1, coverage / required));
  const seen = new Map(); sessions.forEach((d) => { const k = d.w ? d.w.id : d.session.title; seen.set(k, (seen.get(k) || 0) + 1); });
  let dup = 0; seen.forEach((v) => { if (v > 1) dup += v - 1; });
  const variety = sessions.length === 0 ? 0 : gameClamp(8 - dup * 3, 0, 8);
  const balance = cover + variety;
  const balNotes = [];
  if (sessions.length === 0) balNotes.push("אין אימונים אישיים");
  else { if (missingBody.length && sessions.length >= 2) balNotes.push(`חסר: ${missingBody.join(", ")}`); if (dup) balNotes.push("אותו אימון חוזר כמה פעמים"); if (!balNotes.length) balNotes.push("כיסוי גוף מאוזן וגיוון טוב"); }

  // ---- 4. group-day integration (10) ----
  let grp = 10; const grpNotes = [];
  if (groupDays.length === 0) grpNotes.push("אין אימון קבוצתי בשבוע");
  else {
    grpNotes.push(`${groupDays.length} ימי אימון קבוצתי נספרים בעומס (${groupDays.map((d) => d.day + " " + GAME_GROUP_LABEL[d.gInt]).join(", ")})`);
    groupDays.forEach((d) => {
      if (d.session) {
        const pen = d.personal >= 7 ? 5 : d.personal >= 4 ? 3 : 1;
        grp -= pen; grpNotes.push(`אימון אישי ביום קבוצתי ${d.day} (-${pen})`);
        if (pen >= 3) warnings.push({ sev: pen >= 5 ? "danger" : "warn", text: `יום ${d.day} הוא יום קבוצתי - אימון אישי ${pen >= 5 ? "כבד" : "בינוני"} מוסיף עומס מיותר` });
      }
      const prev = days[d.i - 1], next = days[d.i + 1];
      if (prev && prev.personal >= 8) { grp -= 2; grpNotes.push(`אימון כבד לפני יום קבוצתי (-2)`); }
      if (d.gInt === "heavy" && next && next.total >= 7) { grp -= 2; grpNotes.push(`יום קשה אחרי קבוצתי כבד (-2)`); }
    });
  }
  grp = gameClamp(grp, 0, 10);

  // ---- 5. goal alignment (15) ----
  const dimsCovered = new Set(); sessions.forEach((d) => { d.families.forEach((f) => (GAME_FAMILY_DIMS[f] || []).forEach((x) => dimsCovered.add(x))); if (d.personal <= 2) dimsCovered.add("recovery"); });
  const focusCat = focusType ? GAME_FOCUS_CATEGORY[focusType] : null;
  let align; const alignNotes = []; let missingDims = [];
  if (!focus) { align = sessions.length ? 9 : 0; alignNotes.push("בחר יעד גיבוש לניקוד מדויק יותר"); }
  else if (sessions.length === 0) { align = 0; alignNotes.push(`אין אימונים שמכוונים ל${focusType}`); missingDims = focus.dims.slice(); }
  else {
    const isAligned = (d) => (focusCat && d.w && d.w.catId === focusCat) || d.families.some((f) => (GAME_FAMILY_DIMS[f] || []).some((x) => focus.dims.includes(x)));
    const aligned = sessions.filter(isAligned).length;
    missingDims = focus.dims.filter((x) => !dimsCovered.has(x));
    const coverage = (focus.dims.length - missingDims.length) / focus.dims.length;
    const specific = focusCat ? sessions.filter((d) => d.w && d.w.catId === focusCat).length / sessions.length : null;
    const specPart = specific == null ? Math.min(1, (aligned / sessions.length) / 0.6) : Math.min(1, specific / 0.4);
    align = Math.round(15 * (0.4 * Math.min(1, (aligned / sessions.length) / 0.6) + 0.35 * coverage + 0.25 * specPart));
    alignNotes.push(`${aligned} מתוך ${sessions.length} אימונים מכוונים ל${focusType}`);
    if (specific != null && specific === 0) alignNotes.push(`אין אף אימון מקטגוריית ${focusCat}`);
    if (missingDims.length) alignNotes.push(`לא מכוסה: ${missingDims.slice(0, 3).join(", ")}`);
  }
  align = gameClamp(align, 0, 15);

  // ---- 6. frequency fit (10) ----
  const activeDays = days.filter((d) => d.active).length;
  let freq; const freqNotes = [];
  if (activeDays === 0) { freq = 0; freqNotes.push("אין ימי אימון"); }
  else if (activeDays >= rules.daysLo && activeDays <= rules.daysHi) { freq = 10; freqNotes.push(`${activeDays} ימי אימון - בול לרמה שלך`); }
  else if (activeDays === rules.daysLo - 1 || activeDays === rules.daysHi + 1) { freq = 6; freqNotes.push(`${activeDays} ימי אימון, היעד ${rules.daysLo}-${rules.daysHi}`); }
  else { freq = 2; freqNotes.push(`${activeDays} ימי אימון, היעד ${rules.daysLo}-${rules.daysHi}`); }
  if (activeDays > rules.maxActive) { freq = Math.min(freq, 2); warnings.push({ sev: "danger", text: `${activeDays} ימי פעילות - המקסימום לרמה שלך הוא ${rules.maxActive}` }); }

  // A week with (almost) no training can't be "safe" or "well recovered" - those points are earned by training sensibly.
  const activeNow = days.filter((d) => d.active).length;
  const presence = Math.min(1, activeNow / rules.daysLo);
  if (presence < 1) {
    safety = Math.round(safety * presence); recovery = Math.round(recovery * presence); grp = Math.round(grp * presence);
    safetyNotes.unshift(activeNow === 0 ? "אין אימונים - אין מה לדרג" : `רק ${activeNow} ימי אימון - הניקוד מוקטן`);
  }
  const parts = [
    { id: "safety", label: "בטיחות עומס", score: safety, max: 30, hex: "#ef4444", notes: safetyNotes },
    { id: "recovery", label: "התאוששות", score: recovery, max: 15, hex: "#a78bfa", notes: recNotes },
    { id: "balance", label: "איזון וגיוון", score: balance, max: 20, hex: "#38bdf8", notes: balNotes },
    { id: "group", label: "שילוב קבוצתי", score: grp, max: 10, hex: "#06b6d4", notes: grpNotes },
    { id: "goal", label: "התאמה ליעד", score: align, max: 15, hex: "#f59e0b", notes: alignNotes },
    { id: "freq", label: "תדירות", score: freq, max: 10, hex: "#10b981", notes: freqNotes },
  ];
  let total = Math.round(parts.reduce((a, p) => a + p.score, 0));
  // Principle: heavy overload must never look like a good week. Any danger-level problem caps the score,
  // and each additional one lowers the cap further.
  const dangerN = warnings.filter((w) => w.sev === "danger").length;
  if (dangerN > 0) {
    const capV = Math.max(30, 74 - 6 * (dangerN - 1));
    if (total > capV) { total = capV; parts[0].notes.unshift(`יש עומס חזק - הציון מוגבל ל-${capV} עד שיתוקן`); }
  }
  const grade = total >= 90 ? { id: "S", label: "עילית", hex: "#fbbf24" } : total >= 80 ? { id: "A", label: "מצוין", hex: "#10b981" } : total >= 65 ? { id: "B", label: "טוב", hex: "#38bdf8" } : total >= 50 ? { id: "C", label: "בינוני", hex: "#f59e0b" } : { id: "D", label: "דורש שיפור", hex: "#ef4444" };

  // graphics data
  const axes = GAME_AXES.map((ax) => {
    const count = sessions.filter((d) => d.families.some((f) => ax.fams.includes(f))).length;
    const target = !focus ? 0.7 : ax.dims.some((x) => focus.dims.includes(x)) ? 0.9 : 0.45;
    return { id: ax.id, label: ax.label, actual: Math.min(1, count / 2), target };
  });
  const zone = { upper: 0, core: 0, lower: 0 };
  sessions.forEach((d) => { d.families.forEach((f) => { if (f === "upper") zone.upper += d.personal; if (f === "core") zone.core += d.personal; if (f === "lower") zone.lower += d.personal; if (f === "cardio") zone.lower += d.personal * 0.5; if (f === "endur") { zone.core += d.personal * 0.3; zone.lower += d.personal * 0.3; } }); });
  groupDays.forEach((d) => { const g = d.group * 0.5; zone.upper += g; zone.core += g; zone.lower += g; });
  const body = { upper: Math.min(1, zone.upper / 14), core: Math.min(1, zone.core / 14), lower: Math.min(1, zone.lower / 14) };
  const order = { danger: 0, warn: 1, info: 2 };
  warnings.sort((a, b) => order[a.sev] - order[b.sev]);
  return { total, grade, parts, warnings, days, axes, body, phase, rules, activeDays, restDays, weeklyLoad, loadCap: cap, missingDims };
}

// ----- enforcing a sane week on any plan (used on AI output, and by auto-build) -----
function enforcePlanLogic(weeklyPlan, ctx, opts = {}) {
  const { bank, level, daysToGibush } = ctx;
  const rules = gameRules(level), phase = gamePhase(daysToGibush);
  let plan = weeklyPlan.map((d) => ({ ...d, sessions: (d.sessions || []).slice(0, 1) }));
  const changes = [];
  const loadOf = (d) => { const s = d.sessions[0]; if (!s) return 0; const w = gameWorkoutOf(s, bank); return w ? w.load : 4; };
  const gLoad = (d) => (d.group ? (GAME_GROUP_LOAD[d.group.intensity || "medium"] || 6) : 0);
  const total = (d) => Math.min(12, loadOf(d) + gLoad(d));
  const drop = (i, why) => { if (plan[i].sessions.length) { changes.push(`${plan[i].day}: הוסר "${plan[i].sessions[0].title}" - ${why}`); plan[i] = { ...plan[i], sessions: [] }; } };
  const lighten = (i, why, maxLoad = 5) => {
    const s = plan[i].sessions[0]; if (!s) return;
    const w = gameWorkoutOf(s, bank);
    const lighter = w && maxLoad >= 1 ? bank.filter((x) => x.catId === w.catId && x.load <= maxLoad && x.load < w.load).sort((a, b) => b.load - a.load)[0] : null;
    if (lighter && ctx.makeSession) { changes.push(`${plan[i].day}: "${s.title}" הוחלף באימון קל יותר - ${why}`); plan[i] = { ...plan[i], sessions: [ctx.makeSession(lighter)] }; }
    else drop(i, why);
  };
  if (opts.clearGroupDays) plan.forEach((d, i) => { if (d.group) drop(i, "יום אימון קבוצתי"); });
  plan.forEach((d, i) => { if (total(d) >= 11 && d.sessions.length) lighten(i, "עומס כפול עם האימון הקבוצתי", Math.min(5, 10 - gLoad(d))); });
  // taper: nothing heavy in the final week before the gibush
  if (phase.id === "taper") plan.forEach((d, i) => { if (loadOf(d) > 4) lighten(i, "שבוע טייפר", 4); });
  // too many active days
  const active = (d) => d.sessions.length > 0 || !!d.group;
  let guard = 0;
  while (plan.filter(active).length > rules.maxActive && guard++ < 10) {
    const cand = plan.map((d, i) => ({ i, d })).filter((x) => x.d.sessions.length && !x.d.group);
    if (!cand.length) break;
    cand.sort((a, b) => ((plan[b.i - 1] && active(plan[b.i - 1]) ? 1 : 0) + (plan[b.i + 1] && active(plan[b.i + 1]) ? 1 : 0)) - ((plan[a.i - 1] && active(plan[a.i - 1]) ? 1 : 0) + (plan[a.i + 1] && active(plan[a.i + 1]) ? 1 : 0)) || total(b.d) - total(a.d));
    drop(cand[0].i, `יותר מ-${rules.maxActive} ימי פעילות`);
  }
  // two hard days in a row: ease the second one
  for (let i = 0; i < plan.length - 1; i++) {
    if (total(plan[i]) >= 7 && total(plan[i + 1]) >= 7 && plan[i + 1].sessions.length) lighten(i + 1, "יום קשה אחרי יום קשה", Math.min(5, 6 - gLoad(plan[i + 1])));
  }
  // runs of 4+ active days: break them from the inside
  guard = 0;
  const runInfo = () => { let start = -1; for (let i = 0; i <= plan.length; i++) { const a = i < plan.length && active(plan[i]); if (a && start < 0) start = i; if (!a && start >= 0) { if (i - start >= 4) return [start, i - 1]; start = -1; } } return null; };
  let r;
  while ((r = runInfo()) && guard++ < 6) {
    const inner = []; for (let i = r[0] + 1; i < r[1]; i++) if (plan[i].sessions.length && !plan[i].group) inner.push(i);
    const pick = inner.sort((a, b) => total(plan[b]) - total(plan[a]))[0];
    if (pick == null) { const ends = [r[0], r[1]].filter((i) => plan[i].sessions.length && !plan[i].group); if (!ends.length) break; drop(ends[0], "יותר מדי ימים רצופים"); }
    else drop(pick, "יותר מדי ימים רצופים");
  }
  if (plan.every(active)) { const c = plan.map((d, i) => ({ i, d })).filter((x) => x.d.sessions.length && !x.d.group).sort((a, b) => total(a.d) - total(b.d))[0]; if (c) drop(c.i, "חייב להיות יום מנוחה"); }
  return { weeklyPlan: plan, changes };
}

// ----- auto-build and optimise -----
function gameRelevance(w, focus, focusType) {
  if (!focus) return 0;
  let s = (focusType && GAME_FOCUS_CATEGORY[focusType] === w.catId) ? 3 : 0;
  gameWorkoutFamilies(w).forEach((f) => { if ((GAME_FAMILY_DIMS[f] || []).some((d) => focus.dims.includes(d))) s += 1; });
  return s;
}
function gameCombos(arr, k) {
  const out = [];
  (function rec(start, acc) { if (acc.length === k) { out.push(acc.slice()); return; } for (let i = start; i < arr.length; i++) { acc.push(arr[i]); rec(i + 1, acc); acc.pop(); } })(0, []);
  return out;
}
function gamePool(bank, level, daysToGibush) {
  const rules = gameRules(level), phase = gamePhase(daysToGibush);
  const maxLoad = phase.id === "taper" ? 4 : rules.maxPersonalLoad;
  const pool = bank.filter((w) => w.load <= maxLoad);
  return pool.length >= 6 ? pool : bank.slice();
}
function placeWorkout(plan, dayIdx, w, makeSession) {
  return plan.map((d, i) => (i === dayIdx ? { ...d, sessions: w ? [makeSession(w)] : [] } : d));
}
function autoBuildWeek(base, ctx) {
  const { bank, level, focusType, daysToGibush, makeSession } = ctx;
  const rules = gameRules(level), phase = gamePhase(daysToGibush);
  const focus = focusType ? GIBUSH_TRAINING_FOCUS[focusType] : null;
  const blank = base.map((d) => ({ ...d, sessions: [] }));
  const groupCount = blank.filter((d) => d.group).length;
  const free = blank.map((_, i) => i).filter((i) => !blank[i].group);
  if (bank.length === 0 || free.length === 0) return { weeklyPlan: blank, score: scorePlan(blank, ctx) };
  // How many personal workouts: the level's target range minus the group days - and also try one more
  // (if the active-day cap allows) so a week that is only group training can still get balance and goal points.
  let baseN = Math.max(0, Math.min(free.length, rules.daysHi - groupCount));
  const options = new Set([baseN]);
  if (groupCount + baseN + 1 <= rules.maxActive && baseN + 1 <= free.length) options.add(baseN + 1);
  const capN = phase.id === "taper" ? 2 : 99;
  const Ns = [...options].map((n) => Math.min(n, capN)).filter((n) => n > 0);
  if (Ns.length === 0) return { weeklyPlan: blank, score: scorePlan(blank, ctx) };
  const pool = gamePool(bank, level, daysToGibush).slice().sort((a, b) => gameRelevance(b, focus, focusType) - gameRelevance(a, focus, focusType) || a.title.localeCompare(b.title));
  const top = pool.slice(0, 24);
  ["upper", "lower", "core", "cardio", "endur", "water", "mental"].forEach((f) => { const rep = pool.find((w) => gameWorkoutFamilies(w).includes(f)); if (rep && !top.includes(rep)) top.push(rep); });
  let best = null;
  [...new Set(Ns)].sort((x, y) => x - y).forEach((n) => {
    gameCombos(free, n).forEach((subset) => {
      let plan = blank; const used = new Set();
      subset.forEach((di) => {
        let pick = null, pickScore = -1;
        top.forEach((w) => { if (used.has(w.id)) return; const sc = scorePlan(placeWorkout(plan, di, w, makeSession), ctx).total; if (sc > pickScore) { pickScore = sc; pick = w; } });
        if (pick) { used.add(pick.id); plan = placeWorkout(plan, di, pick, makeSession); }
      });
      const sc = scorePlan(plan, ctx).total;
      if (!best || sc > best.sc) best = { plan, sc };
    });
  });
  const optimized = optimizeWeek(best.plan, { ...ctx, bank }, pool);
  return { weeklyPlan: optimized, score: scorePlan(optimized, ctx) };
}
// hill-climb: swap any workout for a better one, or move it to a better day, while the score keeps rising
function optimizeWeek(plan, ctx, poolOverride) {
  const { bank, level, daysToGibush, makeSession } = ctx;
  const pool = poolOverride || gamePool(bank, level, daysToGibush);
  let cur = plan, curScore = scorePlan(cur, ctx).total;
  for (let pass = 0; pass < 3; pass++) {
    let improved = false;
    cur.forEach((d, i) => {
      if (!(cur[i].sessions || []).length) return;
      const usedIds = new Set(cur.filter((x) => x.sessions.length).map((x) => x.sessions[0].contentId));
      pool.forEach((w) => {
        if (usedIds.has(w.id)) return;
        const cand = placeWorkout(cur, i, w, makeSession); const sc = scorePlan(cand, ctx).total;
        if (sc > curScore) { cur = cand; curScore = sc; improved = true; }
      });
      cur.forEach((_, j) => {
        if (j === i || cur[j].group || (cur[j].sessions || []).length || !(cur[i].sessions || []).length) return;
        const moved = cur.map((x, k) => (k === i ? { ...x, sessions: [] } : k === j ? { ...x, sessions: cur[i].sessions } : x));
        const sc = scorePlan(moved, ctx).total;
        if (sc > curScore) { cur = moved; curScore = sc; improved = true; }
      });
    });
    if (!improved) break;
  }
  return cur;
}
function recommendWorkouts(plan, ctx, limit = 6) {
  const { bank, level, daysToGibush, makeSession } = ctx;
  const base = scorePlan(plan, ctx).total;
  const pool = gamePool(bank, level, daysToGibush);
  const emptyDays = plan.map((d, i) => i).filter((i) => !(plan[i].sessions || []).length && !plan[i].group);
  const usedIds = new Set(plan.filter((d) => (d.sessions || []).length).map((d) => d.sessions[0].contentId));
  const out = [];
  pool.forEach((w) => {
    if (usedIds.has(w.id)) return;
    let bestDay = null, bestDelta = -999;
    emptyDays.forEach((di) => { const delta = scorePlan(placeWorkout(plan, di, w, makeSession), ctx).total - base; if (delta > bestDelta) { bestDelta = delta; bestDay = di; } });
    if (bestDay != null) out.push({ w, day: bestDay, delta: bestDelta, total: base + bestDelta });
  });
  return out.sort((a, b) => b.delta - a.delta || a.w.load - b.w.load).slice(0, limit);
}

/* ============================== PLAN BUILDER (GAME MODE) ============================== */
const GAME_CSS = `
  @keyframes gmPop { 0% { transform: scale(0.7); opacity: 0.2; } 60% { transform: scale(1.08); } 100% { transform: scale(1); opacity: 1; } }
  @keyframes gmShake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-7px); } 40% { transform: translateX(7px); } 60% { transform: translateX(-5px); } 80% { transform: translateX(5px); } }
  @keyframes gmDelta { 0% { opacity: 0; transform: translateY(14px) scale(0.8); } 18% { opacity: 1; transform: translateY(0) scale(1.1); } 80% { opacity: 1; } 100% { opacity: 0; transform: translateY(-26px); } }
  @keyframes gmSheet { from { transform: translateY(100%); } to { transform: translateY(0); } }
  @keyframes gmScan { from { transform: translateY(0); } to { transform: translateY(236px); } }
  @keyframes gmShimmer { 0% { background-position: -150% 0; } 100% { background-position: 250% 0; } }
  @keyframes gmDanger { 0%, 100% { box-shadow: 0 0 0 1px #ef444455 inset, 0 0 0 0 #ef444400; } 50% { box-shadow: 0 0 0 1px #ef4444aa inset, 0 0 16px 2px #ef444455; } }
`;
const GAME_FOCUS_OPTIONS = [
  { id: 'גיבוש מטכ"ל', short: 'מטכ"ל', img: sayeretWings },
  { id: "יום סיירות", short: "יום סיירות", img: null },
  { id: "גיבוש טיס", short: "טיס", img: tayasWings },
  { id: "גיבוש שייטת", short: "שייטת", img: shayetetWings },
];
const GAME_CHECKLISTS = {
  'גיבוש מטכ"ל': ["ריצת סיבולת קבועה", "ספרינטים וקצב משתנה", "סיבולת שרירית: שכיבות סמיכה ומתח", "כוח ליבה וגב", "עבודה עם משקל (תיק/אלונקה) בהדרגה", "אימון בעייפות ובעומס מצטבר", "שינה ותזונה מסודרות"],
  "יום סיירות": ["ריצות קצרות וספרינטים", "עבודה בחול או בשטח קשה", "סיבולת רגליים וליבה", "אימון זחילות ועבודה על הקרקע", "עבודה בקבוצה תחת לחץ", "שינה והתאוששות"],
  "גיבוש טיס": ["תרגול חשיבה, לוגיקה וזיכרון", "כושר גופני בסיסי יציב", "ריכוז תחת עייפות", "עבודת צוות והובלה", "הרגלי שינה קבועים"],
  "גיבוש שייטת": ["שחייה סדירה (קצרה וארוכה)", "אימוני מים וסנפירים אם יש גישה", "ספרינטים וזחילות", "כוח ליבה", "חוסן והתמדה במצבי קור ואי נוחות", "שינה והתאוששות"],
  none: ["ריצה סדירה", "כוח פלג עליון", "כוח פלג תחתון", "ליבה", "יום מנוחה אמיתי", "שינה ותזונה"],
};
const gameLevelHex = (load) => (load <= 3 ? "#10b981" : load <= 6 ? "#f59e0b" : "#ef4444");

function GameGauge({ score, grade }) {
  const cx = 120, cy = 118, r = 92;
  const arc = (from, to) => { const a0 = Math.PI * (1 - from / 100), a1 = Math.PI * (1 - to / 100); return `M ${(cx + r * Math.cos(a0)).toFixed(2)} ${(cy - r * Math.sin(a0)).toFixed(2)} A ${r} ${r} 0 0 1 ${(cx + r * Math.cos(a1)).toFixed(2)} ${(cy - r * Math.sin(a1)).toFixed(2)}`;
  };
  const zones = [[0, 50, "#ef4444"], [50, 65, "#f59e0b"], [65, 80, "#38bdf8"], [80, 90, "#10b981"], [90, 100, "#fbbf24"]];
  const angle = -90 + (gameClamp(score, 0, 100) * 180) / 100;
  return (
    <div className="relative mx-auto" style={{ width: 240, height: 150 }}>
      <svg viewBox="0 0 240 150" width="240" height="150">
        {zones.map(([a, b, c]) => <path key={a} d={arc(a, b)} fill="none" stroke={c} strokeWidth="12" strokeLinecap="butt" opacity="0.22" />)}
        <path d={arc(0, 100)} fill="none" stroke={grade.hex} strokeWidth="12" strokeLinecap="round" pathLength="100" style={{ strokeDasharray: `${gameClamp(score, 0, 100)} 100`, transition: "stroke-dasharray .9s cubic-bezier(.2,.8,.2,1), stroke .5s", filter: `drop-shadow(0 0 8px ${grade.hex})` }} />
        {Array.from({ length: 11 }).map((_, k) => { const a = Math.PI * (1 - k / 10); return <line key={k} x1={cx + (r - 17) * Math.cos(a)} y1={cy - (r - 17) * Math.sin(a)} x2={cx + (r - 23) * Math.cos(a)} y2={cy - (r - 23) * Math.sin(a)} stroke="#52525b" strokeWidth={k % 5 === 0 ? 2 : 1} />; })}
        <g style={{ transformOrigin: `${cx}px ${cy}px`, transform: `rotate(${angle}deg)`, transition: "transform .9s cubic-bezier(.2,1.3,.3,1)" }}>
          <line x1={cx} y1={cy} x2={cx} y2={cy - r + 20} stroke="#fff" strokeWidth="3" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 5px ${grade.hex})` }} />
        </g>
        <circle cx={cx} cy={cy} r="9" fill="#0b0d11" stroke={grade.hex} strokeWidth="3" />
      </svg>
      <div className="absolute left-0 right-0 text-center" style={{ top: 78 }}>
        <div className="text-[44px] font-black leading-none tabular-nums text-white" style={{ ...WCC_MONO, textShadow: `0 0 18px ${grade.hex}` }}><AnimatedNumber value={score} /></div>
        <div className="text-[10px] font-black tracking-[0.3em] text-zinc-500" style={WCC_MONO}>/ 100</div>
      </div>
    </div>
  );
}

function GameLoadTimeline({ res }) {
  const W = 340, H = 150, base = 120, bw = 34, gap = (W - 7 * bw) / 8;
  const scale = (v) => (v / 12) * 96;
  const LET = ["א", "ב", "ג", "ד", "ה", "ו", "ש"];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <defs><pattern id="gmHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#06b6d422" /><line x1="0" y1="0" x2="0" y2="6" stroke="#06b6d4" strokeWidth="3" /></pattern></defs>
      <rect x="0" y={base - scale(12)} width={W} height={scale(12) - scale(7)} fill="#ef444410" />
      <line x1="0" x2={W} y1={base - scale(7)} y2={base - scale(7)} stroke="#ef4444" strokeDasharray="4 4" strokeWidth="1" opacity="0.7" />
      <text x={W - 2} y={base - scale(7) - 3} textAnchor="end" fontSize="8" fill="#ef4444" fontWeight="800">אזור עומס חזק</text>
      <line x1="0" x2={W} y1={base} y2={base} stroke="#27272a" />
      {res.days.map((d, k) => {
        const x = gap + k * (bw + gap);
        const ph = scale(d.personal), gh = scale(d.group);
        const hard = d.total >= 7;
        return (
          <g key={k}>
            {d.personal > 0 && <rect x={x} y={base - ph} width={bw} height={ph} rx="4" fill={gameLevelHex(d.personal)} opacity="0.9" style={{ transformBox: "fill-box", transformOrigin: "bottom", animation: `fxGrow .6s ease-out ${k * 0.05}s both` }} />}
            {d.group > 0 && <rect x={x} y={base - ph - gh} width={bw} height={gh} rx="4" fill="url(#gmHatch)" stroke="#06b6d4" strokeWidth="1" style={{ transformBox: "fill-box", transformOrigin: "bottom", animation: `fxGrow .6s ease-out ${k * 0.05 + 0.1}s both` }} />}
            {!d.active && <text x={x + bw / 2} y={base - 6} textAnchor="middle" fontSize="12" fill="#6d5fa8">☾</text>}
            {d.total > 0 && <text x={x + bw / 2} y={base - scale(d.total) - 4} textAnchor="middle" fontSize="10" fontWeight="900" fill={hard ? "#f87171" : "#d4d4d8"} style={{ fontFamily: "ui-monospace, monospace" }}>{d.total}</text>}
            <text x={x + bw / 2} y={base + 14} textAnchor="middle" fontSize="10" fontWeight="800" fill="#71717a">{LET[k]}׳</text>
            {d.gInt && <text x={x + bw / 2} y={base + 25} textAnchor="middle" fontSize="7" fontWeight="800" fill="#22d3ee">קבוצתי</text>}
            {hard && res.days[k + 1] && res.days[k + 1].total >= 7 && <path d={`M ${x + bw - 2} ${base - scale(Math.max(d.total, res.days[k + 1].total)) - 14} h ${gap + 4}`} stroke="#ef4444" strokeWidth="2" style={{ animation: "fxBlink 1s infinite" }} />}
          </g>
        );
      })}
    </svg>
  );
}

function GameGapRadar({ axes }) {
  const size = 230, cx = 115, cy = 115, R = 72;
  const pt = (i, v) => { const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  const poly = (f) => axes.map((a, i) => pt(i, Math.max(0.05, f(a))).map((n) => n.toFixed(1)).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[250px] mx-auto block">
      {[0.33, 0.66, 1].map((k) => <polygon key={k} points={axes.map((_, i) => pt(i, k).map((n) => n.toFixed(1)).join(",")).join(" ")} fill="none" stroke="#3f3f46" strokeWidth="1" opacity="0.7" />)}
      {axes.map((_, i) => { const [x, y] = pt(i, 1); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#3f3f46" opacity="0.6" />; })}
      <polygon points={poly((a) => a.target)} fill="#f59e0b14" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" />
      <polygon points={poly((a) => a.actual)} fill="#22d3ee33" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" style={{ transformOrigin: `${cx}px ${cy}px`, animation: "fxScaleIn .8s ease-out both", filter: "drop-shadow(0 0 6px #22d3ee88)" }} />
      {axes.map((a, i) => { const [x, y] = pt(i, 1.3); const gap = a.target - a.actual > 0.25; return <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="800" fill={gap ? "#fbbf24" : "#a1a1aa"}>{a.label}</text>; })}
    </svg>
  );
}

function GameBodyHeat({ body }) {
  const col = (v) => (v < 0.34 ? "#10b981" : v < 0.67 ? "#f59e0b" : "#ef4444");
  const z = (v) => ({ fill: col(v), fillOpacity: 0.18 + v * 0.62, stroke: col(v), strokeWidth: 1.5, style: { filter: v > 0.05 ? `drop-shadow(0 0 ${3 + v * 8}px ${col(v)})` : "none", transition: "all .6s" } });
  const rows = [["פלג עליון", body.upper], ["ליבה", body.core], ["פלג תחתון", body.lower]];
  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0 overflow-hidden rounded-2xl" style={{ width: 150, height: 240, background: "#06080b" }}>
        <svg viewBox="0 0 160 252" width="150" height="240">
          <circle cx="80" cy="20" r="15" fill="#27272a" stroke="#3f3f46" />
          <rect x="72" y="33" width="16" height="12" rx="4" fill="#27272a" />
          <path d="M 44 48 L 116 48 L 110 104 L 50 104 Z" {...z(body.upper)} />
          <rect x="16" y="52" width="20" height="74" rx="10" {...z(body.upper)} />
          <rect x="124" y="52" width="20" height="74" rx="10" {...z(body.upper)} />
          <rect x="52" y="106" width="56" height="48" rx="12" {...z(body.core)} />
          <rect x="50" y="156" width="27" height="86" rx="13" {...z(body.lower)} />
          <rect x="83" y="156" width="27" height="86" rx="13" {...z(body.lower)} />
        </svg>
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #22d3ee, transparent)", boxShadow: "0 0 10px #22d3ee", animation: "gmScan 3.2s linear infinite" }} />
      </div>
      <div className="flex-1 space-y-2.5">
        {rows.map(([l, v]) => (
          <div key={l}>
            <div className="flex items-center justify-between text-[11px] font-bold"><span className="text-zinc-300">{l}</span><span style={{ ...WCC_MONO, color: col(v) }}>{Math.round(v * 100)}%</span></div>
            <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden mt-1"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${v * 100}%`, background: col(v), boxShadow: `0 0 8px ${col(v)}` }} /></div>
            <div className="text-[9.5px] text-zinc-600 mt-0.5">{v < 0.34 ? "עומס נמוך" : v < 0.67 ? "עומס טוב" : "עומס גבוה - שים לב להתאוששות"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GamePhaseStepper({ phase, daysToGibush }) {
  const steps = [["base", "בסיס"], ["build", "בנייה"], ["peak", "שיא"], ["taper", "טייפר"]];
  const cur = steps.findIndex(([id]) => id === phase.id);
  return (
    <div>
      <div className="flex items-center">
        {steps.map(([id, label], k) => (
          <React.Fragment key={id}>
            <div className="flex flex-col items-center gap-1 w-14">
              <div className="relative w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black" style={k <= cur ? { background: phase.hex, color: "#000", boxShadow: k === cur ? `0 0 14px ${phase.hex}` : "none" } : { background: "#18181b", color: "#52525b", boxShadow: "0 0 0 1px #3f3f46 inset" }}>
                {k === cur && <span aria-hidden="true" className="absolute inset-0 rounded-full" style={{ border: `2px solid ${phase.hex}`, animation: "fxPing 1.8s ease-out infinite" }} />}
                {k + 1}
              </div>
              <span className="text-[10px] font-bold" style={{ color: k === cur ? phase.hex : "#71717a" }}>{label}</span>
            </div>
            {k < steps.length - 1 && <div className="flex-1 h-[2px] -mt-4" style={{ background: k < cur ? phase.hex : "#27272a" }} />}
          </React.Fragment>
        ))}
      </div>
      <div className="text-[11px] text-zinc-400 mt-2 leading-snug"><span className="font-black" style={{ color: phase.hex }}>שלב {phase.label}</span>{daysToGibush != null && daysToGibush >= 0 ? ` · ${daysToGibush} ימים לגיבוש` : ""} - {phase.note}</div>
    </div>
  );
}

function GameSparkline({ history }) {
  if (history.length < 2) return <div className="text-[11px] text-zinc-500 text-center py-3">החל כמה שבועות כדי לראות מגמה</div>;
  const pts = history.slice(-8);
  const W = 300, H = 70, xs = (i) => 10 + (i * (W - 20)) / (pts.length - 1), ys = (v) => H - 8 - (v / 100) * (H - 16);
  const line = pts.map((p, i) => `${xs(i).toFixed(1)},${ys(p.score).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <line x1="0" x2={W} y1={ys(80)} y2={ys(80)} stroke="#10b98150" strokeDasharray="3 4" />
      <polyline points={line} fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 5px #22d3ee)" }} />
      {pts.map((p, i) => <g key={i}><circle cx={xs(i)} cy={ys(p.score)} r="4" fill="#0b0d11" stroke="#22d3ee" strokeWidth="2" /><text x={xs(i)} y={ys(p.score) - 8} textAnchor="middle" fontSize="9" fontWeight="900" fill="#d4d4d8">{p.score}</text></g>)}
    </svg>
  );
}

function PlanBuilder({ plan, bank, level, gibushType, daysToGibush, gibushHex, makeSession, onApply, onClose, showToast }) {
  const blankWeek = () => WEEK_DAYS_HE.map((d) => ({ day: d, sessions: [] }));
  const [draft, setDraft] = useState(() => {
    try { const raw = JSON.parse(localStorage.getItem("sayert_builder_draft_v1") || "null"); if (raw && Array.isArray(raw.draft) && raw.draft.length === 7) return raw.draft; } catch (e) {}
    return plan?.weeklyPlan?.length === 7 ? plan.weeklyPlan.map((d) => ({ ...d, sessions: (d.sessions || []).slice(0, 1) })) : blankWeek();
  });
  const [resumed] = useState(() => { try { return !!localStorage.getItem("sayert_builder_draft_v1"); } catch (e) { return false; } });
  const [past, setPast] = useState([]);
  const [future, setFuture] = useState([]);
  const [focusType, setFocusType] = useState(() => { try { const v = localStorage.getItem("sayert_path_focus"); if (v && GIBUSH_TRAINING_FOCUS[v]) return v; } catch (e) {} return GIBUSH_TRAINING_FOCUS[gibushType] ? gibushType : null; });
  const [pickerDay, setPickerDay] = useState(null);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [sortMode, setSortMode] = useState("impact");
  const [pending, setPending] = useState(null);
  const [deltaChip, setDeltaChip] = useState(null);
  const [shaking, setShaking] = useState(false);
  const shake = () => { setShaking(true); setTimeout(() => setShaking(false), 480); };
  const [popDay, setPopDay] = useState(null);
  const [openPart, setOpenPart] = useState(null);
  const [confirmApply, setConfirmApply] = useState(false);
  const [logLines, setLogLines] = useState([]);
  const [history, setHistory] = useState(() => { try { return JSON.parse(localStorage.getItem("sayert_path_score_history") || "[]"); } catch (e) { return []; } });
  const [checks, setChecks] = useState({});
  const makeRef = useRef(makeSession); makeRef.current = makeSession;
  const stableMake = useMemo(() => (w) => makeRef.current(w), []);
  const bankKey = bank.map((w) => `${w.id}:${w.load}`).join("|");
  const bankStable = useMemo(() => bank, [bankKey]);
  const ctx = useMemo(() => ({ bank: bankStable, level, focusType, daysToGibush, makeSession: stableMake }), [bankStable, level, focusType, daysToGibush, stableMake]);
  const res = useMemo(() => scorePlan(draft, ctx), [draft, ctx]);
  const planRes = useMemo(() => (plan?.weeklyPlan?.length === 7 ? scorePlan(plan.weeklyPlan, ctx) : null), [plan, ctx]);
  const recs = useMemo(() => recommendWorkouts(draft, ctx, 5), [draft, ctx]);
  const checklist = GAME_CHECKLISTS[focusType] || GAME_CHECKLISTS.none;
  const checkKey = `sayert_path_checklist_${focusType || "none"}`;
  const cats = useMemo(() => [...new Map(bankStable.map((w) => [w.catId, w.catTitle])).entries()], [bankStable]);

  useEffect(() => { try { localStorage.setItem("sayert_builder_draft_v1", JSON.stringify({ draft })); } catch (e) {} }, [draft]);
  useEffect(() => { try { setChecks(JSON.parse(localStorage.getItem(checkKey) || "{}")); } catch (e) { setChecks({}); } }, [checkKey]);
  useEffect(() => { if (!deltaChip) return; const t = setTimeout(() => setDeltaChip(null), 1900); return () => clearTimeout(t); }, [deltaChip]);
  useEffect(() => { if (popDay == null) return; const t = setTimeout(() => setPopDay(null), 700); return () => clearTimeout(t); }, [popDay]);
  useEffect(() => {
    function onKey(e) {
      if (!(e.ctrlKey || e.metaKey)) return;
      const tag = document.activeElement?.tagName; if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "z" || e.key === "Z") { e.preventDefault(); undo(); } else if (e.key === "y" || e.key === "Y") { e.preventDefault(); redo(); }
    }
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  });

  function commit(next) {
    const after = scorePlan(next, ctx);
    setPast((p) => [...p.slice(-29), draft]); setFuture([]);
    setDraft(next);
    setDeltaChip({ v: after.total - res.total, k: Date.now() });
    const hadDanger = res.warnings.some((w) => w.sev === "danger");
    if (after.warnings.some((w) => w.sev === "danger") && !hadDanger) { shake(); try { navigator.vibrate?.([30, 40, 30]); } catch (e) {} }
    if (after.total >= 90 && res.total < 90) fxConfetti([after.grade.hex, "#ffffff", "#a855f7"], { count: 40, y: window.innerHeight * 0.3 });
  }
  function undo() { if (!past.length) return; setFuture((f) => [draft, ...f]); setDraft(past[past.length - 1]); setPast(past.slice(0, -1)); }
  function redo() { if (!future.length) return; setPast((p) => [...p, draft]); setDraft(future[0]); setFuture(future.slice(1)); }
  function setDay(i, w) { setPopDay(i); commit(draft.map((d, k) => (k === i ? { ...d, sessions: w ? [makeSession(w)] : [] } : d))); }
  function tryPlace(i, w) {
    const next = draft.map((d, k) => (k === i ? { ...d, sessions: [makeSession(w)] } : d));
    const before = new Set(res.warnings.filter((x) => x.sev !== "info").map((x) => x.text));
    const fresh = scorePlan(next, ctx).warnings.filter((x) => x.sev !== "info" && !before.has(x.text));
    if (fresh.length) { setPending({ day: i, w, warns: fresh }); shake(); try { navigator.vibrate?.(25); } catch (e) {} return; }
    setPending(null); setPickerDay(null); setDay(i, w);
  }
  function cycleGroup(i) {
    const order = [null, "light", "medium", "heavy"];
    const cur = draft[i].group ? draft[i].group.intensity || "medium" : null;
    const nxt = order[(order.indexOf(cur) + 1) % order.length];
    commit(draft.map((d, k) => { if (k !== i) return d; const { group, ...rest } = d; return nxt ? { ...rest, group: { intensity: nxt } } : rest; }));
  }
  function duplicateDay(i) {
    const s = draft[i].sessions[0]; if (!s) return;
    const target = draft.findIndex((d, k) => k > i && !d.sessions.length && !d.group);
    if (target < 0) { showToast?.("אין יום פנוי אחריו", "error"); return; }
    setPopDay(target); commit(draft.map((d, k) => (k === target ? { ...d, sessions: [s] } : d)));
  }
  function runAuto() { const out = autoBuildWeek(draft, ctx); commit(out.weeklyPlan); setLogLines([`נבנה שבוע חדש לפי הדרגה, יעד ושלב: ציון ${out.score.total}`]); }
  function runOptimize() { const out = optimizeWeek(draft, ctx); const sc = scorePlan(out, ctx).total; if (sc <= res.total) { showToast?.("אין מה לשפר - זה כבר הסידור הטוב ביותר", "info"); return; } commit(out); setLogLines([`האופטימיזציה שיפרה את הציון מ-${res.total} ל-${sc}`]); }
  function runFix() { const out = enforcePlanLogic(draft, ctx); if (!out.changes.length) { showToast?.("אין מה לתקן - העומס מבוקר", "info"); return; } commit(out.weeklyPlan); setLogLines(out.changes); }
  function resetToPlan() { setPast((p) => [...p.slice(-29), draft]); setFuture([]); setDraft(plan?.weeklyPlan?.length === 7 ? plan.weeklyPlan.map((d) => ({ ...d, sessions: (d.sessions || []).slice(0, 1) })) : blankWeek()); setLogLines([]); }
  function clearAll() { commit(draft.map((d) => ({ ...d, sessions: [] }))); }
  function pickFocus(id) { setFocusType(id); try { if (id) localStorage.setItem("sayert_path_focus", id); else localStorage.removeItem("sayert_path_focus"); } catch (e) {} }
  function toggleCheck(k) { const next = { ...checks, [k]: !checks[k] }; setChecks(next); try { localStorage.setItem(checkKey, JSON.stringify(next)); } catch (e) {} }
  function apply() {
    const sessions = draft.filter((d) => d.sessions.length).length;
    if (sessions === 0) { showToast?.("בחר לפחות אימון אחד", "error"); return; }
    if (res.warnings.some((w) => w.sev === "danger") && !confirmApply) { setConfirmApply(true); shake(); return; }
    const nextHist = [...history, { t: new Date().toISOString(), score: res.total }].slice(-12);
    setHistory(nextHist); try { localStorage.setItem("sayert_path_score_history", JSON.stringify(nextHist)); localStorage.removeItem("sayert_builder_draft_v1"); } catch (e) {}
    fxConfetti([res.grade.hex, "#ffffff", "#22d3ee"], { count: 50 });
    onApply(draft, { score: res.total, focusType });
  }

  const cycleLabel = (g) => (g ? GAME_GROUP_LABEL[g.intensity || "medium"] : null);
  const focusInfo = focusType ? GIBUSH_TRAINING_FOCUS[focusType] : null;
  const pickerList = useMemo(() => {
    if (pickerDay == null) return [];
    const used = new Set(draft.map((d, k) => (k === pickerDay ? null : d.sessions[0]?.contentId)).filter(Boolean));
    const q = search.trim().toLowerCase();
    const baseTotal = res.total;
    return bankStable
      .filter((w) => (catFilter === "all" || w.catId === catFilter) && (!q || w.title.toLowerCase().includes(q)))
      .map((w) => {
        const sc = scorePlan(draft.map((d, k) => (k === pickerDay ? { ...d, sessions: [stableMake(w)] } : d)), ctx);
        const aligned = focusInfo && (GAME_FOCUS_CATEGORY[focusType] === w.catId || gameWorkoutFamilies(w).some((f) => (GAME_FAMILY_DIMS[f] || []).some((x) => focusInfo.dims.includes(x))));
        return { w, delta: sc.total - baseTotal, used: used.has(w.id), aligned: !!aligned, danger: sc.warnings.some((x) => x.sev === "danger") };
      })
      .sort((a, b) => (sortMode === "impact" ? b.delta - a.delta : sortMode === "level" ? a.w.load - b.w.load : a.w.title.localeCompare(b.w.title)));
  }, [pickerDay, draft, bankStable, catFilter, search, sortMode, ctx, focusType]);

  const gradeHex = res.grade.hex;
  const dangerCount = res.warnings.filter((w) => w.sev === "danger").length;
  const doneChecks = checklist.filter((_, k) => checks[k]).length;
  const card = { background: "#0a0b0f", boxShadow: "0 0 0 1px #ffffff12 inset" };

  return (
    <div className="space-y-3 fx-stagger">
      <style>{GAME_CSS}{WCC_CSS}</style>
      {/* ===== score hero ===== */}
      <div className="relative rounded-3xl overflow-hidden pb-4" style={{ background: "#06070a", boxShadow: `0 0 0 1px ${gradeHex}40 inset, 0 24px 70px -28px ${gradeHex}88`, animation: shaking ? "gmShake .45s ease-out" : undefined }}>
        <FxFrame hex={gradeHex} hex2="#a855f7" radius="1.5rem" />
        <HudCorners hex={gradeHex} corners={4} inset={9} />
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(#ffffff06 1px, transparent 1px), linear-gradient(90deg, #ffffff06 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div className="relative px-4 pt-4 flex items-center gap-2">
          <button aria-label="חזרה" onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#ffffff0a" }}><ChevronRight size={15} className="text-zinc-300" /></button>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-black tracking-[0.25em] text-cyan-300" style={WCC_MONO}>GAME.MODE // BUILD</div>
            <div className="text-[16px] font-black text-zinc-50 leading-tight">בנה את השבוע שלך</div>
          </div>
          <button onClick={undo} disabled={!past.length} className="w-8 h-8 rounded-xl text-[15px] text-zinc-300 disabled:opacity-25" style={{ background: "#ffffff0a" }} title="בטל">↶</button>
          <button onClick={redo} disabled={!future.length} className="w-8 h-8 rounded-xl text-[15px] text-zinc-300 disabled:opacity-25" style={{ background: "#ffffff0a" }} title="בצע שוב">↷</button>
        </div>
        <div className="relative mt-1">
          <GameGauge score={res.total} grade={res.grade} />
          {deltaChip && deltaChip.v !== 0 && (
            <div key={deltaChip.k} className="absolute top-8 left-8 rounded-full px-3 py-1 text-[15px] font-black" style={{ ...WCC_MONO, color: "#000", background: deltaChip.v > 0 ? "#10b981" : "#ef4444", boxShadow: `0 0 18px ${deltaChip.v > 0 ? "#10b981" : "#ef4444"}`, animation: "gmDelta 1.9s ease-out both" }}>{deltaChip.v > 0 ? "+" : "−"}{Math.abs(deltaChip.v)}</div>
          )}
          <div className="flex items-center justify-center gap-2 -mt-1">
            <div className="relative rounded-xl px-3 py-1 overflow-hidden" style={{ background: `${gradeHex}22`, boxShadow: `0 0 0 1.5px ${gradeHex} inset` }}>
              {res.grade.id === "S" && <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(105deg, transparent 30%, #ffffff66 50%, transparent 70%)", backgroundSize: "250% 100%", animation: "gmShimmer 2.4s linear infinite" }} />}
              <span className="relative text-[20px] font-black" style={{ color: gradeHex, ...WCC_MONO }}>{res.grade.id}</span>
            </div>
            <span className="text-[13px] font-black" style={{ color: gradeHex }}>{res.grade.label}</span>
            {dangerCount > 0 && <span className="text-[11px] font-black text-red-400 flex items-center gap-1 rounded-full px-2 py-0.5" style={{ animation: "gmDanger 1.4s ease-in-out infinite" }}><ShieldAlert size={11} /> עומס חזק</span>}
          </div>
          {planRes && (
            <div className="text-center text-[11px] text-zinc-500 mt-2" style={WCC_MONO}>
              CURRENT {planRes.total} → DRAFT {res.total} <span style={{ color: res.total >= planRes.total ? "#10b981" : "#ef4444" }}>({res.total >= planRes.total ? "+" : "−"}{Math.abs(res.total - planRes.total)})</span>
            </div>
          )}
        </div>
        <div className="relative px-4 mt-3 space-y-1.5">
          {res.parts.map((p) => (
            <button key={p.id} onClick={() => setOpenPart(openPart === p.id ? null : p.id)} className="w-full text-right">
              <div className="flex items-center justify-between text-[11px] font-bold"><span className="text-zinc-300">{p.label}</span><span style={{ ...WCC_MONO, color: p.score >= p.max * 0.8 ? "#10b981" : p.score >= p.max * 0.5 ? "#f59e0b" : "#ef4444" }}>{p.score}/{p.max}</span></div>
              <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden mt-1"><div className="h-full rounded-full transition-all duration-700" style={{ width: `${(p.score / p.max) * 100}%`, background: p.hex, boxShadow: `0 0 8px ${p.hex}` }} /></div>
              {openPart === p.id && <div className="text-[10.5px] text-zinc-400 mt-1.5 space-y-0.5 text-right" style={{ animation: "wccPanelIn .25s ease-out both" }}>{p.notes.map((n, k) => <div key={k}>• {n}</div>)}</div>}
            </button>
          ))}
        </div>
        <div className="relative px-4 mt-3.5 grid grid-cols-2 gap-1.5">
          <button onClick={runAuto} className="rounded-xl py-2.5 text-[12px] font-black text-black flex items-center justify-center gap-1.5 active:scale-95 transition" style={{ background: "linear-gradient(135deg, #22d3ee, #a855f7)" }}><Sparkles size={13} /> בנה לי שבוע ממוקד</button>
          <button onClick={runOptimize} className="rounded-xl py-2.5 text-[12px] font-black flex items-center justify-center gap-1.5 active:scale-95 transition" style={{ color: "#a5f3fc", background: "#22d3ee14", boxShadow: "0 0 0 1px #22d3ee50 inset" }}><Zap size={13} /> אופטימיזציה</button>
          <button onClick={runFix} className="rounded-xl py-2.5 text-[12px] font-black flex items-center justify-center gap-1.5 active:scale-95 transition" style={{ color: "#fca5a5", background: "#ef444414", boxShadow: "0 0 0 1px #ef444450 inset" }}><Shield size={13} /> תקן עומס</button>
          <button onClick={apply} className="rounded-xl py-2.5 text-[12px] font-black text-black flex items-center justify-center gap-1.5 active:scale-95 transition" style={{ background: "linear-gradient(135deg, #10b981, #34d399)" }}><Check size={13} /> החל על המסלול</button>
        </div>
        {confirmApply && (
          <div className="relative mx-4 mt-2.5 rounded-xl p-3 flex items-center gap-2" style={{ background: "#ef444418", boxShadow: "0 0 0 1px #ef444455 inset", animation: "gmDanger 1.4s ease-in-out infinite" }}>
            <ShieldAlert size={16} className="text-red-400 shrink-0" />
            <span className="text-[11.5px] text-red-200 flex-1">יש אזהרת עומס חזק בשבוע הזה. להחיל בכל זאת?</span>
            <button onClick={apply} className="text-[11px] font-black text-black bg-red-400 rounded-lg px-2.5 py-1.5">כן</button>
            <button aria-label="סגור" onClick={() => setConfirmApply(false)} className="text-zinc-400"><X size={14} /></button>
          </div>
        )}
        {logLines.length > 0 && (
          <div className="relative mx-4 mt-2.5 rounded-xl p-2.5 text-[10.5px] text-cyan-200/90 space-y-0.5" style={{ background: "#040506", boxShadow: "0 0 0 1px #22d3ee30 inset", ...WCC_MONO, direction: "rtl" }}>
            {logLines.slice(0, 5).map((l, k) => <div key={k}>$ {l}</div>)}
          </div>
        )}
      </div>

      {resumed && plan && (
        <button onClick={resetToPlan} className="w-full text-[11px] font-bold text-zinc-500 underline text-center">חזרת לטיוטה שהשארת - להתחיל מהמסלול הנוכחי</button>
      )}

      {/* ===== focus ===== */}
      <div className="rounded-2xl p-3.5" style={card}>
        <FxSectionHead icon={Target} title="מיקוד גיבוש" hex="#f59e0b" right={<span className="text-[10px] text-zinc-600">נקודות מותאמות ליעד</span>} />
        <div className="flex gap-2 overflow-x-auto pt-3 pb-1" style={{ scrollbarWidth: "none" }}>
          {GAME_FOCUS_OPTIONS.map((o) => {
            const hex = (GIBUSH_TYPE_COLORS[o.id] || {}).hex || "#a1a1aa"; const on = focusType === o.id;
            return (
              <button key={o.id} onClick={() => pickFocus(on ? null : o.id)} {...fxTilt(6)} className="relative shrink-0 rounded-2xl overflow-hidden text-center" style={{ ...fxTiltStyle, width: 84, height: 92, boxShadow: on ? `0 0 0 2px ${hex}, 0 0 18px ${hex}66` : "0 0 0 1px #ffffff18 inset", background: "#0b0d11" }}>
                {o.img ? <img src={o.img} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: on ? 0.55 : 0.3 }} /> : <Target size={44} className="absolute left-1/2 top-3 -translate-x-1/2" style={{ color: hex, opacity: 0.35 }} />}
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 20%, #000000dd)` }} />
                <FxSpot radius="1rem" />
                <div className="absolute inset-x-0 bottom-1.5 text-[11px] font-black text-white">{o.short}</div>
                {on && <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: hex }}><Check size={10} className="text-black" /></span>}
              </button>
            );
          })}
        </div>
        {focusInfo ? <div className="text-[11px] text-zinc-400 leading-snug mt-2">{focusInfo.note}</div> : <div className="text-[11px] text-zinc-500 mt-2">בחר גיבוש כדי לקבל ניקוד התאמה והמלצות ממוקדות</div>}
        <div className="mt-3"><GamePhaseStepper phase={res.phase} daysToGibush={daysToGibush} /></div>
      </div>

      {/* ===== week builder ===== */}
      <div className="rounded-2xl p-3.5" style={card}>
        <FxSectionHead icon={CalendarDays} title="השבוע שלך" hex="#22d3ee" right={<button onClick={clearAll} className="text-[10px] font-bold text-zinc-500">נקה הכל</button>} />
        <div className="space-y-2 mt-3">
          {draft.map((d, i) => {
            const s = d.sessions[0]; const w = s ? gameWorkoutOf(s, bankStable) : null; const info = res.days[i];
            const hex = w ? gameLevelHex(w.load) : "#52525b";
            return (
              <div key={i} className="relative rounded-xl overflow-hidden flex items-stretch" style={{ background: d.group ? "repeating-linear-gradient(135deg, #06b6d414 0 6px, transparent 6px 12px), #0b0d11" : "#0b0d11", boxShadow: `0 0 0 1px ${d.group ? "#06b6d455" : "#ffffff12"} inset`, animation: popDay === i ? "gmPop .5s ease-out" : undefined }}>
                <div className="w-12 shrink-0 flex flex-col items-center justify-center py-2" style={{ background: "#ffffff06" }}>
                  <span className="text-[13px] font-black text-zinc-100">{["א", "ב", "ג", "ד", "ה", "ו", "ש"][i]}׳</span>
                  <span className="text-[9px] font-bold text-zinc-600" style={WCC_MONO}>{info.total || "—"}</span>
                </div>
                <div className="flex-1 min-w-0 p-2">
                  {s ? (
                    <button onClick={() => { setPending(null); setSearch(""); setPickerDay(i); }} className="w-full text-right flex items-center gap-2">
                      <div className="w-1 self-stretch rounded-full" style={{ background: hex, boxShadow: `0 0 8px ${hex}` }} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12.5px] font-black text-zinc-100 truncate">{s.title}</div>
                        <div className="flex items-center gap-1.5 mt-0.5"><span className="text-[9.5px] font-bold text-zinc-500 truncate">{s.category}</span>{w && <span className="text-[9px] font-black rounded px-1" style={{ background: `${hex}22`, color: hex }}>עומס {w.load}</span>}</div>
                      </div>
                    </button>
                  ) : (
                    <button onClick={() => { setPending(null); setSearch(""); setPickerDay(i); }} className="w-full rounded-lg py-2.5 text-[12px] font-bold text-zinc-500 flex items-center justify-center gap-1" style={{ border: "1.5px dashed #3f3f46" }}><Plus size={13} /> {d.group ? "הוסף אימון אישי (לא מומלץ)" : "בחר אימון"}</button>
                  )}
                  {d.group && <div className="text-[10px] font-black text-cyan-300 mt-1 flex items-center gap-1"><Users size={10} /> אימון קבוצתי · {cycleLabel(d.group)} · נספר בעומס</div>}
                </div>
                <div className="flex flex-col items-center justify-center gap-1 px-1.5">
                  <button onClick={() => cycleGroup(i)} title="אימון קבוצתי" className="w-7 h-7 rounded-lg flex items-center justify-center" style={d.group ? { background: "#06b6d4", color: "#000" } : { background: "#ffffff0a", color: "#71717a" }}><Users size={12} /></button>
                  {s ? <button onClick={() => setDay(i, null)} title="הסר" className="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-500" style={{ background: "#ffffff0a" }}><X size={12} /></button> : null}
                </div>
                {s && <button onClick={() => duplicateDay(i)} title="שכפל ליום הפנוי הבא" className="absolute top-1 left-1 w-5 h-5 rounded text-zinc-600 flex items-center justify-center"><Copy size={10} /></button>}
              </div>
            );
          })}
        </div>
        <div className="text-[10px] text-zinc-600 mt-2.5 leading-snug">לחץ על <Users size={9} className="inline" /> כדי לסמן יום אימון קבוצתי (קל / בינוני / כבד). הוא נכנס לחישוב העומס והניקוד.</div>
      </div>

      {/* ===== graphics ===== */}
      <div className="rounded-2xl p-3.5" style={card}>
        <FxSectionHead icon={BarChart3} title="עומס לאורך השבוע" hex="#ef4444" right={<span className="text-[10px] font-bold text-zinc-500" style={WCC_MONO}>{res.weeklyLoad}/{res.loadCap}</span>} />
        <div className="mt-2"><GameLoadTimeline res={res} /></div>
        <div className="flex items-center gap-3 text-[9.5px] text-zinc-500 mt-1"><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-emerald-500" /> קל</span><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-amber-500" /> בינוני</span><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-red-500" /> כבד</span><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{ background: "repeating-linear-gradient(45deg, #06b6d4 0 2px, #06b6d433 2px 4px)" }} /> קבוצתי</span></div>
      </div>
      <div className="rounded-2xl p-3.5" style={card}>
        <FxSectionHead icon={Activity} title="פערים מול היעד" hex="#22d3ee" right={<span className="text-[10px] text-zinc-500">כחול = יש · כתום מקווקו = היעד</span>} />
        <div className="mt-1"><GameGapRadar axes={res.axes} /></div>
        {res.missingDims.length > 0 && focusType && <div className="text-[11px] text-amber-300/90 mt-1 text-center">חסר כיסוי ל: {res.missingDims.slice(0, 4).map((id) => PLAN_DIMENSIONS.find((d) => d.id === id)?.label || id).join(" · ")}</div>}
      </div>
      <div className="rounded-2xl p-3.5" style={card}>
        <FxSectionHead icon={HeartPulse} title="מפת עומס בגוף" hex="#10b981" />
        <div className="mt-3"><GameBodyHeat body={res.body} /></div>
      </div>

      {/* ===== warnings ===== */}
      {res.warnings.length > 0 && (
        <div className="rounded-2xl p-3.5 space-y-1.5" style={{ ...card, animation: dangerCount ? "gmDanger 1.6s ease-in-out infinite" : undefined }}>
          <FxSectionHead icon={ShieldAlert} title="אזהרות ועקרונות בטיחות" hex="#ef4444" />
          {res.warnings.map((w, k) => (
            <div key={k} className="flex items-start gap-2 text-[11.5px] leading-snug rounded-lg px-2.5 py-2" style={{ background: w.sev === "danger" ? "#ef444414" : w.sev === "warn" ? "#f59e0b12" : "#38bdf810", color: w.sev === "danger" ? "#fca5a5" : w.sev === "warn" ? "#fcd34d" : "#7dd3fc" }}>
              {w.sev === "danger" ? <Siren size={13} className="shrink-0 mt-0.5" /> : w.sev === "warn" ? <AlertTriangle size={13} className="shrink-0 mt-0.5" /> : <Compass size={13} className="shrink-0 mt-0.5" />}{w.text}
            </div>
          ))}
        </div>
      )}

      {/* ===== recommendations ===== */}
      <div className="rounded-2xl p-3.5" style={card}>
        <FxSectionHead icon={Sparkles} title="מומלץ עכשיו - לפי השפעה על הציון" hex="#a855f7" />
        {recs.length === 0 ? <div className="text-[11px] text-zinc-500 mt-2">אין ימים פנויים להוספה</div> : (
          <div className="space-y-1.5 mt-3">
            {recs.map((r) => (
              <button key={r.w.id} onClick={() => tryPlace(r.day, r.w)} className="w-full rounded-xl p-2.5 flex items-center gap-2.5 text-right active:scale-[0.98] transition" style={{ background: "#ffffff07", boxShadow: "0 0 0 1px #ffffff10 inset" }}>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-black text-zinc-100 truncate">{r.w.title}</div>
                  <div className="text-[10px] text-zinc-500">ליום {WEEK_DAYS_HE[r.day]} · {r.w.catTitle} · עומס {r.w.load}</div>
                </div>
                <span className="text-[13px] font-black rounded-lg px-2 py-1" style={{ ...WCC_MONO, color: r.delta >= 0 ? "#10b981" : "#ef4444", background: r.delta >= 0 ? "#10b98118" : "#ef444418" }}>{r.delta >= 0 ? "+" : "−"}{Math.abs(r.delta)}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ===== readiness checklist ===== */}
      <div className="rounded-2xl p-3.5" style={card}>
        <FxSectionHead icon={ClipboardCheck} title={focusType ? `מוכנות ל${GAME_FOCUS_OPTIONS.find((o) => o.id === focusType)?.short}` : "מוכנות כללית"} hex="#f59e0b" right={<FxRing size={30} stroke={3} pct={(doneChecks / checklist.length) * 100} hex="#f59e0b"><span className="text-[9px] font-black text-amber-300">{doneChecks}/{checklist.length}</span></FxRing>} />
        <div className="space-y-1 mt-3">
          {checklist.map((c, k) => (
            <button key={c} onClick={() => toggleCheck(k)} className="w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-right" style={{ background: checks[k] ? "#f59e0b12" : "#ffffff06" }}>
              <span className="w-4 h-4 rounded flex items-center justify-center shrink-0" style={checks[k] ? { background: "#f59e0b" } : { boxShadow: "0 0 0 1.5px #52525b inset" }}>{checks[k] && <Check size={11} className="text-black" />}</span>
              <span className={`text-[12px] font-bold ${checks[k] ? "text-zinc-500 line-through" : "text-zinc-200"}`}>{c}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl p-3.5" style={card}>
        <FxSectionHead icon={TrendingUp} title="מגמת הציון שלך" hex="#22d3ee" />
        <div className="mt-2"><GameSparkline history={history} /></div>
      </div>

      {/* ===== picker sheet ===== */}
      {pickerDay != null && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center" style={{ background: "#000000b8" }} onClick={() => { setPickerDay(null); setPending(null); }}>
          <div className="w-full max-h-[82vh] flex flex-col rounded-t-3xl overflow-hidden" style={{ maxWidth: "var(--app-max-width)", background: "#08090c", boxShadow: "0 -20px 60px -10px #22d3ee33, 0 0 0 1px #ffffff14 inset", animation: "gmSheet .32s cubic-bezier(.2,.9,.3,1) both" }} onClick={(e) => e.stopPropagation()}>
            <div className="px-4 pt-3 pb-2">
              <div className="w-10 h-1 rounded-full bg-zinc-700 mx-auto mb-3" />
              <div className="flex items-center gap-2"><div className="flex-1"><div className="text-[10px] font-black tracking-[0.2em] text-cyan-300" style={WCC_MONO}>SELECT.WORKOUT</div><div className="text-[15px] font-black text-zinc-50">יום {draft[pickerDay].day}{draft[pickerDay].group ? " · קבוצתי" : ""}</div></div><span className="text-[12px] font-black rounded-lg px-2 py-1" style={{ ...WCC_MONO, color: gradeHex, background: `${gradeHex}18` }}>{res.total}</span><button aria-label="סגור" onClick={() => { setPickerDay(null); setPending(null); }} className="text-zinc-500"><X size={18} /></button></div>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="חפש אימון..." className="w-full mt-2.5 rounded-xl px-3 py-2 text-[13px] text-zinc-100 placeholder-zinc-600 focus:outline-none" style={{ background: "#0d0f13", boxShadow: "0 0 0 1px #22d3ee35 inset" }} />
              <div className="flex gap-1.5 overflow-x-auto mt-2 pb-1" style={{ scrollbarWidth: "none" }}>
                {[["all", "הכל"], ...cats].map(([id, label]) => <button key={id} onClick={() => setCatFilter(id)} className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold" style={catFilter === id ? { background: "#22d3ee22", color: "#22d3ee", boxShadow: "0 0 0 1px #22d3ee" } : { color: "#71717a", boxShadow: "0 0 0 1px #3f3f46" }}>{label}</button>)}
              </div>
              <div className="flex items-center gap-1.5 mt-1.5 text-[10.5px] text-zinc-500">מיון: {[["impact", "השפעה על הציון"], ["level", "עומס"], ["name", "שם"]].map(([id, l]) => <button key={id} onClick={() => setSortMode(id)} className="font-bold" style={{ color: sortMode === id ? "#22d3ee" : "#71717a" }}>{l}</button>)}</div>
            </div>
            {pending && (
              <div className="mx-4 mb-2 rounded-xl p-3" style={{ background: "#ef444418", boxShadow: "0 0 0 1px #ef444466 inset", animation: "gmShake .4s ease-out" }}>
                <div className="flex items-center gap-1.5 text-[12px] font-black text-red-300 mb-1"><ShieldAlert size={14} /> מגן עומס: "{pending.w.title}" יוצר בעיה</div>
                {pending.warns.map((w, k) => <div key={k} className="text-[11px] text-red-200/90">• {w.text}</div>)}
                <div className="flex gap-2 mt-2"><button onClick={() => { const { day, w } = pending; setPending(null); setPickerDay(null); setDay(day, w); }} className="flex-1 rounded-lg py-2 text-[11.5px] font-black text-black bg-red-400">הוסף בכל זאת</button><button onClick={() => setPending(null)} className="rounded-lg px-3 py-2 text-[11.5px] font-bold text-zinc-300" style={{ background: "#ffffff0d" }}>בחר אחר</button></div>
              </div>
            )}
            <div className="overflow-y-auto px-4 pb-6 space-y-1.5">
              {pickerList.length === 0 && <div className="text-center text-[12px] text-zinc-500 py-8">לא נמצאו אימונים</div>}
              {pickerList.map(({ w, delta, used, aligned, danger }) => (
                <button key={w.id} onClick={() => tryPlace(pickerDay, w)} className="w-full rounded-xl p-2.5 flex items-center gap-2.5 text-right active:scale-[0.98] transition" style={{ background: "#ffffff07", boxShadow: `0 0 0 1px ${danger ? "#ef444455" : "#ffffff10"} inset`, opacity: used ? 0.5 : 1 }}>
                  <div className="w-1 self-stretch rounded-full" style={{ background: gameLevelHex(w.load) }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] font-black text-zinc-100 truncate">{w.title}</div>
                    <div className="flex items-center gap-1.5 flex-wrap mt-0.5"><span className="text-[10px] text-zinc-500">{w.catTitle}</span><span className="text-[9px] font-black rounded px-1" style={{ background: `${gameLevelHex(w.load)}22`, color: gameLevelHex(w.load) }}>{w.level || "עומס"} · {w.load}</span>{aligned && <span className="text-[9px] font-black rounded px-1 bg-amber-500/20 text-amber-300">ליעד</span>}{danger && <span className="text-[9px] font-black rounded px-1 bg-red-500/20 text-red-300">עומס חזק</span>}{used && <span className="text-[9px] text-zinc-600">כבר בשבוע</span>}</div>
                  </div>
                  <span className="text-[13px] font-black rounded-lg px-2 py-1 shrink-0" style={{ ...WCC_MONO, color: delta >= 0 ? "#10b981" : "#ef4444", background: delta >= 0 ? "#10b98118" : "#ef444418" }}>{delta > 0 ? "+" : delta < 0 ? "−" : "±"}{Math.abs(delta)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================== PATH GUIDE KIT ("pg*") ============================== */
const PG_CSS = `
@keyframes pgUp { from { transform: translateY(100%); } to { transform: none; } }
@keyframes pgFade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pgCheck { from { stroke-dashoffset: 24; } to { stroke-dashoffset: 0; } }
@keyframes pgShine { 0% { transform: translateX(120%); } 100% { transform: translateX(-320%); } }
@keyframes pgBadge { 0%,100% { transform: scale(1); box-shadow: 0 0 0 0 var(--bc, #f59e0b99); } 50% { transform: scale(1.12); box-shadow: 0 0 0 5px transparent; } }
@keyframes pgGlow { 0%,100% { box-shadow: 0 0 14px -2px var(--gc, #10b981aa); } 50% { box-shadow: 0 0 26px 0 var(--gc, #10b981aa); } }
@keyframes pgIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes pgFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
.pg-in { animation: pgIn .5s ease-out both; }
`;

const PG_TABS = [
  { id: "plan", label: "התוכנית", icon: CalendarDays, hex: "#10b981", hint: "כאן רואים מה מתאמנים היום ובשבוע, מסמנים אימון שהושלם וקובעים את מועד הגיבוש." },
  { id: "build", label: "בנה", icon: Sparkles, hex: "#22d3ee", hint: "בונים תוכנית שבועית בעצמך: בוחרים אימון לכל יום מהמאגר, ורואים ציון בזמן אמת." },
  { id: "fitness", label: "מדדים", icon: Activity, hex: "#f59e0b", hint: "מזינים תוצאות בבדיקות כושר (ריצה, שכיבות סמיכה...) ורואים איפה אתה ביחס ליעד." },
  { id: "chat", label: "יועץ", icon: Bot, hex: "#a855f7", hint: "שואלים את היועץ שאלות על האימונים, ומקבלים משוב על אימון שעשית." },
];

const PG_GLOSSARY = [
  ["תוכנית שבועית", "אימון אחד ביום מתוך מאגר האימונים של האפליקציה. התוכנית לא ממציאה אימונים חדשים."],
  ["ציון התוכנית", "ציון מ-0 עד 100 בלשונית 'בנה': כמה התוכנית מאוזנת (מגוון, מנוחה, עומס)."],
  ["מוכנות", "הערכה לפי כמה אימונים השלמת השבוע וכמה ימים רצופים התאמנת. זו לא בדיקה רפואית."],
  ["רצף", "מספר הימים ברציפות שבהם סימנת אימון כהושלם."],
  ["יום גיבוש", "היום שבו התאריך שקבעת מגיע. הוא מסומן בלוח השבוע כשהשבוע שלו מגיע."],
  ["מדדים", "תוצאות הכושר שלך לאורך זמן, כדי לראות התקדמות אמיתית."],
];

const PG_FAQ = [
  ["איך מסמנים שהשלמתי אימון?", "בלשונית 'התוכנית' לוחצים על האימון של היום וסימון ה-V."],
  ["אפשר להחליף אימון?", "כן. בכרטיס האימון יש אפשרות להחליף לאימון אחר מהמאגר."],
  ["מה אם פספסתי יום?", "האפליקציה תציע לסדר את השבוע מחדש, ותמיד אפשר לבטל."],
  ["למה לקבוע תאריך גיבוש?", "כדי שהאפליקציה תספור ימים ותתאים את הלחץ בתוכנית לפי הזמן שנשאר."],
];

const PG_TIPS = [
  "לחיצה ארוכה על אימון בלוח השבוע מאפשרת לגרור אותו ליום אחר.",
  "אימון קל שבוצע שווה יותר מאימון מושלם שלא קרה.",
  "שינה טובה היא חלק מהתוכנית, לא תוספת.",
  "סמן אימון מיד אחרי שסיימת, כדי שהרצף יישמר.",
  "בלשונית 'מדדים' אפשר לראות אם אתה משתפר בפועל.",
];

function PgSection({ n, title, hex = "#10b981" }) {
  return (
    <div className="flex items-center gap-2 pt-1">
      <span className="w-5 h-5 rounded-full text-[11px] font-black text-black flex items-center justify-center shrink-0" style={{ backgroundColor: hex, boxShadow: `0 0 10px ${hex}88` }}>{n}</span>
      <span className="text-[12px] font-black tracking-wide text-zinc-300">{title}</span>
      <span className="flex-1 h-px" style={{ background: `linear-gradient(270deg, ${hex}55, transparent)` }} />
    </div>
  );
}

const PG_STEPS = [
  { t: "קבע מועד גיבוש", d: "כך האפליקציה יודעת כמה זמן נשאר.", more: "בלשונית 'התוכנית' לוחצים על 'קבע' בצעדי ההתחלה, בוחרים תאריך ושומרים. מכאן ייספרו הימים.", icon: Target, hex: "#f59e0b", go: "plan", goL: "לתוכנית" },
  { t: "בנה או קבל תוכנית", d: "אימון אחד לכל יום, מתוך המאגר.", more: "בלשונית 'בנה' בוחרים אימון לכל יום וצופים בציון (0-100) שמראה כמה התוכנית מאוזנת.", icon: Sparkles, hex: "#22d3ee", go: "build", goL: "לבנייה" },
  { t: "התאמן וסמן", d: "סימון V על כל אימון שהושלם בונה רצף.", more: "סמן מיד אחרי האימון. פספסת יום? האפליקציה תציע לסדר את השבוע מחדש.", icon: CheckCircle2, hex: "#10b981", go: "plan", goL: "ללוח השבוע" },
  { t: "עקוב אחרי מדדים", d: "הזן תוצאות כושר ובדוק התקדמות.", more: "הזן תוצאות ריצה, שכיבות סמיכה ועוד, ותראה איפה אתה ביחס ליעד.", icon: Activity, hex: "#a855f7", go: "fitness", goL: "למדדים" },
];
const PG_TERM_ICONS = [CalendarDays, Gauge, Flame, Flame, Target, Activity];
const PG_TERM_HEX = ["#10b981", "#22d3ee", "#f59e0b", "#f97316", "#ef4444", "#a855f7"];

function PgAccordion({ open, children }) {
  return <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows .35s cubic-bezier(.22,1,.36,1)" }}><div style={{ overflow: "hidden" }}>{children}</div></div>;
}

function PgHelpSheet({ open, onClose, onGo }) {
  const SECS = [["how", "איך זה עובד", BookOpen], ["terms", "מושגים", Lightbulb], ["legend", "מקרא", Eye], ["faq", "שאלות", HelpCircle]];
  const [tab, setTab] = useState("how");
  const [q, setQ] = useState("");
  const [openStep, setOpenStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [read, setRead] = useState(() => { try { return JSON.parse(localStorage.getItem("sayert_pg_read") || "[]"); } catch (e) { return []; } });
  const [dragY, setDragY] = useState(0);
  const startRef = useRef(null);
  useEffect(() => { if (open) setQ(""); }, [open, tab]);
  if (!open) return null;
  const buzz = () => { try { navigator.vibrate?.(8); } catch (e) {} };
  const markRead = (id) => { buzz(); setRead((r) => { const n = r.includes(id) ? r.filter((x) => x !== id) : [...r, id]; try { localStorage.setItem("sayert_pg_read", JSON.stringify(n)); } catch (e) {} return n; }); };
  const idx = SECS.findIndex((x) => x[0] === tab);
  const goTab = (d) => { const n = SECS[(idx + d + SECS.length) % SECS.length]; setTab(n[0]); buzz(); };
  const ql = q.trim();
  const terms = PG_GLOSSARY.map((x, i) => [...x, i]).filter(([t, d]) => !ql || t.includes(ql) || d.includes(ql));
  const faqs = PG_FAQ.filter(([a, b]) => !ql || a.includes(ql) || b.includes(ql));
  const legend = [["#10b981", "הושלם", "כל האימונים של היום סומנו"], ["#22d3ee", "היום / בתהליך", "יש אימון שעוד לא סימנת"], ["#f59e0b", "יום גיבוש", "היום שקבעת לגיבוש"], ["#ef4444", "הוחמץ", "יום שעבר בלי סימון"], ["#52525b", "מנוחה", "אין אימון מתוכנן"]];
  const readPct = Math.round((read.length / 4) * 100);
  const ids = { how: "how", terms: "terms", legend: "legend", faq: "faq" };
  const done = read.includes(ids[tab]);
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center" dir="rtl" style={{ animation: "pgFade .25s ease-out" }}>
      <style>{PG_CSS}</style>
      <div className="absolute inset-0 backdrop-blur-md" style={{ background: "radial-gradient(circle at 50% 100%, #10b98133, rgba(0,0,0,.82) 65%)" }} onClick={onClose} />
      <div className="relative w-full max-w-[448px] max-h-[88vh] overflow-hidden rounded-t-[28px] flex flex-col" style={{ background: "linear-gradient(180deg,#0b1512,#050505 55%)", boxShadow: "0 -14px 60px -10px #10b98166, 0 0 0 1px #10b98138", animation: dragY ? "none" : "pgUp .45s cubic-bezier(.22,1.2,.36,1)", transform: `translateY(${dragY}px)`, transition: dragY ? "none" : "transform .3s" }}
        onTouchStart={(e) => { startRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchMove={(e) => { const s0 = startRef.current; if (!s0) return; const dy = e.touches[0].clientY - s0.y; const body = e.currentTarget.querySelector("[data-body]"); if (dy > 0 && body && body.scrollTop <= 0 && Math.abs(dy) > Math.abs(e.touches[0].clientX - s0.x)) setDragY(dy); }}
        onTouchEnd={(e) => { const s0 = startRef.current; startRef.current = null; if (dragY > 110) { setDragY(0); onClose(); return; } const dx = e.changedTouches[0].clientX - (s0?.x ?? 0); setDragY(0); if (Math.abs(dx) > 70 && Math.abs(e.changedTouches[0].clientY - (s0?.y ?? 0)) < 50) goTab(dx > 0 ? -1 : 1); }}>
        {/* hero */}
        <div className="relative px-5 pt-3 pb-4 overflow-hidden shrink-0">
          <HubAtmos hex="#10b981" hex2="#22d3ee" />
          <div className="relative w-10 h-1 rounded-full bg-zinc-600 mx-auto mb-3" />
          <div className="relative flex items-center gap-3.5">
            <div className="relative w-14 h-14 shrink-0">
              <div className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg,#10b981,transparent 35%,transparent 65%,#22d3ee)", opacity: 0.7, animation: "hbSpin 6s linear infinite", WebkitMask: "radial-gradient(circle, transparent 62%, #000 63%)", mask: "radial-gradient(circle, transparent 62%, #000 63%)" }} />
              <div className="absolute inset-[5px] rounded-full bg-black flex items-center justify-center" style={{ animation: "pgFloat 4s ease-in-out infinite" }}><HelpCircle size={22} className="text-emerald-400" /></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[20px] font-black text-white leading-none"><ScrambleText text="מדריך לדף המסלול" /></div>
              <div className="text-[12px] text-zinc-400 mt-1.5 h-4"><Typewriter phrases={["הכל במקום אחד, בקצרה", "לחץ על כרטיס כדי להרחיב", "החלק ימינה ושמאלה בין פרקים"]} /></div>
            </div>
            <button aria-label="סגור" onClick={() => { buzz(); onClose(); }} className="w-9 h-9 rounded-full bg-zinc-900/90 flex items-center justify-center text-zinc-300 active:scale-90 transition"><X size={16} /></button>
          </div>
          <div className="relative mt-3.5 flex items-center gap-2.5">
            <div className="flex-1 h-2 rounded-full bg-zinc-900 overflow-hidden relative">
              <div className="h-full rounded-full relative overflow-hidden" style={{ width: `${readPct}%`, background: "linear-gradient(270deg,#10b981,#22d3ee)", boxShadow: "0 0 10px #10b981", transition: "width .6s ease-out" }}>
                <div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)", animation: "pgShine 2.2s linear infinite" }} />
              </div>
            </div>
            <span className="text-[11px] font-black text-emerald-300 tabular-nums">{read.length}/4 נקראו</span>
          </div>
        </div>
        {/* sections */}
        <div className="px-5 shrink-0">
          <div className="relative grid grid-cols-4 gap-1 bg-zinc-950/90 rounded-2xl p-1 border border-zinc-800/80">
            <div className="absolute top-1 bottom-1 rounded-xl pointer-events-none" style={{ width: "calc(25% - 4px)", right: `calc(${idx} * 25% + 2px)`, background: "#10b98124", boxShadow: "0 0 0 1.5px #10b98166 inset, 0 0 16px #10b98144", transition: "right .4s cubic-bezier(.34,1.4,.64,1)" }} />
            {SECS.map(([id, l, Ic]) => (
              <button key={id} onClick={() => { buzz(); setTab(id); }} className="relative flex flex-col items-center gap-0.5 py-2 text-[10.5px] font-black" style={{ color: tab === id ? "#34d399" : "#71717a" }}>
                <Ic size={15} />{l}
                {read.includes(id) && <span className="absolute top-1 left-2 w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 6px #10b981" }} />}
              </button>
            ))}
          </div>
          {(tab === "terms" || tab === "faq") && (
            <div className="relative mt-3">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="חיפוש במדריך..." className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pr-9 pl-3 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none" />
              <Compass size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
            </div>
          )}
        </div>
        {/* body */}
        <div data-body className="flex-1 overflow-y-auto px-5 pt-4 pb-6">
          <div key={tab} className="space-y-2.5" style={{ animation: "pgIn .4s ease-out both" }}>
            {tab === "how" && (
              <div className="relative space-y-2.5">
                <div className="absolute right-[21px] top-6 bottom-6 w-px" style={{ background: "linear-gradient(180deg,#f59e0b,#22d3ee,#10b981,#a855f7)", opacity: 0.4 }} />
                {PG_STEPS.map((s, i) => {
                  const on = openStep === i;
                  return (
                    <div key={i} className="relative pg-in" style={{ animationDelay: `${i * 70}ms` }}>
                      <button onClick={() => { buzz(); setOpenStep(on ? -1 : i); }} className="relative w-full flex items-center gap-3 rounded-2xl p-3 text-right active:scale-[0.98] transition" style={{ background: on ? `linear-gradient(135deg,${s.hex}22,#07090a 70%)` : "#0a0a0a", boxShadow: `0 0 0 1px ${on ? s.hex + "66" : "#27272a"}${on ? `, 0 0 22px -6px ${s.hex}` : ""}` }}>
                        <span className="w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0 text-black font-black text-[13px]" style={{ backgroundColor: s.hex, boxShadow: `0 0 12px ${s.hex}99` }}>{i + 1}</span>
                        <s.icon size={18} style={{ color: s.hex }} className="shrink-0" />
                        <div className="flex-1 min-w-0"><div className="text-[14px] font-black text-zinc-100">{s.t}</div><div className="text-[11.5px] text-zinc-500">{s.d}</div></div>
                        <ChevronDown size={16} className="text-zinc-500 shrink-0" style={{ transform: on ? "rotate(180deg)" : "none", transition: "transform .3s" }} />
                      </button>
                      <PgAccordion open={on}>
                        <div className="mx-2 mt-1 rounded-xl p-3 text-[12px] text-zinc-300 leading-relaxed" style={{ background: `${s.hex}10`, border: `1px solid ${s.hex}30` }}>
                          {s.more}
                          <button onClick={() => { buzz(); onGo?.(s.go); onClose(); }} className="mt-2.5 w-full rounded-lg py-2 text-[12.5px] font-black text-black active:scale-95 transition" style={{ backgroundColor: s.hex, boxShadow: `0 0 16px ${s.hex}77` }}>{s.goL} ←</button>
                        </div>
                      </PgAccordion>
                    </div>
                  );
                })}
              </div>
            )}
            {tab === "terms" && (terms.length ? terms.map(([t, d, i], k) => { const Ic = PG_TERM_ICONS[i]; const h = PG_TERM_HEX[i]; return (
              <div key={t} className="flex items-start gap-3 rounded-2xl p-3 pg-in" style={{ animationDelay: `${k * 60}ms`, background: `linear-gradient(135deg,${h}14,#07090a 70%)`, boxShadow: `0 0 0 1px ${h}33` }}>
                <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-black/60" style={{ boxShadow: `0 0 0 1px ${h}55, 0 0 12px ${h}44` }}><Ic size={17} style={{ color: h }} /></span>
                <div><div className="text-[13.5px] font-black" style={{ color: h }}>{t}</div><div className="text-[12px] text-zinc-400 mt-0.5 leading-relaxed">{d}</div></div>
              </div>); }) : <div className="text-center text-sm text-zinc-600 py-8">לא נמצא מושג כזה</div>)}
            {tab === "legend" && (
              <>
                <div className="rounded-2xl p-3.5 bg-zinc-950 border border-zinc-800/80">
                  <div className="text-[11px] font-black text-zinc-500 mb-2">כך נראה שבוע לדוגמה</div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {["#10b981", "#10b981", "#ef4444", "#22d3ee", "#22d3ee", "#52525b", "#f59e0b"].map((c, i) => (
                      <div key={i} className="text-center"><div className="h-7 rounded-lg flex items-center justify-center" style={{ background: `${c}2a`, boxShadow: `0 0 0 1.5px ${c}88${i === 3 ? `, 0 0 12px ${c}` : ""}` }}>{c === "#10b981" && <Check size={13} style={{ color: c }} />}{c === "#f59e0b" && <Target size={13} style={{ color: c }} />}</div><div className="text-[10px] font-bold text-zinc-500 mt-1">{["א", "ב", "ג", "ד", "ה", "ו", "ש"][i]}</div></div>
                    ))}
                  </div>
                </div>
                {legend.map(([h, l, d], k) => <div key={l} className="flex items-center gap-3 rounded-2xl p-3 bg-zinc-950 border border-zinc-800/80 pg-in" style={{ animationDelay: `${k * 55}ms` }}><span className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: h, boxShadow: `0 0 12px ${h}` }} /><div><div className="text-[13px] font-black text-zinc-100">{l}</div><div className="text-[11.5px] text-zinc-500">{d}</div></div></div>)}
              </>
            )}
            {tab === "faq" && (faqs.length ? faqs.map(([a, b], i) => { const on = openFaq === a; return (
              <div key={a} className="rounded-2xl bg-zinc-950 border pg-in overflow-hidden" style={{ animationDelay: `${i * 60}ms`, borderColor: on ? "#10b98166" : "#27272a" }}>
                <button onClick={() => { buzz(); setOpenFaq(on ? null : a); }} className="w-full flex items-center gap-2.5 p-3 text-right"><HelpCircle size={16} className="text-emerald-400 shrink-0" /><span className="flex-1 text-[13px] font-black text-zinc-100">{a}</span><ChevronDown size={15} className="text-zinc-500" style={{ transform: on ? "rotate(180deg)" : "none", transition: "transform .3s" }} /></button>
                <PgAccordion open={on}><div className="px-3 pb-3 text-[12px] text-zinc-400 leading-relaxed">{b}</div></PgAccordion>
              </div>); }) : <div className="text-center text-sm text-zinc-600 py-8">לא נמצאה שאלה כזו</div>)}
          </div>
        </div>
        {/* footer */}
        <div className="px-5 pb-5 pt-3 shrink-0 border-t border-zinc-900 flex items-center gap-2">
          <button onClick={() => markRead(ids[tab])} className="flex-1 rounded-xl py-2.5 text-[13px] font-black flex items-center justify-center gap-2 active:scale-95 transition" style={done ? { background: "#10b98122", color: "#34d399", boxShadow: "0 0 0 1px #10b98166" } : { background: "linear-gradient(90deg,#10b981,#34d399)", color: "#000", boxShadow: "0 0 18px #10b98166" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path key={String(done)} d="M5 12l5 5L20 7" strokeDasharray="24" style={{ animation: done ? "pgCheck .5s ease-out both" : "none", opacity: done ? 1 : 0.5 }} /></svg>
            {done ? "נקרא" : "סימון כנקרא"}
          </button>
          <button aria-label="הקודם" onClick={() => goTab(-1)} className="w-11 h-11 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-300 active:scale-90 transition"><ChevronRight size={18} /></button>
          <button aria-label="הבא" onClick={() => goTab(1)} className="w-11 h-11 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-300 active:scale-90 transition"><ChevronLeft size={18} /></button>
        </div>
      </div>
    </div>
  );
}

function PgTabBar({ pathView, onTab, badges, onHelp, miniStatus }) {
  const idx = Math.max(0, PG_TABS.findIndex((t) => t.id === pathView));
  const cur = PG_TABS[idx];
  return (
    <div className="sticky top-2 z-30 rounded-2xl p-1 border border-zinc-800/80" style={{ background: "rgba(8,10,10,.78)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: `0 8px 30px -12px ${cur.hex}66` }}>
      <style>{PG_CSS}</style>
      <div className="relative grid grid-cols-4 gap-1">
        <div className="absolute top-0 bottom-0 rounded-xl pointer-events-none" style={{ width: "calc(25% - 3px)", right: `calc(${idx} * (25% + 1px))`, background: `${cur.hex}22`, boxShadow: `0 0 0 1.5px ${cur.hex}55 inset, 0 0 16px ${cur.hex}33`, transition: "right .35s cubic-bezier(.34,1.3,.64,1), background .3s" }} />
        {PG_TABS.map((t) => {
          const on = t.id === pathView; const b = badges?.[t.id];
          return (
            <button key={t.id} onClick={() => { try { navigator.vibrate?.(8); } catch (e) {} onTab(t.id); }} className="relative flex flex-col items-center justify-center gap-1 rounded-xl py-2.5 text-[11px] font-bold" style={{ color: on ? t.hex : "#71717a" }}>
              <t.icon size={16} style={on ? { animation: "tabPulse 0.4s ease-out" } : undefined} /> {t.label}
              {b ? <span className="absolute top-1 left-2 min-w-[15px] h-[15px] px-1 rounded-full text-[9px] font-black text-black flex items-center justify-center" style={{ backgroundColor: t.hex, "--bc": `${t.hex}aa`, animation: "pgBadge 2s ease-in-out infinite" }}>{b}</span> : null}
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2 px-2 pt-1.5 pb-1">
        <span className="flex-1 text-[11px] leading-snug text-zinc-400"><b style={{ color: cur.hex }}>{cur.label}: </b>{cur.hint}</span>
        <button aria-label="עזרה" onClick={onHelp} className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition" style={{ background: `${cur.hex}1f`, boxShadow: `0 0 0 1px ${cur.hex}55`, color: cur.hex }}><HelpCircle size={16} /></button>
      </div>
      {miniStatus && <div className="px-2 pb-1.5 text-[10px] font-bold text-zinc-500 flex items-center gap-2 flex-wrap">{miniStatus}</div>}
    </div>
  );
}

function PgPlanGuide({ plan, completedKeys, daysToGibush, gibushKey, streak, onTab, onEditGibush, onOpenHelp, gibushHex = "#10b981" }) {
  const weekly = plan?.weeklyPlan || [];
  const todayIdx = new Date().getDay();
  const names = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
  const perDay = weekly.map((d, i) => ({ total: (d.sessions || []).length, done: (d.sessions || []).filter((_, si) => completedKeys[`${i}_${si}`]).length }));
  const total = perDay.reduce((a, d) => a + d.total, 0);
  const done = perDay.reduce((a, d) => a + d.done, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const today = weekly[todayIdx];
  const todaySessions = (today?.sessions || []);
  const todayLeft = todaySessions.filter((_, si) => !completedKeys[`${todayIdx}_${si}`]);
  const daysLeftWeek = 6 - todayIdx;
  const level = !total ? null : pct >= 70 || (streak || 0) >= 5 ? ["גבוהה", "#10b981"] : pct >= 35 || (streak || 0) >= 2 ? ["בינונית", "#f59e0b"] : ["בתחילת הדרך", "#ef4444"];
  const steps = [
    { ok: !!gibushKey, t: "קבע מועד גיבוש", d: "כדי שנוכל לספור ימים", act: onEditGibush, cta: "קבע" },
    { ok: !!plan, t: "בנה תוכנית שבועית", d: "אימון אחד לכל יום", act: () => onTab("build"), cta: "בנה" },
    { ok: done > 0, t: "סמן אימון ראשון", d: "כך נבנה רצף", act: null, cta: null },
  ];
  const allOk = steps.every((s) => s.ok);
  const fired = useRef(false);
  useEffect(() => { if (pct === 100 && total > 0 && !fired.current) { fired.current = true; try { fxConfetti(["#10b981", "#fbbf24", "#22d3ee"], { count: 30 }); } catch (e) {} } }, [pct, total]);
  const [tipI, setTipI] = useState(0);
  useEffect(() => { const id = setInterval(() => setTipI((x) => (x + 1) % PG_TIPS.length), 6000); return () => clearInterval(id); }, []);

  let whatNow;
  if (!plan) whatNow = { t: "מתחילים כאן", d: "עוד אין תוכנית. בנה אחת ב-2 דקות.", cta: "בנה תוכנית", act: () => onTab("build"), hex: "#22d3ee" };
  else if (todaySessions.length === 0) whatNow = { t: "היום יום מנוחה", d: "גוף שנח הוא גוף שמתחזק. מחר ממשיכים.", cta: null, hex: "#52525b" };
  else if (todayLeft.length === 0) whatNow = { t: "סיימת להיום", d: "כל הכבוד. אפשר לנוח ולהתכונן למחר.", cta: null, hex: "#10b981" };
  else whatNow = { t: `היום: ${todayLeft[0].title}`, d: `${todayLeft.length} אימון להיום. אחרי שתסיים, סמן V בכרטיס.`, cta: null, hex: "#22d3ee" };

  return (
    <div className="space-y-3">
      <style>{PG_CSS}</style>
      <PgSection n="1" title="מה עושים עכשיו" hex={whatNow.hex} />
      <div className="relative rounded-2xl p-4 overflow-hidden pg-in" style={{ background: `linear-gradient(135deg, ${whatNow.hex}26, #07090a 70%)`, boxShadow: `0 0 0 1.5px ${whatNow.hex}55 inset`, "--gc": `${whatNow.hex}99`, animation: "pgGlow 3s ease-in-out infinite" }}>
        <div className="absolute inset-y-0 w-1/5 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent)", animation: "pgShine 5s ease-in-out infinite" }} />
        <div className="relative flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-black tracking-widest" style={{ color: whatNow.hex }}>{names[todayIdx] ? `יום ${names[todayIdx]}` : ""}{daysToGibush != null && daysToGibush >= 0 ? ` · ${daysToGibush} ימים לגיבוש` : ""}</div>
            <div className="text-[17px] font-black text-white leading-tight mt-0.5">{whatNow.t}</div>
            <div className="text-[12px] text-zinc-400 mt-1">{whatNow.d}</div>
          </div>
          {whatNow.cta && <button onClick={whatNow.act} className="shrink-0 rounded-xl px-4 py-2.5 text-[13px] font-black text-black active:scale-95 transition" style={{ backgroundColor: whatNow.hex, boxShadow: `0 0 18px ${whatNow.hex}88` }}>{whatNow.cta}</button>}
        </div>
      </div>

      {!allOk && (
        <div className="rounded-2xl p-3.5 bg-zinc-950 border border-zinc-800/80 pg-in" style={{ animationDelay: "80ms" }}>
          <div className="text-[12px] font-black text-zinc-300 mb-2.5">3 צעדים להתחיל ({steps.filter((s) => s.ok).length}/3)</div>
          <div className="relative space-y-2.5">
            <div className="absolute right-[13px] top-3 bottom-3 w-px bg-zinc-800" />
            {steps.map((s, i) => (
              <div key={i} className="relative flex items-center gap-3">
                <span className="relative w-[27px] h-[27px] rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: s.ok ? "#10b981" : "#18181b", boxShadow: s.ok ? "0 0 12px #10b98199" : "0 0 0 1.5px #3f3f46 inset" }}>
                  {s.ok ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" strokeDasharray="24" style={{ animation: "pgCheck .5s ease-out both" }} /></svg> : <span className="text-[12px] font-black text-zinc-500">{i + 1}</span>}
                </span>
                <div className="flex-1 min-w-0"><div className={`text-[13px] font-bold ${s.ok ? "text-zinc-500 line-through" : "text-zinc-100"}`}>{s.t}</div><div className="text-[11px] text-zinc-600">{s.d}</div></div>
                {!s.ok && s.cta && <button onClick={s.act} className="shrink-0 rounded-lg px-3 py-1.5 text-[12px] font-black text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 active:scale-95 transition">{s.cta}</button>}
              </div>
            ))}
          </div>
        </div>
      )}

      {plan && (
        <>
          <PgSection n="2" title="ההתקדמות שלך השבוע" hex="#10b981" />
          <div className="rounded-2xl p-3.5 bg-zinc-950 border border-zinc-800/80 pg-in" style={{ animationDelay: "120ms" }}>
            <div className="flex items-center gap-3">
              <HubRing pct={pct} hex="#10b981" size={52} />
              <div className="flex-1 min-w-0">
                <div className="text-[14px] font-black text-zinc-100">{done} מתוך {total} אימונים הושלמו</div>
                <div className="text-[11px] text-zinc-500 mt-0.5">{daysLeftWeek > 0 ? `נשארו ${daysLeftWeek} ימים לסוף השבוע` : "היום אחרון בשבוע"}{(streak || 0) > 0 ? ` · רצף ${streak} ימים` : ""}</div>
              </div>
              {(streak || 0) > 0 && <div className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-black text-orange-300 bg-orange-500/15 flex items-center gap-1"><Flame size={12} style={{ animation: "flameFlicker 1.2s ease-in-out infinite" }} />{streak}</div>}
            </div>
            <div className="grid grid-cols-7 gap-1 mt-3">
              {perDay.map((d, i) => {
                const full = d.total > 0 && d.done === d.total; const isToday = i === todayIdx;
                const c = d.total === 0 ? "#3f3f46" : full ? "#10b981" : i < todayIdx ? "#ef4444" : "#22d3ee";
                return (
                  <div key={i} className="text-center">
                    <div className="h-1.5 rounded-full relative overflow-hidden" style={{ backgroundColor: `${c}${full ? "" : "55"}`, boxShadow: isToday ? `0 0 8px ${c}` : "none" }}>
                      {full && <div className="absolute inset-y-0 w-1/2" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent)", animation: `pgShine ${2.5 + i * 0.2}s linear infinite` }} />}
                    </div>
                    <div className="text-[10px] font-bold mt-1" style={{ color: isToday ? "#fff" : "#52525b" }}>{["א", "ב", "ג", "ד", "ה", "ו", "ש"][i]}</div>
                  </div>
                );
              })}
            </div>
            {level && (
              <div className="mt-3 flex items-center gap-2.5 rounded-xl p-2.5" style={{ background: `${level[1]}12`, boxShadow: `0 0 0 1px ${level[1]}33` }}>
                <Gauge size={16} style={{ color: level[1] }} />
                <div className="flex-1 text-[11.5px] text-zinc-300"><b style={{ color: level[1] }}>מוכנות {level[0]}.</b> לפי האימונים שהשלמת והרצף שלך. <button onClick={onOpenHelp} className="underline text-zinc-500">מה זה?</button></div>
              </div>
            )}
          </div>
        </>
      )}

      <PgSection n={plan ? "3" : "2"} title="קיצורי דרך" hex="#a855f7" />
      <div className="grid grid-cols-3 gap-2 pg-in" style={{ animationDelay: "160ms" }}>
        {[["build", "ערוך תוכנית", Sparkles, "#22d3ee"], ["fitness", "הזן מדד כושר", Activity, "#f59e0b"], ["chat", "שאל את היועץ", Bot, "#a855f7"]].map(([id, l, Ic, h]) => (
          <button key={id} onClick={() => onTab(id)} className="rounded-2xl py-3 px-1.5 flex flex-col items-center gap-1.5 active:scale-95 transition" style={{ background: `linear-gradient(160deg, ${h}22, #07090a 75%)`, boxShadow: `0 0 0 1px ${h}44` }}>
            <Ic size={18} style={{ color: h }} /><span className="text-[11px] font-black text-zinc-200 text-center leading-tight">{l}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-xl px-3 py-2 bg-black/40 border border-zinc-800/70 text-[11.5px] text-zinc-400 min-h-[38px]">
        <Lightbulb size={13} className="text-amber-400 shrink-0" />
        <span key={tipI} className="pg-in">{PG_TIPS[tipI]}</span>
      </div>

      <PgSection n={plan ? "4" : "3"} title="לוח השבוע והאימונים" hex={gibushHex} />
    </div>
  );
}


function PathTab({ profile, userId, showToast, trainingContent, addPersonalLog, officialEvents, personalLogs, removePersonalLog, isPremium, onSetGibushDate }) {
  const [plan, setPlan] = useState(null);
  const [loadingPlan, setLoadingPlan] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [showScrollToLatest, setShowScrollToLatest] = useState(false);
  const [clearChatConfirm, setClearChatConfirm] = useState(false);
  const [sendingChat, setSendingChat] = useState(false);
  const [addingSession, setAddingSession] = useState(null); // { dayIdx, sessionIdx }
  const [addTimes, setAddTimes] = useState({ start: "", end: "" });
  const [addedKeys, setAddedKeys] = useState({});
  const [reflectLoading, setReflectLoading] = useState(false);
  const [reflectingOn, setReflectingOn] = useState(null);
  const [athleteProfile, setAthleteProfile] = useState(null);
  const [showInterview, setShowInterview] = useState(false);
  const [pathChatSubView, setPathChatSubView] = useState("feedback"); // 'feedback' | 'advice'
  const [interviewStep, setInterviewStep] = useState(0);
  const [ivName, setIvName] = useState(profile?.fullName || "");
  const [ivAge, setIvAge] = useState(profile?.age || "");
  const [ivDuration, setIvDuration] = useState("");
  const [ivFitness, setIvFitness] = useState("");
  const [ivValues, setIvValues] = useState("");
  const [ivMental, setIvMental] = useState("");
  const [ivStrengths, setIvStrengths] = useState([""]);
  const [savingInterview, setSavingInterview] = useState(false);
  const [keep1, setKeep1] = useState(""); const [keep2, setKeep2] = useState("");
  const [improve1, setImprove1] = useState(""); const [improve2, setImprove2] = useState("");
  const [aiTips, setAiTips] = useState(null);
  const [reflections, setReflections] = useState([]);
  const [openReflectionId, setOpenReflectionId] = useState(null);
  useEffect(() => {
    if (!userId) return;
    loadReflectionsRemote(userId).then(setReflections);
  }, [userId]);
  const todayKeyPath = toKey(new Date());
  const reflectedIds = useMemo(() => new Set(reflections.map((r) => r.trainingRefId)), [reflections]);
  const candidateTrainings = useMemo(() => {
    const official = (officialEvents || []).filter((e) => e.date <= todayKeyPath).map((e) => ({ id: `off_${e.id}`, rawId: e.id, title: e.title, date: e.date, group: true }));
    const personal = (personalLogs || []).filter((e) => e.date <= todayKeyPath).map((e) => ({ id: `pers_${e.id}`, title: e.title, date: e.date, group: false }));
    return [...official, ...personal].filter((t) => !reflectedIds.has(t.id)).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 20);
  }, [officialEvents, personalLogs, todayKeyPath, reflectedIds]);
  const [pastTrainings, setPastTrainings] = useState([]);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const officialCandidates = candidateTrainings.filter((t) => t.group);
      if (officialCandidates.length === 0) { if (!cancelled) setPastTrainings(candidateTrainings); return; }
      const stillLive = useSupabase()
        ? new Set((await sbRequest("GET", "official_events", { query: `?select=id&id=in.(${officialCandidates.map((t) => t.rawId).join(",")})` })).map((r) => String(r.id)))
        : new Set(officialCandidates.map((t) => t.rawId));
      if (cancelled) return;
      setPastTrainings(candidateTrainings.filter((t) => !t.group || stillLive.has(String(t.rawId))));
    })();
    return () => { cancelled = true; };
  }, [candidateTrainings]);
  function openReflection(training) {
    setReflectingOn(training);
    setKeep1(""); setKeep2(""); setImprove1(""); setImprove2(""); setAiTips(null);
  }
  async function submitInterview() {
    if (!ivName.trim() || !ivAge || !ivDuration.trim() || !ivFitness || !ivValues || !ivMental) {
      showToast?.("נא למלא את כל השדות", "error");
      return;
    }
    setSavingInterview(true);
    try {
      const newProfile = {
        name: ivName.trim(), age: Number(ivAge), duration: ivDuration.trim(),
        fitnessLevel: ivFitness, valuesLevel: ivValues, mentalLevel: ivMental,
        strengths: ivStrengths.map((s) => s.trim()).filter(Boolean),
        completedAt: new Date().toISOString(),
      };
      const updated = { ...plan, athleteProfile: newProfile };
      const saved = await saveTrainingPlan(userId, updated);
      setPlan(saved);
      setAthleteProfile(newProfile);
      setShowInterview(false);
      showToast?.("הפרופיל נשמר! עכשיו נדע להתאים לך משוב מדויק", "success");
    } catch (e) {
      showToast?.("שגיאה בשמירה", "error");
    } finally {
      setSavingInterview(false);
    }
  }
  function addStrengthField() {
    if (ivStrengths.length >= 6) return;
    setIvStrengths((prev) => [...prev, ""]);
  }
  function updateStrength(i, val) {
    setIvStrengths((prev) => prev.map((s, idx) => (idx === i ? val : s)));
  }


  async function submitReflection() {
    if (!keep1.trim() && !keep2.trim() && !improve1.trim() && !improve2.trim()) {
      showToast?.("נא למלא לפחות שדה אחד", "error");
      return;
    }
    setReflectLoading(true);
    try {
      const unitVals = getUnitValues(profile?.targetUnit);
      const profileBlock = athleteProfile
        ? `פרופיל אישי של המתאמן: ${athleteProfile.name}, גיל ${athleteProfile.age}, מתאמן/ת כבר ${athleteProfile.duration}. דירוג כושר עצמי: ${athleteProfile.fitnessLevel}. דירוג ערכים עצמי: ${athleteProfile.valuesLevel}. דירוג יתרונות שכליים עצמי: ${athleteProfile.mentalLevel}.${athleteProfile.strengths.length ? ` יתרונות אישיים שציין: ${athleteProfile.strengths.join(", ")}.` : ""}`
        : "המתאמן עדיין לא מילא פרופיל אישי מלא.";
      const unitBlock = unitVals
        ? `היעד של המתאמן: ${profile?.targetUnitName}. הערכים המרכזיים שהיחידה הזו מחפשת בפועל: ${unitVals.traits.join("; ")}. ${unitVals.focus}`
        : `היעד של המתאמן: ${profile?.targetUnitName || "לא צוין"}.`;
      const sys = `אתה מאמן כושר קרבי עילי לבני נוער 16-19 שמתכוננים לגיוס ליחידות עילית, מבוסס על מדעי ביצועי ספורט, פסיכולוגיה של ביצועים ומחקר מוכח בתחום - לא ניחושים כלליים.
${profileBlock}
${unitBlock}

חניך כתב לך משוב על אימון - מה ששמר טוב ו/או מה שהוא רוצה לשפר. תפקידך להחזיר תשובה עם הסעיפים הבאים, בדיוק בסדר הזה, עם כותרת קצרה לכל סעיף:

**נקודות לשימור** - אם כתב מה ששמר טוב, ציין בפירוש את החוזקות שלו, וקשר אותן ל**ערך ספציפי** שהיחידה שלו מחפשת (מהרשימה למעלה) - למשל אם שמר על עבודת צוות וזו יחידה שמחפשת רעות, תגיד את זה במפורש. אם לא כתב מה ששמר - דלג על הסעיף.

**נקודות לשיפור** - אם כתב מה שהוא רוצה לשפר, תן 3-4 נקודות קצרות וקונקרטיות, מבוססות על עקרונות אמיתיים של תורת האימון (עומס-התאוששות, אדפטציה הדרגתית, ספציפיות האימון), לא המצאות. אם לא כתב - דלג על הסעיף.

**טיפ ליעד שלך** - טיפ אחד ספציפי שמקדם אותו ישירות לכיוון ${profile?.targetUnitName || "היעד שלו"}, מבוסס על ערך ספציפי מהרשימה למעלה שהוא עדיין לא הזכיר או לא מיצה.

**מוטיבציה** - משפט מוטיבציה חזק, אישי וספציפי (לא כללי וקלישאתי) שמזכיר את היעד שלו בשם ונותן לו דחיפה אמיתית להמשיך, בהתבסס על מה שהוא כתב ועל היתרונות האישיים שציין בפרופיל.

בסוף, בשורה נפרדת: תן ציון מספרי 1-10 למשוב עצמו (כמה איכותי, מפורט ומודע-עצמית הוא היה) - לא ציון לאימון עצמו - בפורמט המדויק: "ציון: X/10".
ואז **שאל שאלת המשך אחת טובה** שתעזור למקסם את הסיכוי שלו להתקבל ליחידה הספציפית שלו - שאלה שמכוונת אותו לחשוב על ההיבט הבא שהוא צריך לעבוד עליו, בהתאם לערכי היחידה.
הכל בעברית, חם אך ישיר, בלי הקדמות מיותרות.`;
      const keepParts = [keep1, keep2].filter((s) => s.trim());
      const improveParts = [improve1, improve2].filter((s) => s.trim());
      const userText = [
        keepParts.length ? `שמרתי טוב: ${keepParts.join(" | ")}` : "",
        improveParts.length ? `רוצה לשפר: ${improveParts.join(" | ")}` : "",
      ].filter(Boolean).join("\n");
      const reply = await aiChat(sys, userText);
      setAiTips(reply);
      const saved = await addReflectionRemote(userId, {
        trainingRefId: reflectingOn.id, title: reflectingOn.title, date: reflectingOn.date, group: reflectingOn.group,
        keep1, keep2, improve1, improve2, aiTips: reply,
      });
      setReflections((prev) => [saved, ...prev]);
      if (!reflectingOn.group && reflectingOn.id.startsWith("pers_")) {
        removePersonalLog?.(reflectingOn.id.replace("pers_", ""));
      }
    } catch (e) {
      showToast?.(`שגיאת AI: ${e.message || "לא ידוע"}`, "error");
    } finally {
      setReflectLoading(false);
    }
  }
  const [completedKeys, setCompletedKeys] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_path_completed") || "{}"); } catch (e) { return {}; }
  });
  const [expandedDays, setExpandedDays] = useState(() => new Set([new Date().getDay()]));
  const [dimensionFilter, setDimensionFilter] = useState("all"); // 'all' | 'weak'
  const [dimensionsExpanded, setDimensionsExpanded] = useState(true);
  const [copiedPlan, setCopiedPlan] = useState(false);
  const [consistencyWeeks, setConsistencyWeeks] = useState(() => {
    try { return Number(localStorage.getItem("sayert_path_streak_weeks") || 0); } catch (e) { return 0; }
  });
  const [requestingNextWeek, setRequestingNextWeek] = useState(false);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [qDaysPerWeek, setQDaysPerWeek] = useState(4);
  const [qTrainsInGroup, setQTrainsInGroup] = useState(null); // null | true | false
  const [qGroupDays, setQGroupDays] = useState([]); // array of weekday indices (0-6)
  const [qTimeOfDay, setQTimeOfDay] = useState("");
  const [qPriorityDims, setQPriorityDims] = useState([]);
  const [qDivisionNotes, setQDivisionNotes] = useState("");
  const [qSeaAccess, setQSeaAccess] = useState(null);
  const [qGymAccess, setQGymAccess] = useState(null);
  const [qRunLocation, setQRunLocation] = useState("");
  const [qGibush, setQGibush] = useState(() => {
    // If the trainee's target unit already implies a specific gibush, pre-fill it -
    // otherwise leave empty so the questionnaire asks explicitly.
    const impliedMap = { sayeret: "יום סיירות", shayetet: "גיבוש שייטת", chovlim: "גיבוש חובלים", tayas: "גיבוש טיס", shaldag: "יחטיות צנחנים", tzanhanim: "גיבוש צנחנים" };
    return impliedMap[profile?.targetUnit] || "";
  });
  const [qExpandedSection, setQExpandedSection] = useState("gibush");
  const qSectionRefs = useRef({});
  const pathRootRef = useRef(null);
  const [pgHelp, setPgHelp] = useState(false);
  const [pathView, setPathView] = useState("plan"); // 'plan' | 'progress' | 'chat'
  const [sessionSearch, setSessionSearch] = useState("");
  const [allDaysExpanded, setAllDaysExpanded] = useState(false);
  const [justCompletedKey, setJustCompletedKey] = useState(null);
  const [undoToast, setUndoToast] = useState(null);
  const [dimensionSort, setDimensionSort] = useState("default"); // 'default' | 'weakest'
  const [copiedShare, setCopiedShare] = useState(false);
  const [renamingSession, setRenamingSession] = useState(null); // { dayIdx, sessionIdx, value }
  const [swappingSession, setSwappingSession] = useState(null); // { dayIdx, sessionIdx, session }
  const [swapReason, setSwapReason] = useState("");
  const [swapTarget, setSwapTarget] = useState(null); // id of a real bank workout
  const [swapCat, setSwapCat] = useState(null);
  const [gibushDraft, setGibushDraft] = useState("");
  const [editingGibush, setEditingGibush] = useState(false);
  const [savingGibush, setSavingGibush] = useState(false);
  const [swapVerdict, setSwapVerdict] = useState(null);
  const [loadingSwapVerdict, setLoadingSwapVerdict] = useState(false);
  const [sessionTips, setSessionTips] = useState({});
  const [loadingTipKey, setLoadingTipKey] = useState(null);
  async function getSessionTip(key, session) {
    setLoadingTipKey(key);
    try {
      const unitLine = profile?.targetUnitName ? ` היעד שלו הוא ${profile.targetUnitName}.` : "";
      const sys = `אתה מאמן כושר קרבי. תן טיפ ביצוע קצר אחד (משפט אחד, מעשי וקונקרטי) לאימון הספציפי הזה - איך לבצע אותו נכון או למקסם ממנו תועלת.${unitLine} בלי הקדמות.`;
      const reply = await aiChat(sys, `טיפ לאימון: ${session.title}`);
      setSessionTips((prev) => ({ ...prev, [key]: reply }));
    } catch (e) {
      setSessionTips((prev) => ({ ...prev, [key]: "התמקד בטכניקה נכונה לפני שמעלים קצב." }));
    } finally {
      setLoadingTipKey(null);
    }
  }
  const [viewingSessionContent, setViewingSessionContent] = useState(null);
  const [weekBalanceCheck, setWeekBalanceCheck] = useState(null);
  const [loadingWeekBalance, setLoadingWeekBalance] = useState(false);
  async function checkWeekBalance() {
    setLoadingWeekBalance(true);
    setWeekBalanceCheck(null);
    try {
      const weekSummary = plan.weeklyPlan.map((d) => `${d.day}: ${d.sessions?.length ? d.sessions.map((s) => s.title).join(", ") : "מנוחה"}`).join(" | ");
      const sys = "אתה מאמן כושר קרבי מומחה בעקרונות עומס-התאוששות. קיבלת לוח אימונים שבועי. בדוק אם יש איזון נכון (לא יותר מדי מאותו סוג אימון ברצף, מספיק ימי מנוחה, גיוון בין יכולות). תן משוב קצר של 2-3 משפטים - מה טוב ומה כדאי לשים לב אליו.";
      const reply = await aiChat(sys, `לוח השבוע: ${weekSummary}`);
      setWeekBalanceCheck(reply);
    } catch (e) {
      setWeekBalanceCheck("לא הצלחתי לבדוק את השבוע כרגע.");
    } finally {
      setLoadingWeekBalance(false);
    }
  }
  function openSwapModal(dayIdx, sessionIdx, session) {
    setSwappingSession({ dayIdx, sessionIdx, session });
    setSwapReason("");
    setSwapTarget(null);
    setSwapCat(null);
    setSwapVerdict(null);
  }
  async function getSwapVerdict() {
    if (!swapTarget) return;
    setLoadingSwapVerdict(true);
    setSwapVerdict(null);
    try {
      const weekSummary = plan.weeklyPlan.map((d) => `${d.day}: ${d.sessions?.length ? d.sessions.map((s) => s.title).join(", ") : "מנוחה"}`).join(" | ");
      const sys = `אתה מאמן כושר קרבי מומחה בתכנון עומסי אימון ובעקרון ההתאוששות-הדרגתיות. המתאמן רוצה להחליף אימון בלוח הזמנים השבועי שלו. תן חוות דעת. החזר אך ורק JSON בפורמט: {"score": מספר 1-10 (10=החלפה מצוינת, 1=החלפה בעייתית מאוד), "note": "משפט או שניים שמסבירים האם כדאי, בהתחשב בשאר השבוע ובסיבה שנתן"}`;
      const userMsg = `לוח השבוע המלא: ${weekSummary}. רוצה להחליף את "${swappingSession.session.title}" ב-"${bankWorkouts.find((w) => w.id === swapTarget)?.title || ""}". הסיבה שנתן: ${swapReason.trim() || "לא צוינה סיבה"}.`;
      const reply = await aiChat(sys, userMsg);
      const match = reply.match(/\{[\s\S]*\}/);
      const parsed = match ? JSON.parse(match[0]) : { score: 5, note: reply };
      setSwapVerdict(parsed);
    } catch (e) {
      setSwapVerdict({ score: 5, note: "לא הצלחתי לקבל חוות דעת מה-AI כרגע." });
    } finally {
      setLoadingSwapVerdict(false);
    }
  }
  function confirmSwap() {
    const { dayIdx, sessionIdx } = swappingSession;
    const target = bankWorkouts.find((w) => w.id === swapTarget);
    if (!target) return;
    const dimIds = Object.keys(plan.dimensionProgress || {});
    const updated = {
      ...plan,
      weeklyPlan: plan.weeklyPlan.map((day, i) => i !== dayIdx ? day : {
        ...day,
        sessions: day.sessions.map((s, si) => si !== sessionIdx ? s : bankSession(target, pickDimension(target, s.dimension, dimIds))),
      }),
    };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
    setSwappingSession(null);
    showToast?.("האימון הוחלף", "success");
  }
  const [duplicatingWeek, setDuplicatingWeek] = useState(false);
  const [personalBests, setPersonalBests] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_path_bests") || "{}"); } catch (e) { return {}; }
  });
  const [lastActivityDate, setLastActivityDate] = useState(() => {
    try { return localStorage.getItem("sayert_path_last_activity") || null; } catch (e) { return null; }
  });
  const [weekHistory, setWeekHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_path_week_history") || "[]"); } catch (e) { return []; }
  });
  // Which week completedKeys currently represents, as the date-key of that week's Sunday.
  // Without this, a checkmark from three weeks ago would silently still show as "done" for
  // this week's same weekday - nothing ever told the UI a new week had started.
  function currentWeekAnchor() {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay());
    return toKey(d);
  }
  const [weekAnchorKey, setWeekAnchorKey] = useState(() => {
    try { return localStorage.getItem("sayert_path_week_anchor") || currentWeekAnchor(); } catch (e) { return currentWeekAnchor(); }
  });
  const [missedSessions, setMissedSessions] = useState([]); // sessions from past days this week that were never checked off
  const [showReorgPrompt, setShowReorgPrompt] = useState(false);
  const [reorgJustApplied, setReorgJustApplied] = useState(false);
  const [withinWeekMissedDismissed, setWithinWeekMissedDismissed] = useState(false);
  // A lightweight completion LOG keyed by real calendar date (distinct from completedKeys,
  // which only ever reflects the current week) - purely for the adherence heatmap/streak math
  // below, so it keeps real history even as completedKeys itself resets every week.
  const [completionLog, setCompletionLog] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_path_completion_log") || "{}"); } catch (e) { return {}; }
  });
  function logCompletionToday() {
    const key = toKey(new Date());
    setCompletionLog((prev) => {
      const next = { ...prev, [key]: (prev[key] || 0) + 1 };
      try { localStorage.setItem("sayert_path_completion_log", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }
  const [committedToday, setCommittedToday] = useState(() => {
    try { return localStorage.getItem("sayert_path_committed_date") === toKey(new Date()); } catch (e) { return false; }
  });
  const [weeklyIntention, setWeeklyIntention] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("sayert_path_intention") || "null");
      return raw && raw.weekAnchor === currentWeekAnchor() ? raw.text : "";
    } catch (e) { return ""; }
  });
  const [editingIntention, setEditingIntention] = useState(false);
  const [intentionDraft, setIntentionDraft] = useState("");
  const [pathFontScale, setPathFontScale] = useState(() => {
    try { return Number(localStorage.getItem("sayert_path_font_scale") || 1); } catch (e) { return 1; }
  });
  const [snoozedToast, setSnoozedToast] = useState(null);
  const [lastReorgSnapshot, setLastReorgSnapshot] = useState(null); // for undo
  const [postWorkoutMsg, setPostWorkoutMsg] = useState(null);
  const [moveUndo, setMoveUndo] = useState(null); // last drag-move, so it can be reverted
  const chatEndRef = useRef(null);
  const dayRefs = useRef({});

  // Runs once per PathTab mount: if the stored anchor is not this week's Sunday, a real
  // calendar week has passed since the trainee was last here. Before wiping the old
  // checkmarks, collect which sessions from the stale week were left undone (for the
  // "you fell behind" banner and for week history), then roll completedKeys over.
  useEffect(() => {
    const nowAnchor = currentWeekAnchor();
    if (weekAnchorKey === nowAnchor || !plan?.weeklyPlan) return;
    const weeksElapsed = Math.max(1, Math.round((new Date(nowAnchor) - new Date(weekAnchorKey)) / (7 * 86400000)));
    if (weeksElapsed === 1) {
      const missed = [];
      plan.weeklyPlan.forEach((day, dayIdx) => {
        (day.sessions || []).forEach((s, si) => {
          const key = `${dayIdx}_${si}`;
          if (!completedKeys[key]) missed.push({ day: day.day, title: s.title });
        });
      });
      if (missed.length > 0) setMissedSessions(missed);
    } else {
      // More than a week of total silence - the per-day breakdown is stale and not useful; just flag the gap.
      setMissedSessions([{ day: null, title: null, longGap: weeksElapsed }]);
    }
    setCompletedKeys({});
    try { localStorage.setItem("sayert_path_completed", "{}"); } catch (e) {}
    setWeekAnchorKey(nowAnchor);
    try { localStorage.setItem("sayert_path_week_anchor", nowAnchor); } catch (e) {}
  }, [plan, weekAnchorKey]);

  function toggleQPriority(id) {
    setQPriorityDims((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 5 ? prev : [...prev, id]));
  }
  // Training-theory sanity cap: never let a beginner pick more than the level
  // allows, regardless of what they'd click - this is enforced, not suggested.
  const maxDaysForLevel = profile?.level === "לפני גיוס" || profile?.level === "לפני גיבוש" ? 5 : profile?.level === "מתחילים" ? 4 : 5;

  function toggleCompleted(key) {
    setCompletedKeys((prev) => {
      const wasCompleted = prev[key];
      const next = { ...prev, [key]: !prev[key] };
      try { localStorage.setItem("sayert_path_completed", JSON.stringify(next)); } catch (e) {}
      if (!wasCompleted) {
        setJustCompletedKey(key);
        setTimeout(() => setJustCompletedKey(null), 900);
        // If this was the last session in its day, celebrate the whole day - not just the one tick.
        const [dIdx] = key.split("_").map(Number);
        const daySessions = (plan?.weeklyPlan?.[dIdx]?.sessions || []);
        const dayKeys = daySessions.map((_, si) => `${dIdx}_${si}`);
        if (dayKeys.length > 0 && dayKeys.every((k) => k === key || next[k])) {
          fxConfetti(["#10b981", "#34d399", "#fbbf24", "#ffffff"], { count: 46 });
        }
        setUndoToast(key);
        setTimeout(() => setUndoToast((cur) => (cur === key ? null : cur)), 4000);
        try { localStorage.setItem("sayert_path_last_activity", toKey(new Date())); } catch (e) {}
        setLastActivityDate(toKey(new Date()));
        logCompletionToday();
        const encouragements = ["כל הכבוד, עוד צעד קדימה", "זה בדיוק מה שבונה אותך", "עקביות היא מה שמנצח", "יפה, תמשיך ככה", "זה נספר - גם היום"];
        setPostWorkoutMsg(encouragements[Math.floor(Math.random() * encouragements.length)]);
        setTimeout(() => setPostWorkoutMsg(null), 3200);
      }
      return next;
    });
  }
  // Days earlier in THIS week (before today) that have a session which was never checked
  // off - this is the "you fell behind a day" case, distinct from the cross-week rollover above.
  const withinWeekMissed = useMemo(() => {
    if (!plan?.weeklyPlan) return [];
    const todayIdx = new Date().getDay();
    const out = [];
    plan.weeklyPlan.forEach((day, dayIdx) => {
      if (dayIdx >= todayIdx) return;
      (day.sessions || []).forEach((s, si) => {
        if (!completedKeys[`${dayIdx}_${si}`]) out.push({ dayIdx, sessionIdx: si, day: day.day, title: s.title });
      });
    });
    return out;
  }, [plan, completedKeys]);
  useEffect(() => { if (withinWeekMissed.length === 0) setWithinWeekMissedDismissed(false); }, [withinWeekMissed.length]);
  // Desktop convenience: arrow keys move which day is expanded. Ignored while typing in any
  // field (inputs, textareas, contenteditable) so it never hijacks normal text editing.
  useEffect(() => {
    function onKeyDown(e) {
      if (pathView !== "plan" || !plan?.weeklyPlan) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable) return;
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const open = [...expandedDays];
      const current = open.length === 1 ? open[0] : new Date().getDay();
      // RTL layout: the day row reads right-to-left, so the right arrow moves to the previous day.
      const next = e.key === "ArrowRight" ? Math.max(0, current - 1) : Math.min(plan.weeklyPlan.length - 1, current + 1);
      if (next === current) return;
      e.preventDefault();
      setExpandedDays(new Set([next]));
      dayRefs.current[next]?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathView, plan, expandedDays]);
  const touchStartRef = useRef(null);
  function moveToAdjacentDay(direction) {
    // direction: -1 = swipe toward "previous" day, +1 = toward "next" day (RTL-aware, same mapping as arrow keys)
    if (!plan?.weeklyPlan) return;
    const open = [...expandedDays];
    const current = open.length === 1 ? open[0] : new Date().getDay();
    const next = direction === -1 ? Math.max(0, current - 1) : Math.min(plan.weeklyPlan.length - 1, current + 1);
    if (next === current) return;
    setExpandedDays(new Set([next]));
    dayRefs.current[next]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function onPlanTouchStart(e) { touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }
  function onPlanTouchEnd(e) {
    if (!touchStartRef.current) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return; // require a mostly-horizontal, deliberate swipe
    moveToAdjacentDay(dx > 0 ? 1 : -1); // RTL: finger moving right (dx>0) reveals the next day visually
  }
  // Moves each missed session (oldest first) into the next available rest day from today
  // onward. A day that already has a session is never overwritten - missed work only ever
  // fills in actual gaps, never doubles anyone up.
  function reorganizeMissedDays() {
    if (!plan?.weeklyPlan || withinWeekMissed.length === 0) return;
    const todayIdx = new Date().getDay();
    const openSlots = plan.weeklyPlan
      .map((day, dayIdx) => ({ dayIdx, isOpen: dayIdx >= todayIdx && (day.sessions || []).length === 0 }))
      .filter((x) => x.isOpen)
      .map((x) => x.dayIdx);
    if (openSlots.length === 0) {
      showToast?.("אין ימים פנויים השבוע להעביר אליהם - נסה למחוק יום מנוחה ידנית", "error");
      return;
    }
    const toMove = withinWeekMissed.slice(0, openSlots.length);
    const weeklyPlan = plan.weeklyPlan.map((day, dayIdx) => {
      const incomingSlot = openSlots.indexOf(dayIdx);
      if (incomingSlot !== -1 && incomingSlot < toMove.length) {
        return { ...day, sessions: [{ ...plan.weeklyPlan[toMove[incomingSlot].dayIdx].sessions[toMove[incomingSlot].sessionIdx] }] };
      }
      const stillMissedHere = toMove.some((m) => m.dayIdx === dayIdx);
      if (stillMissedHere) return { ...day, sessions: [] };
      return day;
    });
    setLastReorgSnapshot(plan.weeklyPlan);
    const updated = { ...plan, weeklyPlan };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
    setShowReorgPrompt(false);
    setReorgJustApplied(true);
    setTimeout(() => setReorgJustApplied(false), 2600);
    fxConfetti(["#10b981", "#34d399", "#ffffff"], { count: 30 });
    showToast?.(toMove.length < withinWeekMissed.length ? `${toMove.length} אימונים סודרו מחדש - לא נשאר מקום לכולם` : "האימונים סודרו מחדש השבוע", "success");
  }
  // Real streak/heatmap computed from the date-keyed log, independent of this week's
  // completedKeys - so it stays accurate across week boundaries instead of resetting.
  const last30 = useMemo(() => {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = toKey(d);
      days.push({ key, has: Boolean(completionLog[key]) });
    }
    return days;
  }, [completionLog]);
  const logStreak = useMemo(() => {
    let s = 0; const d = new Date();
    if (!completionLog[toKey(d)]) d.setDate(d.getDate() - 1);
    while (completionLog[toKey(d)]) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }, [completionLog]);
  const bestLogStreak = useMemo(() => {
    let best = 0, run = 0;
    last30.forEach((d) => { if (d.has) { run++; best = Math.max(best, run); } else run = 0; });
    return best;
  }, [last30]);
  function commitToday() {
    setCommittedToday(true);
    try { localStorage.setItem("sayert_path_committed_date", toKey(new Date())); } catch (e) {}
    showToast?.("רשמנו - בהצלחה באימון", "success");
  }
  function saveWeeklyIntention() {
    setWeeklyIntention(intentionDraft.trim());
    try { localStorage.setItem("sayert_path_intention", JSON.stringify({ weekAnchor: currentWeekAnchor(), text: intentionDraft.trim() })); } catch (e) {}
    setEditingIntention(false);
  }
  function snoozeToTomorrow(dayIdx, sessionIdx) {
    if (!plan?.weeklyPlan) return;
    const targetIdx = dayIdx + 1;
    if (targetIdx > 6 || (plan.weeklyPlan[targetIdx]?.sessions || []).length > 0) {
      showToast?.("אין מקום פנוי מחר להעביר אליו", "error");
      return;
    }
    const session = plan.weeklyPlan[dayIdx].sessions[sessionIdx];
    const weeklyPlan = plan.weeklyPlan.map((day, i) => {
      if (i === dayIdx) return { ...day, sessions: day.sessions.filter((_, si) => si !== sessionIdx) };
      if (i === targetIdx) return { ...day, sessions: [session] };
      return day;
    });
    const updated = { ...plan, weeklyPlan };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
    setSnoozedToast(session.title);
    setTimeout(() => setSnoozedToast(null), 3000);
  }
  function printWeek() {
    document.body.classList.add("print-mode");
    const cleanup = () => { document.body.classList.remove("print-mode"); window.removeEventListener("afterprint", cleanup); };
    window.addEventListener("afterprint", cleanup);
    setTimeout(() => window.print(), 50);
  }
  function exportWeekToICS() {
    if (!plan?.weeklyPlan) return;
    const sunday = new Date(); sunday.setDate(sunday.getDate() - sunday.getDay());
    const pad = (n) => String(n).padStart(2, "0");
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SayertTracking//he"];
    plan.weeklyPlan.forEach((day, i) => {
      (day.sessions || []).forEach((s) => {
        const d = new Date(sunday); d.setDate(d.getDate() + i); d.setHours(18, 0, 0, 0);
        const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
        const end = new Date(d.getTime() + 60 * 60000);
        const endStamp = `${end.getFullYear()}${pad(end.getMonth() + 1)}${pad(end.getDate())}T${pad(end.getHours())}${pad(end.getMinutes())}00`;
        lines.push("BEGIN:VEVENT", `UID:${i}-${s.title.replace(/\s/g, "")}-${sunday.getTime()}@sayert`, `DTSTART:${stamp}`, `DTEND:${endStamp}`, `SUMMARY:${s.title}`, "END:VEVENT");
      });
    });
    lines.push("END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "המסלול-שלי.ics";
    a.click();
    URL.revokeObjectURL(url);
  }
  function copyTodayWorkout() {
    const todayIdx = new Date().getDay();
    const sessions = plan?.weeklyPlan?.[todayIdx]?.sessions || [];
    if (sessions.length === 0) { showToast?.("אין אימון היום להעתיק", "info"); return; }
    navigator.clipboard?.writeText(sessions.map((s) => s.title).join("\n"));
    showToast?.("הועתק", "success");
  }
  function markAllDoneToday() {
    const todayIdx = new Date().getDay();
    const sessions = plan?.weeklyPlan?.[todayIdx]?.sessions || [];
    if (sessions.length === 0) return;
    setCompletedKeys((prev) => {
      const next = { ...prev };
      sessions.forEach((_, si) => { next[`${todayIdx}_${si}`] = true; });
      try { localStorage.setItem("sayert_path_completed", JSON.stringify(next)); } catch (e) {}
      return next;
    });
    logCompletionToday();
    fxConfetti(["#10b981", "#34d399", "#ffffff"], { count: 30 });
  }
  function undoReorganize() {
    if (!lastReorgSnapshot) return;
    const updated = { ...plan, weeklyPlan: lastReorgSnapshot };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
    setLastReorgSnapshot(null);
    setReorgJustApplied(false);
    showToast?.("בוטל", "success");
  }
  // The command center shows one selected day at a time; it reuses expandedDays (a one-item set)
  // as that selection so the arrow keys and swipe gestures keep driving the same thing.
  const selectedDayIdx = expandedDays.size === 1 ? [...expandedDays][0] : new Date().getDay();
  function selectDay(i) { setExpandedDays(new Set([i])); }
  // Drag a workout from one day onto another: onto a free day it moves, onto a booked day the two swap.
  function moveSessionBetweenDays(from, to) {
    if (!plan?.weeklyPlan || from === to) return;
    const wp = plan.weeklyPlan;
    const a = wp[from]?.sessions || [];
    const b = wp[to]?.sessions || [];
    if (a.length === 0) return;
    setMoveUndo({ weeklyPlan: wp, completedKeys });
    const weeklyPlan = wp.map((d, i) => (i === from ? { ...d, sessions: b } : i === to ? { ...d, sessions: a } : d));
    const nextCompleted = { ...completedKeys };
    const moveFlags = (fromIdx, toIdx, count) => Array.from({ length: count }).map((_, si) => ({ si, v: completedKeys[`${fromIdx}_${si}`] }));
    a.forEach((_, si) => { delete nextCompleted[`${from}_${si}`]; });
    b.forEach((_, si) => { delete nextCompleted[`${to}_${si}`]; });
    moveFlags(from, to, a.length).forEach(({ si, v }) => { if (v) nextCompleted[`${to}_${si}`] = true; });
    moveFlags(to, from, b.length).forEach(({ si, v }) => { if (v) nextCompleted[`${from}_${si}`] = true; });
    setCompletedKeys(nextCompleted);
    try { localStorage.setItem("sayert_path_completed", JSON.stringify(nextCompleted)); } catch (e) {}
    const updated = { ...plan, weeklyPlan };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
    selectDay(to);
    showToast?.(b.length ? "האימונים הוחלפו" : "האימון הועבר", "success");
    setTimeout(() => setMoveUndo((cur) => (cur && cur.weeklyPlan === wp ? null : cur)), 8000);
  }
  function undoMove() {
    if (!moveUndo) return;
    const updated = { ...plan, weeklyPlan: moveUndo.weeklyPlan };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
    setCompletedKeys(moveUndo.completedKeys);
    try { localStorage.setItem("sayert_path_completed", JSON.stringify(moveUndo.completedKeys)); } catch (e) {}
    setMoveUndo(null);
  }
  function undoComplete(key) {
    setCompletedKeys((prev) => {
      const next = { ...prev, [key]: false };
      try { localStorage.setItem("sayert_path_completed", JSON.stringify(next)); } catch (e) {}
      return next;
    });
    setUndoToast(null);
  }
  function toggleDayExpanded(dayIdx) {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(dayIdx)) next.delete(dayIdx); else next.add(dayIdx);
      return next;
    });
  }
  function toggleAllDays() {
    if (!plan) return;
    if (allDaysExpanded) { setExpandedDays(new Set()); setAllDaysExpanded(false); }
    else { setExpandedDays(new Set(plan.weeklyPlan.map((_, i) => i))); setAllDaysExpanded(true); }
  }
  function removeSession(dayIdx, sessionIdx) {
    const updated = { ...plan, weeklyPlan: plan.weeklyPlan.map((day, i) => i !== dayIdx ? day : { ...day, sessions: day.sessions.filter((_, si) => si !== sessionIdx) }) };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
  }
  function startRenameSession(dayIdx, sessionIdx, currentTitle) {
    setRenamingSession({ dayIdx, sessionIdx, value: currentTitle });
  }
  function confirmRenameSession() {
    if (!renamingSession) return;
    const { dayIdx, sessionIdx, value } = renamingSession;
    const updated = { ...plan, weeklyPlan: plan.weeklyPlan.map((day, i) => i !== dayIdx ? day : { ...day, sessions: day.sessions.map((s, si) => si !== sessionIdx ? s : { ...s, title: value }) }) };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
    setRenamingSession(null);
  }
  async function duplicateLastWeek() {
    setDuplicatingWeek(true);
    try {
      const newStreak = consistencyWeeks + 1;
      setConsistencyWeeks(newStreak);
      try { localStorage.setItem("sayert_path_streak_weeks", String(newStreak)); } catch (e) {}
      const historyEntry = { week: newStreak, completedCount: weekStats.completedCount, total: weekStats.total, date: toKey(new Date()) };
      const nextHistory = [...weekHistory, historyEntry].slice(-8);
      setWeekHistory(nextHistory);
      try { localStorage.setItem("sayert_path_week_history", JSON.stringify(nextHistory)); } catch (e) {}
      setAddedKeys({});
      setCompletedKeys({});
      showToast?.("השבוע שוכפל!", "success");
    } finally {
      setDuplicatingWeek(false);
    }
  }
  function sharePlan() {
    if (!plan) return;
    const lines = [plan.title, ...plan.weeklyPlan.map((d) => `${d.day}: ${d.sessions?.length ? d.sessions.map((s) => s.title).join(", ") : "מנוחה"}`)];
    const text = lines.join("\n");
    if (navigator.share) { navigator.share({ title: plan.title, text }); return; }
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1800);
    });
  }

  useEffect(() => {
    (async () => {
      setLoadingPlan(true);
      let p = await loadTrainingPlan(userId);
      // Self-heal legacy plans built before the 7-dimension system existed - they
      // still have all 15 stored. Trim to the 7 with real progress first, then fill
      // from priorities/defaults, and persist the fix so it only happens once.
      if (p?.dimensionProgress && Object.keys(p.dimensionProgress).length > 7) {
        const entries = Object.entries(p.dimensionProgress);
        const withProgress = entries.filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).map(([id]) => id);
        const rest = entries.filter(([, v]) => v === 0).map(([id]) => id);
        const trimmedIds = [...withProgress, ...rest].slice(0, 7);
        const trimmedProgress = {};
        trimmedIds.forEach((id) => { trimmedProgress[id] = p.dimensionProgress[id]; });
        p = { ...p, dimensionProgress: trimmedProgress };
        saveTrainingPlan(userId, p);
      }
      setPlan(p);
      setAthleteProfile(p?.athleteProfile || null);
      setLoadingPlan(false);
    })();
  }, [userId]);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [plan?.chatHistory?.length]);

  // THE BANK IS THE ONLY SOURCE OF WORKOUTS. Every session in a plan is exactly one real bank
  // entry - its id, its exact bank title, its bank category. Nothing is ever invented by the AI.
  const bankWorkouts = (trainingContent || [])
    .filter((t) => t.title && t.title !== "עקרונות ומטרות")
    .map((t) => {
      const cat = TRAINING_BANK.find((b) => b.id === t.subcategory);
      if (!cat) return null;
      const meta = wccWorkoutMeta({ contentId: t.id, title: t.title }, trainingContent);
      return { id: t.id, title: t.title, catId: cat.id, catTitle: cat.title, difficulty: t.difficulty || "", level: meta.level, load: meta.load, exercises: meta.exercises, split: meta.split };
    })
    .filter(Boolean);
  const bankListText = bankWorkouts.map((w, i) => `${i + 1}. [${w.catTitle}] ${w.title} (${w.level || "רמה לא צוינה"}, עומס ${w.load}/9)`).join("\n");
  function bankSession(w, dimension) {
    return { contentId: w.id, title: w.title, category: w.catTitle, categoryId: w.catId, dimension };
  }
  function pickDimension(w, raw, allowedIds) {
    const okList = allowedIds && allowedIds.length ? allowedIds : PLAN_DIMENSIONS.map((d) => d.id);
    if (raw && okList.includes(raw)) return raw;
    const byCat = BANK_CAT_TO_DIM[w.catId];
    if (byCat && okList.includes(byCat)) return byCat;
    return okList[0] || "endurance";
  }
  // Turns whatever the AI returned into a week made only of real bank workouts, at most one per
  // day. A session that doesn't map to a real bank entry is dropped - it never reaches the screen.
  function normalizeWeeklyPlanToBank(weeklyPlan, allowedDimIds) {
    return weeklyPlan.map((day) => {
      const raw = Array.isArray(day.sessions) ? day.sessions[0] : null;
      if (!raw) return { ...day, sessions: [] };
      let w = null;
      if (raw.workoutNo != null && bankWorkouts[Number(raw.workoutNo) - 1]) w = bankWorkouts[Number(raw.workoutNo) - 1];
      if (!w && raw.contentId) w = bankWorkouts.find((x) => x.id === raw.contentId) || null;
      if (!w && raw.title) w = bankWorkouts.find((x) => x.title === raw.title) || null;
      if (!w) return { ...day, sessions: [] };
      return { ...day, sessions: [bankSession(w, pickDimension(w, raw.dimension, allowedDimIds))] };
    });
  }
  // Plans saved before this rule existed may hold invented names or several workouts on a day.
  // Convert them once: keep only real bank workouts, one per day, under the bank's exact names.
  useEffect(() => {
    if (!plan || !Array.isArray(plan.weeklyPlan) || bankWorkouts.length === 0) return;
    const isClean = plan.weeklyPlan.every((d) => (d.sessions || []).length <= 1 && (d.sessions || []).every((s) => {
      const w = bankWorkouts.find((x) => x.id === s.contentId);
      return w && w.title === s.title && w.catTitle === s.category;
    }));
    if (isClean) return;
    const used = new Set(plan.weeklyPlan.flatMap((d) => (d.sessions || []).map((s) => s.contentId || bankWorkouts.find((x) => x.title === s.title)?.id).filter(Boolean)));
    const dimIds = Object.keys(plan.dimensionProgress || {});
    const fixedWeekly = plan.weeklyPlan.map((d) => {
      const raw = (d.sessions || [])[0];
      if (!raw) return { ...d, sessions: [] };
      let w = raw.contentId ? bankWorkouts.find((x) => x.id === raw.contentId) : null;
      if (!w && raw.title) w = bankWorkouts.find((x) => x.title === raw.title) || null;
      if (!w && raw.category) w = bankWorkouts.find((x) => (x.catTitle === raw.category || x.catId === raw.category) && !used.has(x.id)) || null;
      if (!w) return { ...d, sessions: [] };
      used.add(w.id);
      return { ...d, sessions: [bankSession(w, pickDimension(w, raw.dimension, dimIds))] };
    });
    const fixed = { ...plan, weeklyPlan: fixedWeekly };
    setPlan(fixed);
    saveTrainingPlan(userId, fixed).catch(() => {});
  }, [plan, trainingContent]);

  // ---- Dates on the weekly schedule: the gibush date ----
  // weeklyPlan[i] is weekday i (0 = Sunday) of the CURRENT week.
  const weekDateKeys = Array.from({ length: 7 }).map((_, i) => { const d = new Date(); d.setDate(d.getDate() - d.getDay() + i); return toKey(d); });
  const gibushKey = profile?.gibushDate || null;
  const gibushDayIdx = gibushKey ? weekDateKeys.indexOf(gibushKey) : -1;
  const daysToGibush = gibushKey ? Math.round((new Date(`${gibushKey}T00:00:00`) - new Date(new Date().toDateString())) / 86400000) : null;
  const gibushHexPath = (GIBUSH_TYPE_COLORS[profile?.gibushType] || {}).hex || "#f59e0b";
  async function saveGibushDate() {
    if (!gibushDraft) { showToast?.("בחר/י תאריך", "error"); return; }
    setSavingGibush(true);
    try {
      await onSetGibushDate?.(gibushDraft, profile?.gibushType || qGibush || "");
      setEditingGibush(false);
      showToast?.("מועד הגיבוש נקבע", "success");
    } finally {
      setSavingGibush(false);
    }
  }

  // ---- Game mode wiring: the same engine scores the AI plan, the hand-built plan and the live week ----
  const gameDaysToGibush = gibushKey && daysToGibush != null && daysToGibush >= 0 ? daysToGibush : null;
  const gameFocusType = (() => { try { const v = localStorage.getItem("sayert_path_focus"); if (v && GIBUSH_TRAINING_FOCUS[v]) return v; } catch (e) {} return GIBUSH_TRAINING_FOCUS[profile?.gibushType] ? profile.gibushType : null; })();
  const builderDimIds = (() => {
    if (plan?.dimensionProgress && Object.keys(plan.dimensionProgress).length) return Object.keys(plan.dimensionProgress);
    const ids = [...(GIBUSH_TRAINING_FOCUS[gameFocusType]?.dims || [])];
    ["endurance", "upper", "lower", "core", "muscular_endurance", "mental", "recovery", "sprint"].forEach((id) => { if (!ids.includes(id)) ids.push(id); });
    return ids.slice(0, 7);
  })();
  function makeBuilderSession(w) { return bankSession(w, pickDimension(w, null, builderDimIds)); }
  const planScore = plan?.weeklyPlan?.length === 7 ? scorePlan(plan.weeklyPlan, { bank: bankWorkouts, level: profile?.level, focusType: gameFocusType, daysToGibush: gameDaysToGibush }) : null;
  async function applyBuilderPlan(weeklyPlan, meta) {
    try {
      const dimensionProgress = plan?.dimensionProgress && Object.keys(plan.dimensionProgress).length ? plan.dimensionProgress : Object.fromEntries(builderDimIds.map((id) => [id, 0]));
      const base = plan || {
        title: `המסלול של ${profile?.fullName?.split(" ")[0] || ""} ליחידת ${profile?.targetUnitName || ""}`,
        unitId: profile?.targetUnit || "", unitName: profile?.targetUnitName || "", level: profile?.level || "",
        chatHistory: [{ role: "assistant", text: meta?.msg || "בנית את התוכנית בעצמך במצב משחק - כל הכבוד! אפשר תמיד לחזור ולשפר אותה." }],
      };
      const updated = { ...base, weeklyPlan, dimensionProgress };
      const saved = await saveTrainingPlan(userId, updated);
      // a checkmark only survives if the very same workout is still on that day
      const keep = {};
      (plan?.weeklyPlan || []).forEach((d, i) => { if (completedKeys[`${i}_0`] && d.sessions?.[0] && d.sessions[0].contentId === weeklyPlan[i]?.sessions?.[0]?.contentId) keep[`${i}_0`] = true; });
      setCompletedKeys(keep);
      try { localStorage.setItem("sayert_path_completed", JSON.stringify(keep)); } catch (e) {}
      setPlan(saved);
      setPathView("plan");
      showToast?.(`התוכנית עודכנה - ציון ${meta?.score ?? ""}`, "success");
    } catch (e) {
      showToast?.("שגיאה בשמירת התוכנית", "error");
    }
  }

  function buildPlanSystemPrompt() {
    const lvlRules = gameRules(profile?.level);
    const groupCountQ = qTrainsInGroup === true ? qGroupDays.length : 0;
    // group days are real training days too, so they eat into the weekly cap
    const cappedDays = Math.max(1, Math.min(qDaysPerWeek || maxDaysForLevel, maxDaysForLevel, lvlRules.maxActive - groupCountQ));
    const qPhase = gamePhase(gameDaysToGibush);
    const loadBlock = `כללי עומס (חובה): לכל אימון ברשימה מצוין עומס בין 1 (קל מאוד) ל-9 (כבד מאוד). אסור שני ימים רצופים שבהם עומס האימון הוא 7 ומעלה. אחרי יום עם עומס 7+ שים יום קל (עומס עד 4) או מנוחה. לא יותר מ-${qPhase.maxHardOverride != null ? qPhase.maxHardOverride : lvlRules.maxHard} ימים קשים בשבוע. סך ימי הפעילות (אימונים אישיים + ימי קבוצה) לא יעלה על ${lvlRules.maxActive}, וחייבים לפחות ${7 - lvlRules.maxActive} ימי מנוחה מלאים. שלב ההכנה הנוכחי: ${qPhase.label} - ${qPhase.note}.`;
    const priorityLabels = qPriorityDims.length ? PLAN_DIMENSIONS.filter((d) => qPriorityDims.includes(d.id)).map((d) => d.label).join(", ") : "אין העדפה מפורשת - תחליט אתה מה הכי רלוונטי";
    const dimensionIdList = PLAN_DIMENSIONS.map((d) => d.id).join("/");
    const gibushFocus = GIBUSH_TRAINING_FOCUS[qGibush];
    const gibushBlock = gibushFocus
      ? `הגיבוש שהמתאמן מתכונן אליו: ${qGibush}. ידע מקצועי על מה שבאמת נדרש בגיבוש הזה: ${gibushFocus.note} הרבדים המומלצים ביותר לגיבוש הזה: ${gibushFocus.dims.map((id) => PLAN_DIMENSIONS.find((d) => d.id === id)?.label).join(", ")} - תן להם משקל כבד ב-7 הרבדים שתבחר, אלא אם המתאמן סימן עדיפויות אחרות שסותרות זאת (העדפה מפורשת שלו גוברת).`
      : "המתאמן לא ציין גיבוש ספציפי - בסס את הבחירה על היעד ועל מה שסימן.";
    const accessBlock = `נגישות: ${qSeaAccess === false ? "אין גישה לים - אל תבנה sessions שדורשים שחייה/צלילה בים, גם אם היו רלוונטיים לגיבוש." : qSeaAccess === true ? "יש גישה לים - אימוני מים אפשריים אם רלוונטי." : ""} ${qGymAccess === false ? "אין גישה לחדר כושר - העדף אימונים ללא ציוד/משקל גוף." : qGymAccess === true ? "יש גישה לחדר כושר - אימוני כוח עם משקולות אפשריים." : ""} ${qRunLocation ? `מיקום ריצה זמין: ${qRunLocation} - התייחס לזה בשדה notes של אימוני ריצה.` : ""}`;
    const weekdayNames = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
    const groupBlock = qTrainsInGroup === true && qGroupDays.length > 0
      ? `המתאמן מתאמן גם באימון קבוצתי (עם מגבש/קבוצה) בימים הבאים: ${qGroupDays.map((d) => weekdayNames[d]).join(", ")}. חשוב מאוד: אל תבנה עוד אימון אישי מלא ומאתגר באותם ימים - הגוף כבר עומס שם באימון הקבוצתי. לכן בימים האלה שים sessions: [] (ללא אימון אישי) כדי לא לגרום לעומס-יתר ופציעה - אל תמציא אימוני מתיחות או תוספות, רק אימונים מהרשימה הממוספרת. רכז את האימונים האישיים המשמעותיים והמאתגרים בימים שאינם ימי קבוצה.`
      : qTrainsInGroup === false
      ? "המתאמן אינו מתאמן בשום מסגרת קבוצתית - כל האימונים בתוכנית הם עליו לבד, תכנן עומסים בהתאם (בלי להניח שיש עומס נוסף ממקור אחר)."
      : "";
    const notesBlock = qDivisionNotes.trim() ? `הערות חלוקה מהמתאמן עצמו (חשוב להתחשב בהן): ${qDivisionNotes.trim()}` : "";
    return `אתה בונה תוכניות אימונים מקצועיות למתאמנים עצמאיים בהכנה לגיוס ליחידות עילית, לפי עקרונות תורת האימון (periodization) - לא רשימה אקראית של אימונים.
פרטי המתאמן: גיל ${profile?.age || "לא ידוע"}, יעד: ${profile?.targetUnitName || "לא נבחר"}, רמת כושר: ${profile?.level || "לא ידוע"}.
${gibushBlock}
${accessBlock}
${groupBlock}
${loadBlock}
${notesBlock}
העדפת זמן אימון: ${qTimeOfDay || "גמיש"}. רבדים בעדיפות שסימן בעצמו: ${priorityLabels}.
**רשימת האימונים היחידה שמותר לבחור ממנה** - זה המאגר האמיתי של האפליקציה. אסור להמציא שום אימון, שום שם ושום קטגוריה שלא מופיעים ברשימה. בכל בחירה מציינים אך ורק את המספר של האימון מהרשימה:\n${bankListText || "המאגר ריק - החזר את כל הימים עם sessions ריק"}
15 הרבדים האפשריים במערכת (מזהה: תווית): ${PLAN_DIMENSIONS.map((d) => `${d.id}: ${d.label}`).join(", ")}.

**משימה קריטית לפני בניית התוכנית עצמה:** תבחר בדיוק 7 מתוך 15 הרבדים - לא יותר, לא פחות - שהכי רלוונטיים **למתאמן הספציפי הזה**. הבחירה חייבת להתבסס על:
- **הגיבוש שלו** (אם צוין למעלה) - הרבדים המומלצים לגיבוש חייבים לקבל עדיפות.
- **היעד שלו** (${profile?.targetUnitName || "לא נבחר"}).
- **הגיל שלו** (${profile?.age || "לא ידוע"}) - מתאמן צעיר יותר, תן משקל גבוה יותר לבניית יסודות; מבוגר יותר, אפשר יותר עומס.
- **הרבדים שסימן בעצמו כעדיפות** - אלה חייבים להיכלל בבחירה שלך אם סימן כאלה, וגוברים על המלצת הגיבוש הכללית.
15 רבדים על מסך אחד זה מכוער ולא הגיוני עבור אדם אחד - **חובה בדיוק 7**, אישיים ורלוונטיים אליו בלבד.

חוקי תורת אימון מחייבים, ללא יוצא מן הכלל:
- **בדיוק ${cappedDays} ימי אימון בשבוע, לא יותר** (זה תקרה מחושבת לפי רמת הכושר - אף פעם לא 6-7 ימים, זה לא הגיוני ומוביל לפציעות ושחיקה). שאר הימים - sessions: [] (מנוחה מלאה).
- **בכל יום אימון - אימון אחד בדיוק מהרשימה הממוספרת, לעולם לא שניים או יותר.** מערך ה-sessions של כל יום מכיל תמיד פריט אחד בלבד (או אפס, ליום מנוחה). אסור לשלב כמה אימונים ביום אחד, אסור להמציא אימון, ואסור לשנות שם של אימון - הבחירה היא מספר מהרשימה בלבד.
- שילוב מאוזן בין **בניית יסודות** (סיבולת בסיסית, טכניקה, גמישות) ו**עבודת כוח** (כוח פלג עליון/תחתון/ליבה, כוח מתפרץ) - לא רק ריצות, לא רק כוח.
- **פיזור נכון**: לא שני אימוני עומס גבוה ברצף בלי יום התאוששות ביניהם.
- מתקדם בהדרגה (למתחילים בפרט - להתחיל קל יחסית ולבנות עומס עם הזמן, לא לקפוץ ישר לעומס גבוה).
- כל session.dimension בתוכנית השבועית **חייב** להיות אחד מ-7 המזהים שבחרת ב-selectedDimensions, לא מזהה אחר.
- כבד את הגבלות הנגישות (ים/חדר כושר/מיקום ריצה) ואת הערות החלוקה של המתאמן.

החזר אך ורק JSON תקין בפורמט הבא, בלי שום טקסט נוסף לפניו או אחריו:
{"title": "כותרת קצרה לתוכנית", "selectedDimensions": ["בדיוק 7 מזהי רבדים מתוך: ${dimensionIdList}"], "weeklyPlan": [{"day": "ראשון", "sessions": [{"workoutNo": מספר מהרשימה הממוספרת, "dimension": "אחד מ-7 המזהים שבחרת ב-selectedDimensions בלבד"}]}], "reasoning": "2-3 משפטים על ההיגיון מאחורי התוכנית, כולל למה בחרת דווקא את 7 הרבדים האלה למתאמן הזה"}
ימים בלי אימון - שים sessions: [] (יום מנוחה). אל תחרוג מהפורמט.`;
  }

  function parsePlanJson(text) {
    const cleaned = text.replace(/```json\s*|```\s*/g, "").trim();
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) return null;
    let parsed;
    try { parsed = JSON.parse(match[0]); } catch (e) { return null; }
    // Hard safeguard: even with an explicit instruction, the AI can still return
    // more than one session for a single day - enforce the real rule here rather
    // than trusting compliance, since a user seeing two workouts stacked on the
    // same day is a real, visible bug regardless of why it happened. Applies to
    // every caller (initial generation, plan-chat edits, next-week requests).
    if (Array.isArray(parsed?.weeklyPlan)) {
      const allowed = Array.isArray(parsed.selectedDimensions) && parsed.selectedDimensions.length ? parsed.selectedDimensions : Object.keys(plan?.dimensionProgress || {});
      parsed.weeklyPlan = normalizeWeeklyPlanToBank(parsed.weeklyPlan, allowed);
    }
    return parsed;
  }

  // Deterministic fallback: builds the week straight from the workout bank (no AI), so a plan always gets made.
  async function buildAutoPlan(reason) {
    const base = WEEK_DAYS_HE.map((d, i) => ({ day: d, sessions: [], ...(qTrainsInGroup === true && qGroupDays.includes(i) ? { group: { intensity: "medium" } } : {}) }));
    let focus = null; try { const v = localStorage.getItem("sayert_path_focus"); if (v && GIBUSH_TRAINING_FOCUS[v]) focus = v; } catch (e) {}
    if (!focus && GIBUSH_TRAINING_FOCUS[profile?.gibushType]) focus = profile.gibushType;
    const out = autoBuildWeek(base, { bank: bankWorkouts, level: profile?.level, focusType: focus, daysToGibush: gameDaysToGibush, makeSession: makeBuilderSession });
    if (!out.weeklyPlan.some((d) => d.sessions?.length)) { showToast?.("לא נמצאו אימונים מתאימים במאגר לבניית מסלול", "error"); return false; }
    await applyBuilderPlan(out.weeklyPlan, { score: out.score?.total, msg: `${reason ? reason + ". " : ""}בניתי לך מסלול אוטומטית מהמאגר לפי הדרגה והיעד שלך. אפשר לשפר אותו בלשונית 'בנה'.` });
    return true;
  }

  async function generatePlan() {
    if (bankWorkouts.length === 0) { showToast?.("המאגר עדיין ריק, אין ממה לבנות מסלול", "error"); return; }
    setGenerating(true);
    try {
      const sys = buildPlanSystemPrompt();
      let reply;
      try { reply = await aiChat(sys, "בנה לי את התוכנית השבועית הראשונה שלי.", []); }
      catch (e) { await buildAutoPlan("ה-AI לא היה זמין כרגע"); return; }
      const parsed = parsePlanJson(reply);
      if (!parsed?.weeklyPlan || !parsed.weeklyPlan.some((d) => d.sessions?.length)) { await buildAutoPlan("ה-AI לא החזיר תוכנית תקינה"); return; }
      // The AI picks exactly 7 of the 15 dimensions, personalized to this trainee -
      // validate its choice and fall back to a sensible default if it didn't comply.
      const validIds = new Set(PLAN_DIMENSIONS.map((d) => d.id));
      let selected = Array.isArray(parsed.selectedDimensions) ? parsed.selectedDimensions.filter((id) => validIds.has(id)) : [];
      selected = [...new Set(selected)];
      if (selected.length !== 7) {
        const fallback = [...qPriorityDims, ...PLAN_DIMENSIONS.map((d) => d.id)];
        selected = [...new Set(fallback)].slice(0, 7);
      }
      const dimensionProgress = {};
      selected.forEach((id) => { dimensionProgress[id] = 0; });
      // Every session's dimension must be one of the final 7 (the AI's own pick may have been replaced above).
      const finalDims = new Set(selected);
      const weeklyForPlan = parsed.weeklyPlan.map((d) => ({
        ...d,
        sessions: (d.sessions || []).map((s) => {
          if (finalDims.has(s.dimension)) return s;
          const w = bankWorkouts.find((x) => x.id === s.contentId);
          return { ...s, dimension: w ? pickDimension(w, null, selected) : selected[0] };
        }),
      }));
      const groupMarked = weeklyForPlan.map((d, i) => (qTrainsInGroup === true && qGroupDays.includes(i) ? { ...d, group: { intensity: "medium" } } : d));
      const logic = enforcePlanLogic(groupMarked, { bank: bankWorkouts, level: profile?.level, daysToGibush: gameDaysToGibush, makeSession: (w) => bankSession(w, pickDimension(w, null, selected)) }, { clearGroupDays: true });
      const newPlan = {
        title: parsed.title || `המסלול של ${profile?.fullName?.split(" ")[0] || ""} ליחידת ${profile?.targetUnitName || ""}`,
        unitId: profile?.targetUnit || "", unitName: profile?.targetUnitName || "", level: profile?.level || "",
        weeklyPlan: logic.weeklyPlan, dimensionProgress,
        chatHistory: [{ role: "assistant", text: `${parsed.reasoning || "בניתי לך תוכנית ראשונה - תגידו לי אם תרצו לשנות משהו!"}${logic.changes.length ? `\n\nהתאמות בטיחות אוטומטיות:\n- ${logic.changes.join("\n- ")}` : ""}` }],
      };
      const saved = await saveTrainingPlan(userId, newPlan);
      setPlan(saved);
      showToast?.("המסלול שלך מוכן!", "success");
    } catch (e) {
      try { await buildAutoPlan("הייתה תקלה בבניית התוכנית עם AI"); } catch (e2) { showToast?.("שגיאה בבניית התוכנית", "error"); }
    } finally {
      setGenerating(false);
    }
  }

  async function sendPlanChat(overrideText) {
    const text = (overrideText ?? chatInput).trim();
    if (!text || !plan) return;
    setChatInput("");
    const nextHistory = [...plan.chatHistory, { role: "user", text }];
    setPlan({ ...plan, chatHistory: nextHistory });
    setSendingChat(true);
    try {
      const isPeriodizedRequest = /בניה ואיכות|אוניברסיטא|periodization/i.test(text);
      const sys = `${buildPlanSystemPrompt()}
זו לא הבנייה הראשונה - יש כבר תוכנית קיימת: ${JSON.stringify(plan.weeklyPlan)}.
המשתמש מבקש שינוי או שואל שאלה. אם זו בקשת שינוי (להזיז/למחוק/לשנות אימונים) - שנה רק את מה שביקש, לפי התאריכים/תנאים שציין, והחזר שוב JSON מלא באותו פורמט בדיוק (weeklyPlan+title+reasoning) עם השינוי המבוקש בלבד ושאר התוכנית ללא שינוי.
${isPeriodizedRequest ? "המשתמש ביקש גישה מקצועית בסגנון תכנון תקופתי (periodization) של אוניברסיטאות מובילות בארה\"ב - התאם את התוכנית לעקרונות כאלה: מחזורי עומס והתאוששות, פסגת ביצוע לקראת תאריך יעד." : ""}
אם זו רק שאלה (לא בקשת שינוי) - ענה בטקסט חופשי קצר וידידותי, בלי JSON.`;
      const reply = await aiChat(sys, text, plan.chatHistory);
      const parsed = parsePlanJson(reply);
      let updatedPlan;
      if (parsed?.weeklyPlan && parsed.weeklyPlan.some((d) => d.sessions?.length)) {
        const keptGroups = parsed.weeklyPlan.map((d, i) => (plan.weeklyPlan[i]?.group ? { ...d, group: plan.weeklyPlan[i].group } : d));
        const chatLogic = enforcePlanLogic(keptGroups, { bank: bankWorkouts, level: profile?.level, daysToGibush: gameDaysToGibush, makeSession: makeBuilderSession }, { clearGroupDays: true });
        updatedPlan = { ...plan, weeklyPlan: chatLogic.weeklyPlan, title: parsed.title || plan.title, chatHistory: [...nextHistory, { role: "assistant", text: parsed.reasoning || "עדכנתי את התוכנית!", isPlanUpdate: true }] };
        showToast?.("התוכנית עודכנה", "success");
      } else {
        updatedPlan = { ...plan, chatHistory: [...nextHistory, { role: "assistant", text: parsed?.weeklyPlan ? "לא הצלחתי לבחור אימונים מהמאגר לשינוי הזה, התוכנית נשארה כמו שהיא." : reply }] };
      }
      const saved = await saveTrainingPlan(userId, updatedPlan);
      setPlan(saved);
    } catch (e) {
      showToast?.("שגיאה בשליחה", "error");
    } finally {
      setSendingChat(false);
    }
  }
  function sendQuickPrompt(text) {
    sendPlanChat(text);
  }
  function clearPlanChat() {
    const updated = { ...plan, chatHistory: [] };
    setPlan(updated);
    saveTrainingPlan(userId, updated);
    setClearChatConfirm(false);
  }

  function findNextTrainingDate(dayName) {
    const idx = WEEK_DAYS_HE.indexOf(dayName);
    if (idx === -1) return toKey(new Date());
    const now = new Date();
    const diff = (idx - now.getDay() + 7) % 7;
    const target = new Date(now);
    target.setDate(now.getDate() + (diff === 0 ? 7 : diff));
    return toKey(target);
  }

  async function confirmAddToCalendar() {
    if (!addingSession || !addTimes.start || !addTimes.end) return;
    const { dayIdx, sessionIdx } = addingSession;
    const day = plan.weeklyPlan[dayIdx];
    const session = day.sessions[sessionIdx];
    const date = findNextTrainingDate(day.day);
    await addPersonalLog({ id: Date.now(), date, time: addTimes.start, endTime: addTimes.end, title: session.title, detail: session.notes || "", category: session.category || "" });
    if (plan.id) await addPlanCalendarItem(userId, plan.id, { title: session.title, category: session.category, date, startTime: addTimes.start, endTime: addTimes.end });
    setAddedKeys((prev) => ({ ...prev, [`${dayIdx}_${sessionIdx}`]: true }));
    setAddingSession(null);
    setAddTimes({ start: "", end: "" });
    showToast?.("נוסף ליומן!", "success");
  }

  const nextSession = useMemo(() => {
    if (!plan) return null;
    const todayIdx = new Date().getDay();
    for (let i = todayIdx; i < plan.weeklyPlan.length; i++) {
      const day = plan.weeklyPlan[i];
      if (day.sessions?.length && !completedKeys[`${i}_0`]) return { day: day.day, session: day.sessions[0] };
    }
    for (const day of plan.weeklyPlan) {
      if (day.sessions?.length) return { day: day.day, session: day.sessions[0] };
    }
    return null;
  }, [plan, completedKeys]);

  const weekStats = useMemo(() => {
    if (!plan) return { total: 0, addedCount: 0, completedCount: 0, restDays: 0 };
    let total = 0, addedCount = 0, completedCount = 0, restDays = 0;
    plan.weeklyPlan.forEach((day, dayIdx) => {
      if (!day.sessions || day.sessions.length === 0) { restDays++; return; }
      day.sessions.forEach((s, sessionIdx) => {
        total++;
        const key = `${dayIdx}_${sessionIdx}`;
        if (addedKeys[key]) addedCount++;
        if (completedKeys[key]) completedCount++;
      });
    });
    return { total, addedCount, completedCount, restDays };
  }, [plan, addedKeys, completedKeys]);

  // The trainee's own personalized 7 dimensions, chosen by the AI at plan-creation
  // time - derived from dimensionProgress's keys so no extra DB field is needed.
  const myDimensions = useMemo(() => {
    if (!plan?.dimensionProgress) return [];
    return PLAN_DIMENSIONS.filter((d) => Object.prototype.hasOwnProperty.call(plan.dimensionProgress, d.id));
  }, [plan]);

  const weakDimensions = useMemo(() => {
    if (!plan) return [];
    return myDimensions.filter((d) => (plan.dimensionProgress?.[d.id] || 0) < 40);
  }, [plan, myDimensions]);

  const readinessScore = useMemo(() => {
    if (!plan || myDimensions.length === 0) return 0;
    const values = myDimensions.map((d) => plan.dimensionProgress?.[d.id] || 0);
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  }, [plan, myDimensions]);

  const sortedDimensions = useMemo(() => {
    const list = dimensionFilter === "weak" ? weakDimensions : myDimensions;
    if (dimensionSort !== "weakest") return list;
    return [...list].sort((a, b) => (plan?.dimensionProgress?.[a.id] || 0) - (plan?.dimensionProgress?.[b.id] || 0));
  }, [dimensionFilter, dimensionSort, weakDimensions, myDimensions, plan]);

  // Detects a dimension crossing its own previous high the moment it updates -
  // used to flare a "personal best" badge instead of just showing the number.
  useEffect(() => {
    if (!plan?.dimensionProgress) return;
    let changed = false;
    const next = { ...personalBests };
    Object.entries(plan.dimensionProgress).forEach(([id, val]) => {
      if (!next[id] || val > next[id]) { next[id] = val; changed = true; }
    });
    if (changed) {
      setPersonalBests(next);
      try { localStorage.setItem("sayert_path_bests", JSON.stringify(next)); } catch (e) {}
    }
  }, [plan?.dimensionProgress]);

  const daysSinceActivity = useMemo(() => {
    if (!lastActivityDate) return null;
    return Math.floor((Date.now() - new Date(lastActivityDate).getTime()) / 86400000);
  }, [lastActivityDate]);

  function copyPlanSummary() {
    if (!plan) return;
    const lines = [plan.title, ...plan.weeklyPlan.map((d) => `${d.day}: ${d.sessions?.length ? d.sessions.map((s) => s.title).join(", ") : "מנוחה"}`)];
    navigator.clipboard?.writeText(lines.join("\n")).then(() => {
      setCopiedPlan(true);
      setTimeout(() => setCopiedPlan(false), 1800);
    });
  }

  async function requestNextWeek() {
    setRequestingNextWeek(true);
    try {
      const myDimLabels = myDimensions.map((d) => `${d.id}: ${d.label}`).join(", ");
      const sys = `${buildPlanSystemPrompt()}
זו לא הבנייה הראשונה - זה שבוע ההמשך. השבוע הקודם היה: ${JSON.stringify(plan.weeklyPlan)}.
**חשוב: אל תבחר רבדים חדשים.** הרבדים של המתאמן הזה כבר קבועים מהבנייה הראשונה ולא משתנים: ${myDimLabels}. כל session.dimension חייב להיות אחד מאלה בדיוק, כדי שההתקדמות תישאר עקבית.
בנה שבוע המשך שמתקדם בהדרגה מהשבוע הקודם (עומס מעט גבוה יותר אם השבוע הקודם הושלם ברובו, או דומה אם לא) - שמור על אותו פורמט JSON בדיוק (אפשר להתעלם משדה selectedDimensions, הוא לא רלוונטי הפעם).`;
      const reply = await aiChat(sys, "בנה לי את השבוע הבא במסלול.", plan.chatHistory);
      const parsed = parsePlanJson(reply);
      if (!parsed?.weeklyPlan) { showToast?.("לא הצלחתי לבנות שבוע חדש", "error"); return; }
      if (!parsed.weeklyPlan.some((d) => d.sessions?.length)) { showToast?.("ה-AI לא בחר אימונים מהמאגר. השבוע הנוכחי נשאר כמו שהוא", "error"); return; }
      // Force any dimension the AI might have drifted on back to the trainee's real
      // set, and never touch dimensionProgress here - the 7 stay exactly as they were.
      const myDimIds = new Set(myDimensions.map((d) => d.id));
      const safeWeeklyPlan = parsed.weeklyPlan.map((day) => ({
        ...day,
        sessions: (day.sessions || []).map((s) => ({ ...s, dimension: myDimIds.has(s.dimension) ? s.dimension : (myDimensions[0]?.id || s.dimension) })),
      }));
      const withGroups = safeWeeklyPlan.map((d, i) => (plan.weeklyPlan[i]?.group ? { ...d, group: plan.weeklyPlan[i].group } : d));
      const logic = enforcePlanLogic(withGroups, { bank: bankWorkouts, level: profile?.level, daysToGibush: gameDaysToGibush, makeSession: (w) => bankSession(w, pickDimension(w, null, [...myDimIds])) }, { clearGroupDays: true });
      const updatedPlan = { ...plan, weeklyPlan: logic.weeklyPlan, chatHistory: [...plan.chatHistory, { role: "assistant", text: `שבוע חדש מוכן! ${parsed.reasoning || ""}${logic.changes.length ? ` (הותאם ל-${logic.changes.length} כללי עומס)` : ""}` }] };
      const saved = await saveTrainingPlan(userId, updatedPlan);
      setPlan(saved);
      setAddedKeys({});
      const newStreak = consistencyWeeks + 1;
      setConsistencyWeeks(newStreak);
      try { localStorage.setItem("sayert_path_streak_weeks", String(newStreak)); } catch (e) {}
      showToast?.("שבוע חדש נבנה!", "success");
    } catch (e) {
      showToast?.("שגיאה בבניית השבוע הבא", "error");
    } finally {
      setRequestingNextWeek(false);
    }
  }


  if (loadingPlan) {
    return <div className="p-8 text-center text-sm text-zinc-600">טוען את המסלול שלך...</div>;
  }

  if (pathView === "build" && !plan) {
    return (
      <div className="p-4">
        <FxStyles />
        <PlanBuilder plan={null} bank={bankWorkouts} level={profile?.level} gibushType={profile?.gibushType} daysToGibush={gameDaysToGibush} gibushHex={gibushHexPath} makeSession={makeBuilderSession} onApply={applyBuilderPlan} onClose={() => setPathView("plan")} showToast={showToast} />
      </div>
    );
  }


  if (!plan) {
    if (!showQuestionnaire) {
      return (
        <div className="relative p-4 flex flex-col items-center justify-center min-h-[70vh] text-center overflow-hidden">
          <style>{`@keyframes introDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(8px,-14px); opacity: 0.7; } } @keyframes heroPulse { 0%, 100% { transform: scale(1); opacity: 0.3; } 50% { transform: scale(1.25); opacity: 0.45; } }`}</style>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="absolute rounded-full bg-violet-400" style={{ width: 2.5, height: 2.5, left: `${(i * 27 + 8) % 92}%`, top: `${(i * 19 + 10) % 85}%`, opacity: 0.3, animation: `introDust ${5 + (i % 4)}s ease-in-out ${i * 0.3}s infinite` }} />
            ))}
          </div>
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-52 h-52 rounded-full blur-3xl opacity-20 bg-violet-500 pointer-events-none" style={{ animation: "heroPulse 4s ease-in-out infinite" }} />
          <div className="relative w-20 h-20 rounded-3xl bg-violet-500/15 border-2 border-violet-500/50 flex items-center justify-center mb-5 glow-pulse" style={glowVars("#a855f7")}>
            <Crosshair size={34} className="text-violet-400" />
          </div>
          <div className="relative text-2xl font-black text-zinc-100 mb-2.5">המסלול שלי</div>
          <div className="relative text-[14px] text-zinc-400 mb-7 max-w-xs leading-relaxed">
            AI יבנה לך תוכנית אימונים אישית ליעד <b className="text-violet-400">{profile?.targetUnitName || "שלך"}</b>, לפי תורת אימון אמיתית ולפי הגיבוש שאתה מתכונן אליו - לא סתם רשימה.
          </div>
          <button onClick={() => setShowQuestionnaire(true)} className="relative w-full max-w-xs flex items-center justify-center gap-2 rounded-2xl py-3.5 font-black text-white" style={{ background: "linear-gradient(135deg, #a855f7, #7e22ce)", boxShadow: "0 0 20px 2px #a855f760" }}>
            בואו נתחיל <ChevronLeft size={17} />
          </button>
          <div className="relative flex items-center gap-4 mt-5 text-[11px] text-zinc-500">
            <div className="flex items-center gap-1.5"><ClipboardCheck size={12} className="text-violet-400" /> כמה שאלות קצרות</div>
            <div className="flex items-center gap-1.5"><Target size={12} className="text-violet-400" /> מותאם לגיבוש שלך</div>
          </div>
          <button onClick={() => setPathView("build")} className="relative mt-4 w-full max-w-xs flex items-center justify-center gap-2 rounded-2xl py-3 font-black text-[13px]" style={{ color: "#a5f3fc", background: "#22d3ee14", boxShadow: "0 0 0 1.5px #22d3ee55 inset" }}>
            <Sparkles size={14} /> או בנה את השבוע בעצמך - מצב משחק עם ציון
          </button>
        </div>
      );
    }
    return (
      <div className="p-4 space-y-3 pb-8">
        <style>{`
          @keyframes qItemFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes qShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
          @keyframes qCheckPop { 0% { transform: scale(0.5); opacity: 0; } 60% { transform: scale(1.15); } 100% { transform: scale(1); opacity: 1; } }
        `}</style>

        {(() => {
          const sections = ["gibush", "days", "group", "time", "access", "run", "dims", "notes"];
          const answered = {
            gibush: Boolean(qGibush), days: Boolean(qDaysPerWeek), time: Boolean(qTimeOfDay),
            access: qSeaAccess !== null && qGymAccess !== null, run: Boolean(qRunLocation),
            dims: qPriorityDims.length > 0, notes: true, // notes is optional, always counts
            group: qTrainsInGroup === false || (qTrainsInGroup === true && qGroupDays.length > 0),
          };
          const requiredSections = ["gibush", "days", "group", "time", "access", "run"];
          const answeredCount = requiredSections.filter((s) => answered[s]).length;
          const pct = Math.round((answeredCount / requiredSections.length) * 100);
          const firstUnanswered = requiredSections.find((s) => !answered[s]);

          function goToSection(id) {
            setQExpandedSection(id);
            setTimeout(() => qSectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
          }
          function answerAndAdvance(setter, value, sectionId) {
            setter(value);
            const idx = sections.indexOf(sectionId);
            const next = sections[idx + 1];
            if (next) setTimeout(() => goToSection(next), 350);
          }

          const gibushTheme = GIBUSH_TYPE_COLORS[qGibush] || { hex: "#a855f7" };
          const themeHex = gibushTheme.hex;
          const isSpecialWhite = qGibush === "גיבוש טיס";

          return (
            <>
              <QzHero answered={answered} answeredCount={answeredCount} total={requiredSections.length} hex={isSpecialWhite ? "#e4e4e7" : themeHex} gibushName={gibushTheme.name} onGo={goToSection} days={qDaysPerWeek} firstUnanswered={firstUnanswered}
                chips={[qGibush && { k: "g", t: qGibush, icon: Target, hex: themeHex }, qDaysPerWeek && { k: "d", t: `${qDaysPerWeek} ימים`, icon: CalendarDays, hex: "#10b981" }, qTrainsInGroup !== null && { k: "gr", t: qTrainsInGroup ? `קבוצה · ${qGroupDays.length} ימים` : "אישי", icon: Users, hex: "#06b6d4" }, qTimeOfDay && { k: "t", t: qTimeOfDay, icon: Clock, hex: "#f59e0b" }, qSeaAccess !== null && { k: "s", t: qSeaAccess ? "ים" : "בלי ים", icon: Waves, hex: "#38bdf8" }, qGymAccess !== null && { k: "gy", t: qGymAccess ? "חדר כושר" : "בלי חדר כושר", icon: Dumbbell, hex: "#a855f7" }, qRunLocation && { k: "r", t: qRunLocation, icon: Footprints, hex: "#f97316" }].filter(Boolean)} />

              {qGibush && GIBUSH_TRAINING_FOCUS[qGibush] && (qPriorityDims.length > 0 || qDaysPerWeek) && (
                <div className="rounded-2xl p-3.5" style={{ background: "linear-gradient(120deg, #10b98118, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #10b98140 inset" }}>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400 mb-1"><Bot size={12} /> תצוגה מקדימה - התוכנית תדגיש:</div>
                  <div className="flex flex-wrap gap-1">
                    {(qPriorityDims.length > 0 ? PLAN_DIMENSIONS.filter((d) => qPriorityDims.includes(d.id)) : PLAN_DIMENSIONS.filter((d) => GIBUSH_TRAINING_FOCUS[qGibush]?.dims.includes(d.id))).slice(0, 5).map((d) => (
                      <span key={d.id} className="text-[10px] font-bold rounded-full px-2 py-0.5" style={{ backgroundColor: `${d.hex}22`, color: d.hex }}>{d.label}</span>
                    ))}
                  </div>
                </div>
              )}

              <QAccordionItem id="gibush" icon={Target} hex="#a855f7" title="לאיזה גיבוש אתה מתכונן?" summary={qGibush} isAnswered={answered.gibush} isExpanded={qExpandedSection === "gibush"} onToggle={() => setQExpandedSection((s) => (s === "gibush" ? null : "gibush"))} index={0} itemRef={(el) => (qSectionRefs.current.gibush = el)}>
                <div className="grid grid-cols-2 gap-1.5">
                  {GIBUSHIM_LIST.map((g) => (
                    <button key={g} onClick={() => answerAndAdvance(setQGibush, g, "gibush")} className={`rounded-xl py-2.5 text-[12px] font-bold border transition ${qGibush === g ? "bg-violet-500/15 border-violet-500 text-violet-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                      {g}
                    </button>
                  ))}
                </div>
                {qGibush && GIBUSH_TRAINING_FOCUS[qGibush] && (
                  <div className="text-[11px] text-zinc-500 mt-2.5 leading-relaxed bg-black/30 rounded-lg p-2.5">{GIBUSH_TRAINING_FOCUS[qGibush].note}</div>
                )}
              </QAccordionItem>

              <QAccordionItem id="days" icon={CalendarDays} hex="#10b981" title="כמה ימי אימון בשבוע?" summary={qDaysPerWeek ? `${qDaysPerWeek} ימים` : ""} isAnswered={answered.days} isExpanded={qExpandedSection === "days"} onToggle={() => setQExpandedSection((s) => (s === "days" ? null : "days"))} index={1} itemRef={(el) => (qSectionRefs.current.days = el)}>
                <div className="flex gap-2">
                  {Array.from({ length: maxDaysForLevel - 2 }).map((_, i) => {
                    const n = i + 3;
                    return (
                      <button key={n} onClick={() => answerAndAdvance(setQDaysPerWeek, n, "days")} className={`flex-1 rounded-xl py-3 text-base font-black border transition ${qDaysPerWeek === n ? "bg-emerald-500/15 border-emerald-500 text-emerald-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                        {n}
                      </button>
                    );
                  })}
                </div>
                <div className="text-[11px] text-zinc-600 mt-2">מקסימום {maxDaysForLevel} ימים לרמת הכושר שלך - זה לפי תורת אימון, לא שרירותי</div>
              </QAccordionItem>

              <QAccordionItem id="group" icon={Users} hex="#06b6d4" title="אתה מתאמן בקבוצה?" summary={qTrainsInGroup === null ? "" : qTrainsInGroup ? `כן · ${qGroupDays.length} ימים` : "לא"} isAnswered={answered.group} isExpanded={qExpandedSection === "group"} onToggle={() => setQExpandedSection((s) => (s === "group" ? null : "group"))} index={2} itemRef={(el) => (qSectionRefs.current.group = el)}>
                <div className="flex gap-2 mb-3">
                  {[["כן", true], ["לא", false]].map(([label, val]) => (
                    <button key={label} onClick={() => { setQTrainsInGroup(val); if (!val) setTimeout(() => goToSection("time"), 350); }} className={`flex-1 rounded-xl py-3 text-base font-black border transition ${qTrainsInGroup === val ? "bg-cyan-500/15 border-cyan-500 text-cyan-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                      {label}
                    </button>
                  ))}
                </div>
                {qTrainsInGroup === true && (
                  <div>
                    <div className="text-[12px] text-zinc-500 font-semibold mb-2">באילו ימים האימון הקבוצתי?</div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {["א", "ב", "ג", "ד", "ה", "ו", "ש"].map((label, dayIdx) => {
                        const isSelected = qGroupDays.includes(dayIdx);
                        return (
                          <button
                            key={dayIdx}
                            onClick={() => {
                              const next = isSelected ? qGroupDays.filter((d) => d !== dayIdx) : [...qGroupDays, dayIdx];
                              setQGroupDays(next);
                              if (next.length > 0 && qExpandedSection === "group") setTimeout(() => goToSection("time"), 500);
                            }}
                            className={`rounded-xl py-2.5 text-[13px] font-black border transition ${isSelected ? "bg-cyan-500/15 border-cyan-500 text-cyan-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    <div className="text-[11px] text-zinc-600 mt-2">ה-AI יתחשב בימים האלה כשיבנה את התוכנית - לא יעמיס עליהם אימונים כפולים</div>
                  </div>
                )}
              </QAccordionItem>

              <QAccordionItem id="time" icon={Clock} hex="#f59e0b" title="מתי נוח לך להתאמן?" summary={qTimeOfDay} isAnswered={answered.time} isExpanded={qExpandedSection === "time"} onToggle={() => setQExpandedSection((s) => (s === "time" ? null : "time"))} index={3} itemRef={(el) => (qSectionRefs.current.time = el)}>
                <div className="flex gap-2">
                  {["בוקר", "אחה״צ", "ערב", "גמיש"].map((t) => (
                    <button key={t} onClick={() => answerAndAdvance(setQTimeOfDay, t, "time")} className={`flex-1 rounded-xl py-2.5 text-[13px] font-bold border transition ${qTimeOfDay === t ? "bg-amber-500/15 border-amber-500 text-amber-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </QAccordionItem>

              <QAccordionItem id="access" icon={Waves} hex="#38bdf8" title="גישה לים וחדר כושר?" summary={answered.access ? `ים: ${qSeaAccess ? "כן" : "לא"} · חדר כושר: ${qGymAccess ? "כן" : "לא"}` : ""} isAnswered={answered.access} isExpanded={qExpandedSection === "access"} onToggle={() => setQExpandedSection((s) => (s === "access" ? null : "access"))} index={4} itemRef={(el) => (qSectionRefs.current.access = el)}>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-[12px] font-bold text-zinc-300 mb-1.5">גישה לים?</div>
                    <div className="flex gap-1.5">
                      {[["כן", true], ["לא", false]].map(([label, val]) => (
                        <button key={label} onClick={() => { setQSeaAccess(val); if (qGymAccess !== null) answerAndAdvance(() => {}, null, "access"); }} className={`flex-1 rounded-lg py-2 text-[12px] font-bold border transition ${qSeaAccess === val ? "bg-sky-500/15 border-sky-500 text-sky-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-[12px] font-bold text-zinc-300 mb-1.5">חדר כושר?</div>
                    <div className="flex gap-1.5">
                      {[["כן", true], ["לא", false]].map(([label, val]) => (
                        <button key={label} onClick={() => { setQGymAccess(val); if (qSeaAccess !== null) answerAndAdvance(() => {}, null, "access"); }} className={`flex-1 rounded-lg py-2 text-[12px] font-bold border transition ${qGymAccess === val ? "bg-emerald-500/15 border-emerald-500 text-emerald-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </QAccordionItem>

              <QAccordionItem id="run" icon={Footprints} hex="#f97316" title="איפה אתה עושה ריצות?" summary={qRunLocation} isAnswered={answered.run} isExpanded={qExpandedSection === "run"} onToggle={() => setQExpandedSection((s) => (s === "run" ? null : "run"))} index={5} itemRef={(el) => (qSectionRefs.current.run = el)}>
                <div className="grid grid-cols-2 gap-1.5">
                  {["חול הים", "טיילת / בעיר", "ספורטק", "הליכון"].map((r) => (
                    <button key={r} onClick={() => answerAndAdvance(setQRunLocation, r, "run")} className={`rounded-xl py-2.5 text-[12px] font-bold border transition ${qRunLocation === r ? "bg-orange-500/15 border-orange-500 text-orange-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                      {r}
                    </button>
                  ))}
                </div>
              </QAccordionItem>

              <QAccordionItem id="dims" icon={TrendingUp} hex="#ec4899" title="מה הכי חשוב לך לשפר?" summary={qPriorityDims.length ? `${qPriorityDims.length} רבדים נבחרו` : ""} isAnswered={answered.dims} isExpanded={qExpandedSection === "dims"} onToggle={() => setQExpandedSection((s) => (s === "dims" ? null : "dims"))} index={6} optional itemRef={(el) => (qSectionRefs.current.dims = el)}>
                <div className="text-[11px] text-zinc-600 mb-2.5">בחרו עד 5 רבדים - התוכנית תיתן להם עדיפות (אבל לא תזניח את השאר). אם לא תבחרו - ה-AI יחליט לפי הגיבוש והיעד שלכם.</div>
                <div className="flex flex-wrap gap-1.5">
                  {PLAN_DIMENSIONS.map((d) => {
                    const selected = qPriorityDims.includes(d.id);
                    return (
                      <button key={d.id} onClick={() => toggleQPriority(d.id)} className="rounded-full px-3 py-1.5 text-[12px] font-bold border transition" style={selected ? { backgroundColor: `${d.hex}22`, borderColor: d.hex, color: d.hex } : { backgroundColor: "#18181b", borderColor: "#3f3f46", color: "#a1a1aa" }}>
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </QAccordionItem>

              <QAccordionItem id="notes" icon={Edit2} hex="#64748b" title="הערות נוספות" summary={qDivisionNotes.trim() ? "נוספה הערה" : ""} isAnswered={Boolean(qDivisionNotes.trim())} isExpanded={qExpandedSection === "notes"} onToggle={() => setQExpandedSection((s) => (s === "notes" ? null : "notes"))} index={7} optional itemRef={(el) => (qSectionRefs.current.notes = el)}>
                <div className="text-[11px] text-zinc-600 mb-2.5">איך הייתם רוצים לחלק את הדגשים? מגבלות, העדפות, כל דבר שחשוב שנדע</div>
                <textarea value={qDivisionNotes} onChange={(e) => setQDivisionNotes(e.target.value)} placeholder="למשל: רגל שמאל רגישה, אני מעדיף להתחיל עם כוח ולא סיבולת..." rows={3} className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600 resize-none focus:outline-none focus:ring-2 focus:ring-zinc-500/40" />
              </QAccordionItem>

              {answeredCount === requiredSections.length && !generating && <QzReady hex={themeHex} />}
              <GlowButton tone="emerald" icon={generating ? Loader2 : Crosshair} className="w-full" disabled={generating || answeredCount < requiredSections.length} onClick={generatePlan}>
                {generating ? "בונה תוכנית..." : answeredCount < requiredSections.length ? `נשארו ${requiredSections.length - answeredCount} שאלות` : "בנה את התוכנית שלי"}
              </GlowButton>
            </>
          );
        })()}
      </div>
    );
  }

  return (
    <div ref={pathRootRef} className="fx-root p-4 space-y-4 relative" onPointerDown={(e) => fxTouchRing(e, gibushHexPath || "#10b981")}>
      <HubJumpTop anchorRef={pathRootRef} />
      <FxStyles />
      <FxAmbience hex={gibushHexPath || "#10b981"} hex2="#a855f7" hex3="#38bdf8" icons={[Target, Crosshair, Trophy]} particles={10} />
      <FxScrollBar hex={gibushHexPath || "#10b981"} />
      <PgTabBar pathView={pathView} onTab={setPathView} onHelp={() => setPgHelp(true)} badges={{ plan: plan ? (() => { const t = new Date().getDay(); const ss = plan.weeklyPlan?.[t]?.sessions || []; const left = ss.filter((_, si) => !completedKeys[`${t}_${si}`]).length; return left || null; })() : null }}
        miniStatus={<>{gibushKey && daysToGibush != null && daysToGibush >= 0 && <span style={{ color: gibushHexPath }}>● {daysToGibush} ימים לגיבוש</span>}{logStreak > 0 && <span className="text-orange-400">● רצף {logStreak}</span>}</>} />
      <PgHelpSheet open={pgHelp} onClose={() => setPgHelp(false)} onGo={(id) => setPathView(id)} />
      {pathView === "plan" && (
        <PgPlanGuide plan={plan} completedKeys={completedKeys} daysToGibush={daysToGibush} gibushKey={gibushKey} streak={logStreak} onTab={setPathView} onEditGibush={() => { setGibushDraft(gibushKey || ""); setEditingGibush(true); }} onOpenHelp={() => setPgHelp(true)} gibushHex={gibushHexPath} />
      )}

      {pathView === "plan" && (
        <WeekCommandCenter plan={plan} completedKeys={completedKeys} selectedDay={selectedDayIdx} onSelectDay={selectDay} gibushDayIdx={gibushDayIdx} gibushHex={gibushHexPath} daysToGibush={daysToGibush} trainingContent={trainingContent} streak={logStreak} onToggleComplete={toggleCompleted} onOpenContent={(s, dim, hex) => setViewingSessionContent({ session: s, dim, hex })} onSnooze={snoozeToTomorrow} onSwap={openSwapModal} onRemove={removeSession} onMoveSession={moveSessionBetweenDays} moveUndo={moveUndo} onUndoMove={undoMove} sessionTips={sessionTips} loadingTipKey={loadingTipKey} onGetTip={getSessionTip} aiText={weekBalanceCheck} aiLoading={loadingWeekBalance} onAiScan={checkWeekBalance} onCloseAi={() => setWeekBalanceCheck(null)} onCopy={copyPlanSummary} copied={copiedPlan} search={sessionSearch} setSearch={setSessionSearch} fontScale={pathFontScale} score={planScore} onOpenBuilder={() => setPathView("build")} />
      )}
      {pathView === "build" && (
        <PlanBuilder plan={plan} bank={bankWorkouts} level={profile?.level} gibushType={profile?.gibushType} daysToGibush={gameDaysToGibush} gibushHex={gibushHexPath} makeSession={makeBuilderSession} onApply={applyBuilderPlan} onClose={() => setPathView("plan")} showToast={showToast} />
      )}

      {reorgJustApplied && (
        <div className="rounded-2xl p-3.5 flex items-center gap-2.5" style={{ background: "linear-gradient(120deg, #10b98122, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #10b98145 inset", animation: "vlFadeUp 0.3s ease-out both" }}>
          <Check size={16} className="text-emerald-400 shrink-0" />
          <span className="text-[12px] text-emerald-200 flex-1 font-bold">סודר - בדוק את הימים הקרובים</span>
        </div>
      )}

      {missedSessions.length > 0 && (
        <div className="rounded-2xl p-3.5" style={{ background: "linear-gradient(120deg, #f59e0b22, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #f59e0b45 inset" }}>
          <div className="flex items-start gap-2.5">
            <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              {missedSessions[0]?.longGap ? (
                <span className="text-[12px] text-amber-200">לא נפתח כאן כבר {missedSessions[0].longGap} שבועות - התחלנו לך שבוע נקי, בלי לחץ. בוא נחזור בהדרגה.</span>
              ) : (
                <>
                  <span className="text-[12px] text-amber-200 font-bold">השבוע שעבר הסתיים עם {missedSessions.length} אימונים שלא סומנו כבוצעו</span>
                  <div className="text-[11px] text-amber-300/70 mt-1">{missedSessions.slice(0, 3).map((m) => m.title).join(" · ")}{missedSessions.length > 3 ? ` ועוד ${missedSessions.length - 3}` : ""}</div>
                </>
              )}
            </div>
            <button aria-label="סגור" onClick={() => setMissedSessions([])} className="text-amber-400/60 shrink-0"><X size={14} /></button>
          </div>
        </div>
      )}

      {withinWeekMissed.length > 0 && !withinWeekMissedDismissed && (
        <div className="rounded-2xl p-3.5" style={{ background: "linear-gradient(120deg, #ef444422, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #ef444445 inset" }}>
          <div className="flex items-start gap-2.5 mb-2.5">
            <Flame size={16} className="text-red-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <span className="text-[12px] text-red-200 font-bold">פיגרת {withinWeekMissed.length > 1 ? `ב-${withinWeekMissed.length} אימונים` : "ביום אחד"} השבוע</span>
              <div className="text-[11px] text-red-300/70 mt-0.5">{withinWeekMissed.map((m) => `${m.day}: ${m.title}`).join(" · ")}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={reorganizeMissedDays} className="flex-1 rounded-xl py-2 text-[12px] font-black text-black bg-red-400 flex items-center justify-center gap-1.5">
              <RefreshCw size={12} /> סדר לי מחדש
            </button>
            <button onClick={() => setWithinWeekMissedDismissed(true)} className="rounded-xl py-2 px-3 text-[12px] font-bold text-red-300/70 border border-red-500/30">לא עכשיו</button>
          </div>
        </div>
      )}

      {daysSinceActivity !== null && daysSinceActivity >= 3 && (
        <div className="rounded-2xl p-3.5 flex items-center gap-2.5" style={{ background: "linear-gradient(120deg, #f59e0b22, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #f59e0b45 inset" }}>
          <AlertTriangle size={16} className="text-amber-400 shrink-0" />
          <span className="text-[12px] text-amber-200 flex-1">לא סימנת פעילות כבר {daysSinceActivity} ימים - חוזרים למסלול?</span>
        </div>
      )}

      <div className="relative rounded-3xl overflow-hidden p-5 tech-grid" style={{ background: "radial-gradient(ellipse 130% 90% at 25% -15%, #10b98130, transparent 65%), var(--card-base)", boxShadow: "0 0 0 1.5px #10b98140 inset", animation: "pathHueShift 12s ease-in-out infinite" }}>
        <div className="absolute -right-8 -top-10 w-40 h-40 rounded-full blur-3xl opacity-25 pointer-events-none" style={{ backgroundColor: "#10b981", animation: "heroPulse 4s ease-in-out infinite" }} />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="absolute rounded-full bg-emerald-300" style={{ width: 2, height: 2, left: `${(i * 31 + 12) % 90}%`, top: `${(i * 23 + 8) % 70}%`, opacity: 0.35, animation: `pathDust ${5 + (i % 4)}s ease-in-out ${i * 0.35}s infinite` }} />
          ))}
        </div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)", animation: "pathShimmer 4s ease-in-out 0.5s infinite" }} />
        </div>
        <style>{`
          @keyframes heroPulse { 0%, 100% { transform: scale(1); opacity: 0.3; } 50% { transform: scale(1.25); opacity: 0.45; } }
          @keyframes pathDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(6px,-10px); opacity: 0.6; } }
          @keyframes pathShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
          @keyframes pathFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes pathHueShift { 0%, 100% { filter: hue-rotate(0deg); } 50% { filter: hue-rotate(8deg); } }
          @keyframes confettiPop { 0% { transform: scale(0) rotate(0deg); opacity: 1; } 100% { transform: scale(1.4) rotate(180deg) translateY(-16px); opacity: 0; } }
          @keyframes tabPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.15); } }
        `}</style>
        <div className="relative flex items-center gap-3">
          <div className="relative w-12 h-12 shrink-0">
            <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
              <circle cx="24" cy="24" r="21" fill="none" stroke="#00000040" strokeWidth="3" />
              <circle cx="24" cy="24" r="21" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray={`${(readinessScore / 100) * 132} 132`} strokeLinecap="round" style={{ transition: "stroke-dasharray 1s ease-out" }} />
            </svg>
            <div className="absolute inset-0 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/50 flex items-center justify-center glow-pulse m-1.5" style={glowVars("#10b981")}>
              <Crosshair size={18} className="text-emerald-400" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-lg font-black text-zinc-50 truncate">{plan.title}</div>
            <div className="text-[12px] text-zinc-500">ליעד {plan.unitName} · מוכנות {readinessScore}%</div>
          </div>
          {consistencyWeeks > 0 && (
            <span className="rounded-full bg-emerald-500/15 text-emerald-400 text-[11px] font-black px-2.5 py-1 shrink-0 flex items-center gap-1">
              <Flame size={11} fill="#10b981" /> {consistencyWeeks} שבועות
            </span>
          )}
        </div>
        <div className="relative mt-4">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-zinc-400 font-semibold">השבוע הזה</span>
            <span className="text-emerald-400 font-black">{weekStats.addedCount}/{weekStats.total} ביומן</span>
          </div>
          <div className="h-1.5 rounded-full bg-black/40 overflow-hidden">
            <div className="h-full rounded-full bg-emerald-500 transition-all duration-700" style={{ width: `${weekStats.total ? (weekStats.addedCount / weekStats.total) * 100 : 0}%`, boxShadow: "0 0 8px #10b981" }} />
          </div>
        </div>
        {/* Path trail - weeks completed leading toward the target */}
        {weekHistory.length > 0 && (
          <div className="relative flex items-center gap-1 mt-3.5">
            {weekHistory.map((w, i) => (
              <React.Fragment key={i}>
                <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" style={{ boxShadow: "0 0 4px #10b981" }} />
                {i < weekHistory.length - 1 && <div className="flex-1 h-px bg-emerald-500/30" />}
              </React.Fragment>
            ))}
            <div className="flex-1 h-px bg-dashed border-t border-dashed border-zinc-700" />
            <Shield size={13} className="text-emerald-400 shrink-0" />
          </div>
        )}
      </div>

      {nextSession && pathView !== "plan" && (
        <button onClick={() => { setPathView("plan"); selectDay(WEEK_DAYS_HE.indexOf(nextSession.day)); }} className="w-full text-right rounded-2xl p-3.5 flex items-center gap-3" style={{ background: "linear-gradient(120deg, #10b98122, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #10b98145 inset" }}>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
            <Zap size={16} className="text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-bold text-emerald-500/70 uppercase">מה עכשיו</div>
            <div className="text-[13px] font-black text-zinc-100">{nextSession.session.title} · יום {nextSession.day}</div>
          </div>
          <ChevronLeft size={15} className="text-emerald-500/60 shrink-0" />
        </button>
      )}

      {pathView === "fitness" && (
        <div className="-mx-4">
          <FitnessTab userId={userId} showToast={showToast} goToHome={() => setPathView("plan")} />
        </div>
      )}



      {pathView === "plan" && (
      <div className="space-y-3 fx-stagger" onTouchStart={onPlanTouchStart} onTouchEnd={onPlanTouchEnd}>
      <div {...fxTilt(5)} className="relative rounded-2xl overflow-hidden p-3.5" style={{ ...fxTiltStyle, background: `linear-gradient(120deg, ${gibushHexPath}22, transparent 75%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${gibushHexPath}45 inset` }}>
        <FxFrame hex={gibushHexPath} hex2="#a855f7" radius="1rem" />
        <HudCorners hex={gibushHexPath} corners={2} inset={8} />
        <FxSpot radius="1rem" />
        <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full blur-3xl opacity-25 pointer-events-none" style={{ backgroundColor: gibushHexPath }} />
        <div className="relative flex items-center gap-2.5">
          {gibushKey && daysToGibush != null ? (
            <FxRing size={40} stroke={3} pct={Math.max(4, 100 - Math.min(100, daysToGibush))} hex={gibushHexPath}>
              <Target size={16} style={{ color: gibushHexPath }} />
            </FxRing>
          ) : (
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${gibushHexPath}22`, boxShadow: `0 0 0 1.5px ${gibushHexPath}55 inset` }}>
              <Target size={18} style={{ color: gibushHexPath }} />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-black uppercase" style={{ color: gibushHexPath }}>מועד הגיבוש{profile?.gibushType ? ` · ${profile.gibushType}` : ""}</div>
            {gibushKey ? (
              <div className="text-[14px] font-black text-zinc-100">
                {new Date(`${gibushKey}T00:00:00`).toLocaleDateString("he-IL", { weekday: "long", day: "numeric", month: "long" })}
              </div>
            ) : (
              <div className="text-[13px] font-bold text-zinc-400">עדיין לא נקבע מועד גיבוש</div>
            )}
          </div>
          {gibushKey && (
            <span className="text-[11px] font-black rounded-full px-2.5 py-1 shrink-0 tabular-nums" style={{ backgroundColor: `${gibushHexPath}22`, color: gibushHexPath, "--gc": `${gibushHexPath}99`, animation: daysToGibush <= 3 && daysToGibush >= 0 ? "fxGlow 1.6s ease-in-out infinite" : undefined }}>
              {daysToGibush > 1 ? `עוד ${daysToGibush} ימים` : daysToGibush === 1 ? "מחר!" : daysToGibush === 0 ? "היום!" : "עבר"}
            </span>
          )}
          {gibushKey && !editingGibush && (
            <button aria-label="ערוך" onClick={() => { setGibushDraft(gibushKey); setEditingGibush(true); }} className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-zinc-400 shrink-0"><Edit2 size={13} /></button>
          )}
        </div>
        {(editingGibush || !gibushKey) && (
          <div className="relative flex items-center gap-2 mt-3">
            <input type="date" value={gibushDraft} onChange={(e) => setGibushDraft(e.target.value)} className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-base text-zinc-100" />
            <button onClick={saveGibushDate} disabled={savingGibush || !gibushDraft} className="rounded-lg px-4 py-2 text-[13px] font-black text-black disabled:opacity-40" style={{ backgroundColor: gibushHexPath }}>{savingGibush ? "שומר..." : "קבע"}</button>
            {editingGibush && <button aria-label="סגור" onClick={() => setEditingGibush(false)} className="text-zinc-500"><X size={16} /></button>}
          </div>
        )}
        {gibushKey && gibushDayIdx < 0 && daysToGibush > 0 && (
          <div className="relative text-[10.5px] text-zinc-500 mt-2">הגיבוש לא בשבוע הנוכחי, הוא יסומן בלוז ביום המתאים כשיגיע השבוע שלו</div>
        )}
        {gibushKey && daysToGibush != null && daysToGibush >= 0 && daysToGibush <= 14 && (
          <div className="relative mt-3 rounded-xl bg-black/30 p-2.5 flex items-center gap-2">
            <Flame size={13} className="text-red-400 shrink-0" style={{ animation: "flameFlicker 1.2s ease-in-out infinite" }} />
            <span className="text-[11.5px] font-bold text-red-200">
              {daysToGibush === 0 ? "היום זה קורה - כל אימון מכאן היה שווה את זה" : daysToGibush <= 3 ? `נשארו ${daysToGibush} ימים - כל אימון עכשיו נספר כפול` : `${daysToGibush} ימים לגיבוש - הישארות על המסלול היא ההבדל`}
            </span>
          </div>
        )}
      </div>

      {postWorkoutMsg && (
        <div className="rounded-2xl p-3 flex items-center gap-2 text-center justify-center" style={{ background: "linear-gradient(120deg, #10b98122, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #10b98145 inset", animation: "vlFadeUp 0.3s ease-out both" }}>
          <Trophy size={14} className="text-emerald-400" />
          <span className="text-[12px] font-bold text-emerald-200">{postWorkoutMsg}</span>
        </div>
      )}

      {reorgJustApplied && lastReorgSnapshot && (
        <button onClick={undoReorganize} className="w-full text-[11px] font-bold text-zinc-500 underline text-center">בטל סידור מחדש</button>
      )}

      {snoozedToast && (
        <div className="rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-zinc-400" style={{ background: "var(--card-base-alt)" }}>
          <Clock size={12} className="text-amber-400" /> {`"${snoozedToast}" הועבר למחר`}
        </div>
      )}

      <div className="rounded-2xl p-3.5" style={{ background: "var(--card-base-alt)", boxShadow: "0 0 0 1.5px #3f3f4660 inset" }}>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] font-black text-zinc-400 flex items-center gap-1.5"><Edit2 size={11} /> כוונת השבוע</span>
          {!editingIntention && <button onClick={() => { setIntentionDraft(weeklyIntention); setEditingIntention(true); }} className="text-[11px] font-bold text-emerald-400">{weeklyIntention ? "ערוך" : "הוסף"}</button>}
        </div>
        {editingIntention ? (
          <div className="flex items-center gap-1.5 mt-1.5">
            <input autoFocus value={intentionDraft} onChange={(e) => setIntentionDraft(e.target.value)} placeholder="למה השבוע הזה חשוב לך?" maxLength={80} className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-2.5 py-1.5 text-[13px] text-zinc-100" onKeyDown={(e) => e.key === "Enter" && saveWeeklyIntention()} />
            <button aria-label="אישור" onClick={saveWeeklyIntention} className="text-emerald-400 shrink-0"><Check size={16} /></button>
          </div>
        ) : (
          <div className="text-[13px] text-zinc-200 font-semibold mt-0.5">{weeklyIntention || "עדיין לא קבעת כוונה לשבוע הזה"}</div>
        )}
      </div>

      <div className="rounded-2xl p-3.5" style={{ background: "var(--card-base-alt)", boxShadow: "0 0 0 1.5px #3f3f4660 inset" }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-black text-zinc-400">30 הימים האחרונים</span>
          <span className="text-[11px] font-bold text-emerald-400">רצף: {logStreak} {bestLogStreak > logStreak ? `· שיא: ${bestLogStreak}` : ""}</span>
        </div>
        <div className="grid grid-cols-10 gap-1">
          {last30.map((d) => (
            <div key={d.key} className="aspect-square rounded-[3px]" style={{ backgroundColor: d.has ? "#10b981" : "#27272a", boxShadow: d.has ? "0 0 4px #10b98180" : "none" }} title={d.key} />
          ))}
        </div>
      </div>

      {!committedToday && (plan?.weeklyPlan?.[new Date().getDay()]?.sessions || []).length > 0 && !completedKeys[`${new Date().getDay()}_0`] && (
        <button onClick={commitToday} className="w-full rounded-2xl py-3 font-black text-[13px] text-black bg-gradient-to-l from-emerald-400 to-emerald-500 flex items-center justify-center gap-1.5">
          <Zap size={14} /> אני מתחיל עכשיו
        </button>
      )}

      <div className="flex items-center gap-1.5 flex-wrap">
        <button onClick={markAllDoneToday} className="text-[11px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2.5 py-1.5 flex items-center gap-1"><Check size={11} /> סמן הכל היום</button>
        <button onClick={copyTodayWorkout} className="text-[11px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2.5 py-1.5 flex items-center gap-1"><Copy size={11} /> העתק היום</button>
        <button onClick={exportWeekToICS} className="text-[11px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2.5 py-1.5 flex items-center gap-1"><CalendarDays size={11} /> ליומן</button>
        <button onClick={printWeek} className="text-[11px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2.5 py-1.5 flex items-center gap-1"><Send size={11} /> הדפס</button>
        <div className="mr-auto flex items-center gap-1">
          <button onClick={() => { const v = Math.max(0.85, pathFontScale - 0.1); setPathFontScale(v); try { localStorage.setItem("sayert_path_font_scale", String(v)); } catch (e) {} }} className="w-7 h-7 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 text-[11px] font-bold">א-</button>
          <button onClick={() => { const v = Math.min(1.3, pathFontScale + 0.1); setPathFontScale(v); try { localStorage.setItem("sayert_path_font_scale", String(v)); } catch (e) {} }} className="w-7 h-7 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 text-[13px] font-bold">א+</button>
        </div>
      </div>

      {/* Weekly plan */}
      <div className="space-y-2.5">
        {swappingSession && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setSwappingSession(null)}>
            <div className="w-full sm:max-w-xs bg-zinc-950 border border-amber-500/30 rounded-3xl p-5 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0"><RefreshCw size={16} className="text-amber-400" /></div>
                <div className="flex-1">
                  <div className="text-[10px] font-black uppercase text-amber-400">שינוי אימון</div>
                  <div className="text-[13px] font-black text-zinc-100">{swappingSession.session.title}</div>
                </div>
                <button aria-label="סגור" onClick={() => setSwappingSession(null)} className="w-7 h-7 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500"><X size={14} /></button>
              </div>

              <div className="text-[11px] font-bold text-zinc-500 mb-1.5">למה אתה רוצה לשנות?</div>
              <textarea value={swapReason} onChange={(e) => setSwapReason(e.target.value)} placeholder="לדוגמה: כואב לי הברך, אין לי זמן היום, רוצה להתמקד בסבולת..." rows={2} className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-[13px] text-zinc-100 placeholder-zinc-600 resize-none mb-3" />

              <div className="text-[11px] font-bold text-zinc-500 mb-1.5">להחליף באימון מהמאגר:</div>
              {(() => {
                const swapCats = [...new Map(bankWorkouts.map((w) => [w.catId, w])).values()];
                const activeCat = swapCat || swappingSession.session.categoryId || swapCats[0]?.catId;
                const swapList = bankWorkouts.filter((w) => w.catId === activeCat && w.id !== swappingSession.session.contentId);
                return (
                  <>
                    <div className="flex gap-1.5 overflow-x-auto pb-1.5 mb-1.5" style={{ scrollbarWidth: "none" }}>
                      {swapCats.map((c) => (
                        <button key={c.catId} onClick={() => { setSwapCat(c.catId); setSwapTarget(null); setSwapVerdict(null); }} className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold border transition" style={activeCat === c.catId ? { backgroundColor: "#f59e0b20", borderColor: "#f59e0b", color: "#f59e0b" } : { borderColor: "#3f3f46", color: "#71717a" }}>{c.catTitle}</button>
                      ))}
                    </div>
                    <div className="max-h-44 overflow-y-auto space-y-1 mb-3">
                      {swapList.length === 0 && <div className="text-[11px] text-zinc-600 py-2 text-center">אין עוד אימונים בקטגוריה הזו</div>}
                      {swapList.map((w) => (
                        <button key={w.id} onClick={() => { setSwapTarget(w.id); setSwapVerdict(null); }} className="w-full text-right rounded-lg px-3 py-2 text-[12px] font-bold transition" style={swapTarget === w.id ? { backgroundColor: "#f59e0b25", color: "#f59e0b", boxShadow: "0 0 0 1.5px #f59e0b60 inset" } : { backgroundColor: "#18181b", color: "#a1a1aa" }}>{w.title}</button>
                      ))}
                    </div>
                  </>
                );
              })()}

              {swapTarget && !swapVerdict && (
                <button onClick={getSwapVerdict} disabled={loadingSwapVerdict} className="w-full rounded-xl py-2.5 font-bold text-[13px] text-violet-400 bg-violet-500/10 flex items-center justify-center gap-1.5 mb-3 disabled:opacity-50">
                  {loadingSwapVerdict ? <Loader2 size={13} className="animate-spin" /> : <Bot size={13} />} {loadingSwapVerdict ? "ה-AI בודק..." : "מה ה-AI חושב על זה?"}
                </button>
              )}

              {swapVerdict && (
                <div className="rounded-xl p-3 mb-3" style={{ background: "linear-gradient(120deg, #a855f718, transparent 75%)", boxShadow: "0 0 0 1.5px #a855f740 inset" }}>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <div className="relative w-9 h-9 shrink-0">
                      <svg viewBox="0 0 36 36" className="-rotate-90">
                        <circle cx="18" cy="18" r="15" fill="none" stroke="#27272a" strokeWidth="3" />
                        <circle cx="18" cy="18" r="15" fill="none" stroke={swapVerdict.score >= 7 ? "#10b981" : swapVerdict.score >= 4 ? "#f59e0b" : "#ef4444"} strokeWidth="3" strokeDasharray={`${(swapVerdict.score / 10) * 94} 94`} strokeLinecap="round" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-[11px] font-black text-white">{swapVerdict.score}</div>
                    </div>
                    <div className="text-[11px] font-bold text-violet-300">כדאיות ההחלפה מול שאר השבוע</div>
                  </div>
                  <div className="text-[12px] text-zinc-300 leading-relaxed">{swapVerdict.note}</div>
                </div>
              )}

              <div className="flex gap-2">
                <button onClick={() => setSwappingSession(null)} className="flex-1 rounded-xl py-2.5 font-bold text-zinc-400 bg-zinc-900">ביטול</button>
                <button onClick={confirmSwap} disabled={!swapTarget} className="flex-1 rounded-xl py-2.5 font-black text-black bg-amber-500 disabled:opacity-40">בצע החלפה</button>
              </div>
            </div>
          </div>
        )}

        {viewingSessionContent && (() => {
          const { session: vSession, dim: vDim, hex: vHex } = viewingSessionContent;
          const bankItem = TRAINING_BANK.find((b) => b.title === vSession.category);
          const VIcon = bankItem?.icon || Dumbbell;
          const linked = (trainingContent || []).find((t) => t.id === vSession.contentId) || (trainingContent || []).find((t) => t.title === vSession.title) || null;
          return (
            <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-4" onClick={() => setViewingSessionContent(null)}>
              <style>{`
                @keyframes vsFadeScale { from { opacity: 0; transform: scale(0.94) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
                @keyframes vsConicSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                @keyframes vsDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(5px,-8px); opacity: 0.6; } }
                @keyframes vsShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
                @keyframes vsItemFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes vsCornerPulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.7; } }
                @keyframes vsTextGlow { 0%, 100% { text-shadow: 0 0 6px var(--vg, transparent); } 50% { text-shadow: 0 0 14px var(--vg, transparent); } }
                @keyframes vsUnderline { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
              `}</style>
              <div
                className="relative w-full sm:max-w-xs max-h-[85vh] overflow-y-auto rounded-3xl overflow-hidden"
                style={{ background: `radial-gradient(ellipse 130% 80% at 30% -10%, ${vHex}25, transparent 65%), #0a0a0a`, boxShadow: `0 0 0 2px ${vHex}50, 0 20px 60px -10px ${vHex}40`, animation: "vsFadeScale 0.3s cubic-bezier(0.16,1,0.3,1)" }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Watermark icon */}
                <VIcon size={160} className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.05]" style={{ color: vHex }} />
                {/* Floating dust */}
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="absolute w-1 h-1 rounded-full pointer-events-none" style={{ backgroundColor: vHex, left: `${20 + i * 20}%`, top: `${10 + (i % 2) * 15}%`, animation: `vsDust ${4 + i}s ease-in-out ${i * 0.3}s infinite` }} />
                ))}
                {/* Corner brackets */}
                {[["top-3 right-3", "border-t-2 border-r-2"], ["top-3 left-3", "border-t-2 border-l-2"]].map(([pos, border], i) => (
                  <div key={i} className={`absolute ${pos} w-4 h-4 ${border} pointer-events-none z-10`} style={{ borderColor: `${vHex}60`, animation: `vsCornerPulse 3s ease-in-out ${i * 0.4}s infinite` }} />
                ))}

                <button aria-label="סגור" onClick={() => setViewingSessionContent(null)} className="absolute top-3 left-3 z-20 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center">
                  <X size={15} className="text-zinc-400" />
                </button>

                <div className="relative p-5 flex flex-col items-center text-center">
                  <div className="relative w-16 h-16 mb-3">
                    <div className="absolute -inset-1.5 rounded-2xl opacity-50" style={{ background: `conic-gradient(from 0deg, ${vHex}, transparent 35%, transparent 65%, ${vHex})`, animation: "vsConicSpin 6s linear infinite" }} />
                    <div className="absolute inset-0 rounded-2xl bg-black border-2 flex items-center justify-center" style={{ borderColor: vHex, boxShadow: `0 0 16px 2px ${vHex}50` }}>
                      <VIcon size={26} style={{ color: vHex }} />
                    </div>
                  </div>
                  <div className="text-lg font-black text-zinc-100">{vSession.title}</div>
                  <div className="text-[12px] font-bold mt-1" style={{ color: vHex, "--vg": `${vHex}80`, animation: "vsTextGlow 3s ease-in-out infinite" }}>{vDim?.label || vSession.category}</div>
                  <div className="w-10 h-0.5 rounded-full mt-2" style={{ backgroundImage: `linear-gradient(90deg, transparent, ${vHex}, transparent)`, backgroundSize: "200% auto", animation: "vsUnderline 3s ease-in-out infinite" }} />
                </div>

                <div className="relative px-4 pb-5">
                  {!linked ? (
                    <div className="rounded-2xl bg-zinc-900/60 p-4 text-center text-[13px] text-zinc-500">
                      האימון הזה לא נמצא יותר במאגר.
                    </div>
                  ) : (
                    <div className="relative rounded-2xl overflow-hidden p-3" style={{ background: `linear-gradient(120deg, ${vHex}18, transparent 70%), rgba(0,0,0,0.3)`, boxShadow: `0 0 0 1.5px ${vHex}35 inset`, animation: "vsItemFadeUp 0.3s ease-out both" }}>
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute inset-y-0 w-1/4" style={{ background: `linear-gradient(90deg, transparent, ${vHex}15, transparent)`, animation: "vsShimmer 4s ease-in-out infinite" }} />
                      </div>
                      <div className="relative">
                        <WorkoutTable body={linked.body} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        <GlowButton tone="ghost" icon={requestingNextWeek ? Loader2 : ChevronLeft} className="w-full" disabled={requestingNextWeek} onClick={requestNextWeek}>
          {requestingNextWeek ? "בונה שבוע חדש..." : "בנה לי את השבוע הבא"}
        </GlowButton>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={duplicateLastWeek} disabled={duplicatingWeek} className="rounded-xl py-2.5 text-[12px] font-bold text-zinc-400 border border-zinc-800 flex items-center justify-center gap-1.5">
            {duplicatingWeek ? <Loader2 size={13} className="animate-spin" /> : <Copy size={13} />} שכפל שבוע זה
          </button>
          <button onClick={sharePlan} className="rounded-xl py-2.5 text-[12px] font-bold text-zinc-400 border border-zinc-800 flex items-center justify-center gap-1.5">
            {copiedShare ? <Check size={13} className="text-emerald-400" /> : <Send size={13} />} {copiedShare ? "הועתק" : "שתף מסלול"}
          </button>
        </div>
      </div>
      </div>
      )}

      {pathView === "chat" && (!athleteProfile || showInterview ? (
      <>
        <style>{`@keyframes ivFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        {!showInterview ? (
          <div className="relative rounded-3xl overflow-hidden p-6 flex flex-col items-center text-center" style={{ background: "linear-gradient(160deg, #a855f725, transparent 65%), var(--card-base)", boxShadow: "0 0 0 1.5px #a855f750 inset" }}>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-52 h-52 rounded-full blur-3xl opacity-25 bg-violet-500 pointer-events-none" />
            <div className="relative w-16 h-16 rounded-2xl bg-violet-500/15 border-2 border-violet-500/50 flex items-center justify-center mb-4">
              <Bot size={28} className="text-violet-400" />
            </div>
            <div className="relative text-lg font-black text-zinc-100 mb-2">בואו נכיר לפני שמתחילים</div>
            <div className="relative text-[13px] text-zinc-400 mb-5 max-w-xs leading-relaxed">
              כמה שאלות קצרות כדי שהיועץ ידע להתאים לך משוב מדויק, מבוסס על הערכים האמיתיים של {profile?.targetUnitName || "היעד שלך"} - לא עצות כלליות.
            </div>
            <GlowButton tone="ghost" icon={ChevronLeft} className="w-full max-w-xs" onClick={() => setShowInterview(true)}>
              בואו נתחיל
            </GlowButton>
          </div>
        ) : (
          <div className="space-y-3">
            <Card className="p-4">
              <SectionTitle icon={User}>קצת עליך</SectionTitle>
              <div className="space-y-2.5">
                <input value={ivName} onChange={(e) => setIvName(e.target.value)} placeholder="שם" className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600" />
                <input type="number" value={ivAge} onChange={(e) => setIvAge(e.target.value)} placeholder="גיל" className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600" />
                <input value={ivDuration} onChange={(e) => setIvDuration(e.target.value)} placeholder="כמה זמן אתה כבר מתאמן? (למשל: חצי שנה)" className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600" />
              </div>
            </Card>
            <Card className="p-4">
              <SectionTitle icon={GaugeIcon} tone="amber">איך אתה מדרג את עצמך?</SectionTitle>
              <div className="space-y-3">
                <div>
                  <div className="text-[12px] text-zinc-500 font-semibold mb-1.5">רמת כושר</div>
                  <div className="flex gap-1.5 flex-wrap">
                    {["נמוכה", "בינונית", "גבוהה", "כושר שיא"].map((v) => (
                      <button key={v} onClick={() => setIvFitness(v)} className={`rounded-full px-3 py-1.5 text-[12px] font-bold border transition ${ivFitness === v ? "bg-amber-500/15 border-amber-500 text-amber-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>{v}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[12px] text-zinc-500 font-semibold mb-1.5">הערכים שלי כבן אדם</div>
                  <div className="flex gap-1.5 flex-wrap">
                    {["נמוכים", "בינוניים", "גבוהים"].map((v) => (
                      <button key={v} onClick={() => setIvValues(v)} className={`rounded-full px-3 py-1.5 text-[12px] font-bold border transition ${ivValues === v ? "bg-emerald-500/15 border-emerald-500 text-emerald-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>{v}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[12px] text-zinc-500 font-semibold mb-1.5">יתרונות שכליים</div>
                  <div className="flex gap-1.5 flex-wrap">
                    {["נמוכים", "בינוניים", "מעולים"].map((v) => (
                      <button key={v} onClick={() => setIvMental(v)} className={`rounded-full px-3 py-1.5 text-[12px] font-bold border transition ${ivMental === v ? "bg-sky-500/15 border-sky-500 text-sky-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>{v}</button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <SectionTitle icon={Star} tone="red">היתרונות שלי</SectionTitle>
              <div className="space-y-2">
                {ivStrengths.map((s, i) => (
                  <input key={i} value={s} onChange={(e) => updateStrength(i, e.target.value)} placeholder={`יתרון ${i + 1}`} className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600" />
                ))}
                {ivStrengths.length < 6 && (
                  <button onClick={addStrengthField} className="text-[12px] font-bold text-emerald-400 flex items-center gap-1"><Plus size={13} /> הוסף יתרון</button>
                )}
              </div>
            </Card>
            {profile?.targetUnitName && getUnitValues(profile.targetUnit) && (
              <div className="rounded-2xl p-3.5" style={{ background: "linear-gradient(120deg, #a855f718, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #a855f740 inset" }}>
                <div className="text-[11px] font-black text-violet-400 mb-1.5">מה {profile.targetUnitName} מחפשת</div>
                <div className="flex flex-wrap gap-1">
                  {getUnitValues(profile.targetUnit).traits.slice(0, 4).map((t) => (
                    <span key={t} className="text-[10px] font-bold rounded-full px-2 py-0.5 bg-violet-500/15 text-violet-300">{t.split(" - ")[0]}</span>
                  ))}
                </div>
              </div>
            )}
            <GlowButton tone="emerald" icon={savingInterview ? Loader2 : Check} className="w-full" disabled={savingInterview} onClick={submitInterview}>
              {savingInterview ? "שומר..." : "סיימתי, בואו נתחיל"}
            </GlowButton>
          </div>
        )}
      </>
      ) : (
      <>

      {pathChatSubView === "feedback" && (
      <>
      <Card className="p-4 relative overflow-hidden border-none" style={{ background: "linear-gradient(140deg, #10b98118, transparent 70%), var(--card-base)", boxShadow: "0 0 0 1px #10b98130 inset" }}>
        <style>{`@keyframes pendingFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full blur-3xl opacity-15 bg-emerald-500 pointer-events-none" />
        <div className="relative flex items-center gap-2.5 mb-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <ClipboardCheck size={16} className="text-emerald-400" />
          </div>
          <div>
            <div className="text-[15px] font-black text-zinc-100">אימונים אחרונים</div>
            <div className="text-[11px] text-emerald-500/70 font-semibold">שימור ושיפור</div>
          </div>
          {pastTrainings.length > 0 && (
            <span className="mr-auto rounded-full bg-emerald-500/15 text-emerald-400 text-[11px] font-black px-2 py-0.5">{pastTrainings.length}</span>
          )}
        </div>
        {pastTrainings.length === 0 ? (
          <div className="relative flex flex-col items-center text-center py-6">
            <div className="w-11 h-11 rounded-2xl bg-zinc-900 flex items-center justify-center mb-2">
              <Check size={18} className="text-zinc-700" />
            </div>
            <div className="text-[13px] font-bold text-zinc-500">אין כרגע אימונים חדשים למשוב</div>
            <div className="text-[11px] text-zinc-700 mt-0.5">תראו כאן אימונים ברגע שיסתיימו</div>
          </div>
        ) : (
          <div className="relative space-y-2">
            {pastTrainings.map((t, i) => (
              <button
                key={t.id}
                onClick={() => openReflection(t)}
                className="w-full flex items-center gap-3 rounded-xl px-3.5 py-3 active:scale-[0.98] transition"
                style={{ background: "var(--card-base-alt)", boxShadow: "0 0 0 1.5px #10b98135 inset", animation: `pendingFadeUp 0.4s ease-out ${i * 0.06}s both` }}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${t.group ? "bg-sky-500/15" : "bg-zinc-800"}`}>
                  {t.group ? <Users size={15} className="text-sky-400" /> : <User size={15} className="text-zinc-400" />}
                </div>
                <div className="flex-1 min-w-0 text-right">
                  <div className="text-sm font-bold text-zinc-100 truncate">{t.title}</div>
                  <div className="text-[11px] text-zinc-600">{t.date}</div>
                </div>
                <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 rounded-full px-2 py-1 shrink-0">ממתין</span>
                <ChevronLeft size={15} className="text-emerald-500/50 shrink-0" />
              </button>
            ))}
          </div>
        )}
      </Card>

      {reflections.length > 0 && (
        <Card className="p-4">
          <SectionTitle icon={Bot} tone="amber">היסטוריית שימור ושיפור</SectionTitle>
          <div className="space-y-2">
            {reflections.map((r) => (
              <ReflectionHistoryRow key={r.id} r={r} isOpen={openReflectionId === r.id} onToggle={() => setOpenReflectionId(openReflectionId === r.id ? null : r.id)} />
            ))}
          </div>
        </Card>
      )}

      {reflectingOn && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm" dir="rtl" onClick={() => setReflectingOn(null)}>
          <div className="w-full sm:max-w-sm bg-zinc-950 border border-zinc-800 rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative p-4 pb-5 overflow-hidden" style={{ background: "radial-gradient(ellipse 130% 100% at 30% -20%, #0ea5e930, transparent 65%), var(--card-base)" }}>
              <div className="absolute -right-8 -top-10 w-36 h-36 rounded-full blur-3xl opacity-25 pointer-events-none" style={{ backgroundColor: "#0ea5e9", animation: "heroPulse 4s ease-in-out infinite" }} />
              <div className="relative flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 border-2 border-sky-500/40 flex items-center justify-center shrink-0 glow-pulse" style={glowVars("#0ea5e9")}>
                    <Bot size={18} className="text-sky-400" />
                  </div>
                  <div>
                    <div className="text-base font-black text-zinc-100">{reflectingOn.title}</div>
                    <div className="text-[11px] text-zinc-500">{reflectingOn.date}</div>
                  </div>
                </div>
                <button aria-label="סגור" onClick={() => setReflectingOn(null)} className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-zinc-500 hover:text-zinc-300 shrink-0"><X size={16} /></button>
              </div>

              {!aiTips && (
                <div className="relative flex items-center gap-1.5">
                  <div className="flex-1 h-1 rounded-full bg-emerald-500/20 overflow-hidden">
                    <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${(([keep1, keep2].filter((s) => s.trim()).length) / 2) * 100}%` }} />
                  </div>
                  <div className="flex-1 h-1 rounded-full bg-amber-500/20 overflow-hidden">
                    <div className="h-full bg-amber-500 transition-all duration-300" style={{ width: `${(([improve1, improve2].filter((s) => s.trim()).length) / 2) * 100}%` }} />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4">
            {!aiTips ? (
              <div className="space-y-3.5">
                <div className="rounded-2xl p-3.5" style={{ background: "linear-gradient(120deg, #10b98118, transparent 70%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #10b98140 inset" }}>
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/20 flex items-center justify-center"><Check size={12} className="text-emerald-400" /></div>
                    <label className="text-[13px] text-emerald-400 font-bold">שני דברים לשימור מהאימון</label>
                  </div>
                  <div className="space-y-2">
                    <input value={keep1} onChange={(e) => setKeep1(e.target.value)} placeholder="דבר ראשון לשימור" className="w-full bg-black/40 border border-emerald-500/20 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
                    <input value={keep2} onChange={(e) => setKeep2(e.target.value)} placeholder="דבר שני לשימור" className="w-full bg-black/40 border border-emerald-500/20 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
                  </div>
                </div>

                <div className="rounded-2xl p-3.5" style={{ background: "linear-gradient(120deg, #f59e0b18, transparent 70%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #f59e0b40 inset" }}>
                  <div className="flex items-center gap-1.5 mb-2.5">
                    <div className="w-6 h-6 rounded-lg bg-amber-500/20 flex items-center justify-center"><TrendingUp size={12} className="text-amber-400" /></div>
                    <label className="text-[13px] text-amber-400 font-bold">שני דברים לשיפור מהאימון</label>
                  </div>
                  <div className="space-y-2">
                    <input value={improve1} onChange={(e) => setImprove1(e.target.value)} placeholder="דבר ראשון לשיפור" className="w-full bg-black/40 border border-amber-500/20 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500/60 transition-all duration-300" />
                    <input value={improve2} onChange={(e) => setImprove2(e.target.value)} placeholder="דבר שני לשיפור" className="w-full bg-black/40 border border-amber-500/20 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500/60 transition-all duration-300" />
                  </div>
                </div>

                <GlowButton tone="emerald" icon={reflectLoading ? Loader2 : Send} className="w-full" disabled={reflectLoading} onClick={submitReflection}>
                  {reflectLoading ? "שולח ל-AI..." : "שלח וקבל טיפים אישיים"}
                </GlowButton>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <div className="text-[13px] text-emerald-400 font-semibold mb-1.5">מה שכתבת לשימור</div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-sm text-zinc-300 space-y-1">
                    <div>• {keep1}</div>
                    <div>• {keep2}</div>
                  </div>
                </div>
                <div>
                  <div className="text-[13px] text-amber-400 font-semibold mb-1.5">מה שכתבת לשיפור</div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-sm text-zinc-300 space-y-1">
                    <div>• {improve1}</div>
                    <div>• {improve2}</div>
                  </div>
                </div>
                <div>
                  <div className="text-[13px] text-sky-400 font-semibold mb-1.5 flex items-center gap-1"><Bot size={12} /> 5 דרכים לעבוד על זה אישית</div>
                  {(() => {
                    const { score, question, body } = parseReflectionReply(aiTips);
                    return (
                      <>
                        {score !== null && (
                          <div className="flex items-center gap-3 mb-3 rounded-xl bg-black/30 p-3">
                            <div className="relative w-12 h-12 shrink-0">
                              <svg viewBox="0 0 48 48" className="-rotate-90">
                                <circle cx="24" cy="24" r="20" fill="none" stroke="#27272a" strokeWidth="4" />
                                <circle cx="24" cy="24" r="20" fill="none" stroke={score >= 7 ? "#10b981" : score >= 4 ? "#f59e0b" : "#ef4444"} strokeWidth="4" strokeDasharray={`${(score / 10) * 126} 126`} strokeLinecap="round" />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center text-[13px] font-black text-white">{score}</div>
                            </div>
                            <div className="flex-1">
                              <div className="text-[12px] font-bold text-zinc-300">ציון איכות המשוב שלך</div>
                              <div className="text-[11px] text-zinc-500">{score >= 7 ? "משוב מפורט ומודע-עצמית" : score >= 4 ? "משוב סביר - אפשר לפרט יותר" : "נסה לפרט יותר בפעם הבאה"}</div>
                            </div>
                          </div>
                        )}
                        <div className="bg-sky-500/[0.06] border border-sky-500/30 rounded-lg p-3 text-base text-zinc-200 leading-relaxed [&>*:last-child]:mb-0">
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => <p className="mb-2">{children}</p>,
                              strong: ({ children }) => <strong className="font-black text-white">{children}</strong>,
                              ul: ({ children }) => <ul className="list-disc pr-4 space-y-1 mb-2">{children}</ul>,
                              ol: ({ children }) => <ol className="list-decimal pr-4 space-y-1 mb-2">{children}</ol>,
                              li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                            }}
                          >
                            {body}
                          </ReactMarkdown>
                        </div>
                        {question && (
                          <div className="mt-2.5 rounded-xl p-3 flex items-start gap-2" style={{ background: "linear-gradient(120deg, #a855f718, transparent 75%)", boxShadow: "0 0 0 1.5px #a855f740 inset" }}>
                            <Bot size={14} className="text-violet-400 shrink-0 mt-0.5" />
                            <div>
                              <div className="text-[10px] font-black uppercase text-violet-400 mb-0.5">שאלה למחשבה</div>
                              <div className="text-[13px] text-zinc-200 font-semibold">{question}</div>
                            </div>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
                <GlowButton tone="ghost" className="w-full" onClick={() => setReflectingOn(null)}>סגור</GlowButton>
              </div>
            )}
            </div>
          </div>
        </div>
      )}
      </>
      )}

      </>
      ))}

      {addingSession && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm" dir="rtl" onClick={() => setAddingSession(null)}>
          <div className="w-full sm:max-w-xs bg-zinc-950 border border-zinc-800 rounded-t-3xl sm:rounded-3xl p-4" onClick={(e) => e.stopPropagation()}>
            <div className="text-base font-black text-zinc-100 mb-3">הוספה ליומן</div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div>
                <label className="text-[12px] text-zinc-500">משעה</label>
                <input type="time" value={addTimes.start} onChange={(e) => setAddTimes((t) => ({ ...t, start: e.target.value }))} className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-2 text-base text-zinc-100 mt-1" />
              </div>
              <div>
                <label className="text-[12px] text-zinc-500">עד שעה</label>
                <input type="time" value={addTimes.end} onChange={(e) => setAddTimes((t) => ({ ...t, end: e.target.value }))} className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-2 text-base text-zinc-100 mt-1" />
              </div>
            </div>
            <GlowButton tone="emerald" icon={Check} className="w-full" disabled={!addTimes.start || !addTimes.end} onClick={confirmAddToCalendar}>אישור</GlowButton>
          </div>
        </div>
      )}

      {nextSession && pathView === "plan" && (
        <button
          onClick={() => { selectDay(WEEK_DAYS_HE.indexOf(nextSession.day)); window.scrollTo?.({ top: 0, behavior: "smooth" }); }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full px-4 py-2.5 shadow-lg active:scale-95 transition"
          style={{ backgroundColor: "#10b981", boxShadow: "0 4px 16px rgba(16,185,129,0.5)" }}
        >
          <Zap size={14} className="text-black" />
          <span className="text-[12px] font-black text-black">מה עכשיו</span>
        </button>
      )}

      {undoToast && (
        <div className="fixed bottom-24 right-4 left-4 z-40 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 bg-zinc-900 border border-zinc-700 shadow-lg">
          <span className="text-[13px] text-zinc-300 font-semibold flex items-center gap-1.5"><Check size={14} className="text-emerald-400" /> סומן כהושלם</span>
          <button onClick={() => undoComplete(undoToast)} className="text-[13px] font-black text-emerald-400">בטל</button>
        </div>
      )}
    </div>
  );
}



/* ============================== HUB VISUAL KIT ("hb*") ============================== */

const HB_CSS = `
@keyframes hbScan { 0% { transform: translateY(-130%); } 100% { transform: translateY(700%); } }
@keyframes hbSpin { to { transform: rotate(360deg); } }
@keyframes hbMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes hbTicker { 0% { transform: translateY(100%); opacity: 0; } 12% { transform: none; opacity: 1; } 88% { transform: none; opacity: 1; } 100% { transform: translateY(-100%); opacity: 0; } }
@keyframes hbShimmer { 0% { transform: translateX(-120%) skewX(-18deg); } 100% { transform: translateX(380%) skewX(-18deg); } }
@keyframes hbPulse { 0%,100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.08); } }
@keyframes hbRise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes hbDraw { from { stroke-dashoffset: var(--len); } to { stroke-dashoffset: var(--to, 0); } }
@keyframes hbBlink { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
@keyframes hbFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
@keyframes hbGrad { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
.hb-reveal { opacity: 0; transform: translateY(18px); transition: opacity .6s ease-out, transform .6s ease-out; }
.hb-reveal.hb-in { opacity: 1; transform: none; }
.hb-marquee:hover .hb-track, .hb-marquee:active .hb-track { animation-play-state: paused !important; }
`;

// Fades its children up the first time they scroll into view.
// ---- Writing effects ----
function Typewriter({ phrases, speed = 55, hold = 1800, className = "" }) {
  const [pi, setPi] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const full = phrases[pi % phrases.length];
    let t;
    if (!del && n < full.length) t = setTimeout(() => setN(n + 1), speed);
    else if (!del) t = setTimeout(() => setDel(true), hold);
    else if (n > 0) t = setTimeout(() => setN(n - 1), speed / 2);
    else { setDel(false); setPi((x) => x + 1); }
    return () => clearTimeout(t);
  }, [n, del, pi, phrases, speed, hold]);
  const full = phrases[pi % phrases.length];
  return <span className={className}>{full.slice(0, n)}<span className="hb-caret" /></span>;
}

// Letters shuffle and lock into place, left to right (decode effect).
function ScrambleText({ text, className = "", style }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    const pool = "אבגדהוזחטיכלמנסעפצקרשת01#$%";
    let f = 0;
    const id = setInterval(() => {
      f++;
      setOut(text.split("").map((ch, i) => (ch === " " || i < f / 2 ? ch : pool[Math.floor(Math.random() * pool.length)])).join(""));
      if (f / 2 >= text.length) { clearInterval(id); setOut(text); }
    }, 38);
    return () => clearInterval(id);
  }, [text]);
  return <span className={className} style={style} aria-label={text}>{out}</span>;
}

const HB_QUOTES = [
  "המאמץ של היום הוא היתרון של הגיבוש.",
  "מי שמופיע כל יום, לא צריך מזל.",
  "קשה זה לא סימן לעצור, זה סימן שאתה מתקדם.",
  "כושר נבנה בשגרה, לא בהתלהבות של יום.",
  "הצוות מחזיק אותך, אבל הרגליים שלך.",
  "אל תחכה לתנאים מושלמים, תתחיל עם מה שיש.",
  "לילה אחד של התמדה שווה שבוע של תכנונים.",
  "הדרך ליחידה עוברת דרך השבוע הזה.",
  "ביטחון בא מהכנה, לא מהצהרות.",
  "עוד חזרה אחת. עוד קילומטר אחד.",
  "מי שמכין את עצמו לקושי, פוגש אותו בראש שקט.",
  "שמור על הקצב, הפיניש בא לבד.",
];

function HubQuote() {
  const q = HB_QUOTES[Math.floor(Date.now() / 86400000) % HB_QUOTES.length];
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= q.length) return;
    const t = setTimeout(() => setN(n + 1), 42);
    return () => clearTimeout(t);
  }, [n, q]);
  return (
    <div className="relative rounded-3xl overflow-hidden p-5" style={{ background: "linear-gradient(150deg, #f59e0b14, #05080a 60%)", boxShadow: "0 0 0 1px #f59e0b30" }}>
      <div className="absolute -top-3 right-3 text-[84px] leading-none font-black pointer-events-none select-none" style={{ color: "#f59e0b22", fontFamily: "Georgia, serif" }}>”</div>
      <div className="relative text-[10px] font-black tracking-[0.25em] text-amber-400/80 mb-2">משפט היום</div>
      <div className="relative text-[19px] leading-snug font-black text-zinc-100 min-h-[3.2rem]" style={{ textShadow: "0 0 18px #f59e0b44" }}>
        {q.slice(0, n)}<span className="hb-caret text-amber-400" />
      </div>
    </div>
  );
}

function HubSkeleton({ rows = 4, hex = "#10b981" }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="rounded-2xl h-28" style={{ background: `linear-gradient(100deg, #0a0a0a 30%, ${hex}22 50%, #0a0a0a 70%)`, backgroundSize: "300% 100%", animation: `hbSkel 1.6s linear ${i * 0.1}s infinite`, boxShadow: `0 0 0 1px ${hex}22 inset` }} />
      ))}
    </div>
  );
}

// Aurora blobs + rising embers behind a hero.
function HubAtmos({ hex = "#10b981", hex2 = "#f59e0b" }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full blur-3xl opacity-30" style={{ backgroundColor: hex, animation: "hbAurora 12s ease-in-out infinite" }} />
      <div className="absolute -left-12 bottom-0 w-44 h-44 rounded-full blur-3xl opacity-20" style={{ backgroundColor: hex2, animation: "hbAurora 15s ease-in-out -5s infinite" }} />
      {Array.from({ length: 9 }).map((_, i) => (
        <span key={i} className="absolute bottom-2 rounded-full" style={{ left: `${8 + i * 10.5}%`, width: 3, height: 3, backgroundColor: i % 2 ? hex : hex2, boxShadow: `0 0 6px ${i % 2 ? hex : hex2}`, "--dx": `${(i % 3 - 1) * 14}px`, animation: `hbEmber ${3.5 + (i % 4)}s ease-out ${i * 0.55}s infinite` }} />
      ))}
    </div>
  );
}


function HubReveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`hb-reveal ${seen ? "hb-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

// Small ring used by the hero stats.
function HubRing({ pct, hex, size = 46, label }) {
  const r = 18, c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 44 44" className="-rotate-90 w-full h-full">
        <circle cx="22" cy="22" r={r} fill="none" stroke="#27272a" strokeWidth="4" />
        <circle cx="22" cy="22" r={r} fill="none" stroke={hex} strokeWidth="4" strokeLinecap="round" strokeDasharray={c} style={{ "--len": c, "--to": c * (1 - pct / 100), strokeDashoffset: c * (1 - pct / 100), animation: "hbDraw 1.3s ease-out", filter: `drop-shadow(0 0 4px ${hex})` }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black" style={{ color: hex }}>{label ?? `${pct}%`}</div>
    </div>
  );
}

function HubHero({ unitCount, articleCount, readPct, gibushType, daysToGibush, gibushHex }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(id); }, []);
  const stats = [
    { n: unitCount, l: "יחידות", hex: "#10b981", icon: Shield },
    { n: articleCount, l: "כתבות", hex: "#f59e0b", icon: Newspaper },
    { n: GIBUSHIM_LIST.length, l: "גיבושים", hex: "#38bdf8", icon: Target },
  ];
  return (
    <div className="relative rounded-3xl overflow-hidden p-5" style={{ background: "radial-gradient(ellipse 120% 90% at 85% -10%, #10b98126, transparent 62%), radial-gradient(ellipse 90% 70% at 0% 110%, #f59e0b1c, transparent 60%), #05080a", boxShadow: "0 0 0 1.5px #10b98135, 0 12px 40px -16px #10b98155" }}>
      <style>{HB_CSS}</style>
      <HubAtmos />
      <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-x-0 h-24 pointer-events-none" style={{ background: "linear-gradient(180deg, transparent, #10b98128, transparent)", animation: "hbScan 6.5s linear infinite", opacity: 0.6 }} />
      <HudCorners hex="#10b981" corners={4} inset={7} />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-black tracking-[0.28em] text-emerald-400/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ animation: "hbBlink 1.6s ease-in-out infinite", boxShadow: "0 0 8px #10b981" }} /> LIVE ARCHIVE
          </div>
          <div onClick={(e) => { const el = e.currentTarget; el.classList.remove("hb-glitch"); void el.offsetWidth; el.classList.add("hb-glitch"); }} className="text-[30px] leading-none font-black mt-1.5 bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#fff,#6ee7b7,#fbbf24,#fff)", backgroundSize: "250% auto", animation: "hbGrad 7s ease-in-out infinite" }}><ScrambleText text="המאגר" /></div>
          <div className="text-[12px] text-zinc-400 mt-1 h-4"><Typewriter phrases={["יחידות, גיבושים וכתבות - הכל במקום אחד", "הכר את היעד שלך לפני שאתה מגיע אליו", "ידע הוא חלק מהכושר"]} /></div>
        </div>
        <div className="relative w-16 h-16 shrink-0">
          <div className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg, #10b981, transparent 30%, transparent 65%, #f59e0b)", opacity: 0.55, animation: "hbSpin 8s linear infinite", WebkitMask: "radial-gradient(circle, transparent 62%, #000 63%)", mask: "radial-gradient(circle, transparent 62%, #000 63%)" }} />
          <div className="absolute inset-[6px] rounded-full flex items-center justify-center bg-black border border-emerald-500/40" style={{ animation: "hbFloat 5s ease-in-out infinite" }}>
            <BookOpen size={22} className="text-emerald-400" />
          </div>
        </div>
      </div>
      <div className="relative grid grid-cols-3 gap-2 mt-4">
        {stats.map((s) => (
          <div key={s.l} className="rounded-2xl p-2.5 text-center relative overflow-hidden" style={{ background: `linear-gradient(170deg, ${s.hex}18, rgba(0,0,0,.55))`, boxShadow: `0 0 0 1px ${s.hex}33` }}>
            <s.icon size={13} className="mx-auto mb-1" style={{ color: s.hex }} />
            <div className="text-[22px] font-black text-white leading-none"><AnimatedNumber value={s.n} /></div>
            <div className="text-[10px] text-zinc-500 font-bold mt-1">{s.l}</div>
            <div className="mt-1.5 h-[3px] rounded-full bg-zinc-800 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${Math.min(100, s.n * 4)}%`, backgroundColor: s.hex, boxShadow: `0 0 8px ${s.hex}`, transition: "width 1.4s ease-out" }} /></div>
          </div>
        ))}
      </div>
      <div className="relative flex items-center gap-3 mt-3">
        {articleCount > 0 && (
          <div className="flex items-center gap-2 rounded-2xl px-2.5 py-1.5 bg-black/50 border border-amber-500/25">
            <HubRing pct={readPct} hex="#f59e0b" size={38} />
            <div className="leading-tight"><div className="text-[11px] font-black text-amber-300">התקדמות קריאה</div><div className="text-[10px] text-zinc-500">בעיתון הטיפים</div></div>
          </div>
        )}
        {daysToGibush != null && daysToGibush >= 0 && (
          <div className="flex-1 flex items-center gap-2 rounded-2xl px-3 py-1.5 border" style={{ background: `${gibushHex}14`, borderColor: `${gibushHex}55` }}>
            <Clock size={15} style={{ color: gibushHex, animation: "hbPulse 2s ease-in-out infinite" }} />
            <div className="leading-tight"><div className="text-[15px] font-black text-white">{daysToGibush} ימים</div><div className="text-[10px] font-bold" style={{ color: gibushHex }}>{gibushType || "לגיבוש"}</div></div>
          </div>
        )}
        <div className="mr-auto text-left text-[10px] text-zinc-600 font-mono leading-tight">
          {now.toLocaleDateString("he-IL", { day: "2-digit", month: "2-digit" })}<br />{now.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>
    </div>
  );
}

// Auto-scrolling strip of every unit pin; tap one to open it, touch to pause.
function HubUnitMarquee({ units, onOpen, targetId }) {
  const list = units.filter((u) => u.image);
  if (list.length === 0) return null;
  const row = [...list, ...list];
  return (
    <div className="hb-marquee relative -mx-4 overflow-hidden py-1" style={{ WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)", maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" }}>
      <div className="hb-track flex gap-3 w-max px-3" style={{ animation: `hbMarquee ${list.length * 2.6}s linear infinite` }}>
        {row.map((u, i) => (
          <button key={`${u.id}-${i}`} aria-label={u.name} onClick={() => onOpen(u)} className="shrink-0 flex flex-col items-center gap-1.5 active:scale-90 transition" style={{ width: 66 }}>
            <span className="relative w-[58px] h-[58px] rounded-full overflow-hidden block" style={{ boxShadow: `0 0 0 2px ${u.id === targetId ? "#fff" : u.hex}, 0 0 14px ${u.hex}88` }}>
              <img src={u.image} alt="" className="w-full h-full object-cover" loading="lazy" />
            </span>
            <span className="text-[10px] font-bold text-zinc-400 truncate w-full text-center">{u.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function HubQuickTiles({ tiles }) {
  return (
    <div className={`grid gap-3 ${tiles.length === 3 ? "grid-cols-2" : "grid-cols-2"}`}>
      {tiles.map((t, i) => (
        <button key={t.id} onClick={t.onClick} {...fxTilt(7)} className={`relative text-right rounded-3xl overflow-hidden active:scale-[0.97] transition ${i === 0 && tiles.length % 2 === 1 ? "col-span-2" : ""}`} style={{ ...fxTiltStyle, minHeight: 118, background: `linear-gradient(155deg, ${t.hex}2e, #07090a 70%)`, boxShadow: `0 0 0 1.5px ${t.hex}55, 0 10px 28px -14px ${t.hex}` }}>
          <FxSpot radius="1.5rem" />
          <div className="absolute -left-8 -top-8 w-32 h-32 rounded-full blur-3xl opacity-35 pointer-events-none" style={{ backgroundColor: t.hex }} />
          <div className="absolute inset-y-0 w-1/4 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent)", animation: `hbShimmer ${4 + i}s ease-in-out ${i * 0.7}s infinite` }} />
          {t.collage && (
            <div className="absolute left-3 bottom-3 flex -space-x-3" dir="ltr">
              {t.collage.slice(0, 4).map((src, k) => <img key={k} src={src} alt="" className="w-9 h-9 rounded-full object-cover border-2 border-black" style={{ zIndex: 4 - k }} />)}
            </div>
          )}
          <div className="relative p-4 flex flex-col h-full justify-between" style={{ minHeight: 118 }}>
            <div className="w-11 h-11 rounded-2xl bg-black/70 flex items-center justify-center" style={{ boxShadow: `0 0 0 1.5px ${t.hex}77, 0 0 16px ${t.hex}55` }}>
              <t.icon size={21} style={{ color: t.hex }} />
            </div>
            <div className="mt-3">
              <div className="text-[16px] font-black text-white">{t.title}</div>
              <div className="text-[11px] font-bold" style={{ color: t.hex }}>{t.sub}</div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

// Headline ticker used in the newspaper masthead - cycles through real article titles.
function HubHeadlineTicker({ titles }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (titles.length < 2) return;
    const id = setInterval(() => setI((x) => (x + 1) % titles.length), 3600);
    return () => clearInterval(id);
  }, [titles.length]);
  if (titles.length === 0) return null;
  return (
    <div className="relative flex items-center gap-2 mt-2.5 rounded-lg overflow-hidden px-2.5 h-7 bg-black/45 border border-amber-500/20">
      <span className="shrink-0 text-[9px] font-black tracking-widest text-black bg-amber-400 rounded px-1.5 py-0.5" style={{ animation: "hbBlink 2s ease-in-out infinite" }}>חדש</span>
      <div className="relative flex-1 h-full overflow-hidden">
        <div key={i} className="absolute inset-0 flex items-center text-[12px] font-bold text-amber-100 truncate" style={{ animation: "hbTicker 3.6s ease-in-out" }}>{titles[i]}</div>
      </div>
    </div>
  );
}

// Floating "back to top" that appears after scrolling the page.
function HubJumpTop({ anchorRef }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const sc = anchorRef.current?.closest(".overflow-y-auto");
    if (!sc) return;
    const on = () => setShow(sc.scrollTop > 500);
    sc.addEventListener("scroll", on, { passive: true });
    return () => sc.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return (
    <button aria-label="חזרה למעלה" onClick={() => anchorRef.current?.closest(".overflow-y-auto")?.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-24 left-4 z-30 w-11 h-11 rounded-full flex items-center justify-center active:scale-90 transition" style={{ background: "linear-gradient(135deg,#10b981,#34d399)", boxShadow: "0 0 22px #10b98188", animation: "hbRise .3s ease-out" }}>
      <ChevronUp size={20} className="text-black" strokeWidth={3} />
    </button>
  );
}


function HubPageHero({ title, sub, hex, icon: Icon, chips = [], images = [] }) {
  return (
    <div className="relative rounded-3xl overflow-hidden p-5 mb-4" style={{ background: `radial-gradient(ellipse 120% 90% at 85% -10%, ${hex}2e, transparent 62%), #05080a`, boxShadow: `0 0 0 1.5px ${hex}40, 0 12px 36px -16px ${hex}` }}>
      <style>{HB_CSS}</style>
      <HubAtmos hex={hex} hex2="#38bdf8" />
      <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-x-0 h-20 pointer-events-none" style={{ background: `linear-gradient(180deg, transparent, ${hex}2a, transparent)`, animation: "hbScan 6s linear infinite", opacity: 0.6 }} />
      <HudCorners hex={hex} corners={4} inset={7} />
      <div className="relative flex items-center gap-3.5">
        <div className="relative w-14 h-14 shrink-0">
          <div className="absolute inset-0 rounded-full" style={{ background: `conic-gradient(from 0deg, ${hex}, transparent 35%, transparent 65%, ${hex})`, opacity: 0.6, animation: "hbSpin 7s linear infinite", WebkitMask: "radial-gradient(circle, transparent 62%, #000 63%)", mask: "radial-gradient(circle, transparent 62%, #000 63%)" }} />
          <div className="absolute inset-[5px] rounded-full bg-black flex items-center justify-center" style={{ boxShadow: `0 0 0 1px ${hex}66`, animation: "hbFloat 5s ease-in-out infinite" }}><Icon size={22} style={{ color: hex }} /></div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[26px] leading-none font-black bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg,#fff,${hex},#fff)`, backgroundSize: "250% auto", animation: "hbGrad 7s ease-in-out infinite" }}><ScrambleText text={title} /></div>
          <div className="text-[12px] text-zinc-500 mt-1.5">{sub}</div>
        </div>
      </div>
      {images.length > 0 && (
        <div className="relative flex -space-x-2.5 mt-3.5" dir="ltr">
          {images.slice(0, 8).map((src, k) => <img key={k} src={src} alt="" className="w-8 h-8 rounded-full object-cover border-2 border-black" style={{ zIndex: 10 - k }} />)}
        </div>
      )}
      {chips.length > 0 && (
        <div className="relative grid gap-2 mt-3.5" style={{ gridTemplateColumns: `repeat(${chips.length}, minmax(0,1fr))` }}>
          {chips.map((c) => (
            <div key={c.l} className="rounded-2xl py-2 text-center" style={{ background: `${hex}14`, boxShadow: `0 0 0 1px ${hex}33` }}>
              <div className="text-[20px] font-black text-white leading-none"><AnimatedNumber value={c.n} /></div>
              <div className="text-[10px] text-zinc-500 font-bold mt-1">{c.l}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function HubTab({ articles, profile, resetSignal, scrollToTop, userId, showToast, isPremium }) {
  const hubRootRef = useRef(null);
  const [view, setView] = useState("main"); // 'main' | 'יחידות' | 'unit_detail' | 'גיבושים' | 'gibush_detail'
  useEffect(() => { if (resetSignal) setView("main"); }, [resetSignal]);
  useEffect(() => { scrollToTop?.(); }, [view]);
  const [pageContent, setPageContent] = useState([]);
  const [loadingPage, setLoadingPage] = useState(false);
  const [unitContent, setUnitContent] = useState(null); // { loading, data } for the currently open unit specifically
  const [openArticle, setOpenArticle] = useState(null);
  const [openUnit, setOpenUnit] = useState(null);
  const [unitFontScale, setUnitFontScale] = useState(1);
  const [showUnitScrollTop, setShowUnitScrollTop] = useState(false);
  const [askingUnitAi, setAskingUnitAi] = useState(false);
  const [unitAiAnswer, setUnitAiAnswer] = useState("");
  async function askAiAboutUnit(unitName, question) {
    setAskingUnitAi(true);
    setUnitAiAnswer("");
    try {
      const sys = `אתה מומחה ביחידות עילית בצה"ל. ענה בקצרה (2-3 משפטים) על שאלה לגבי היחידה "${unitName}".`;
      const reply = await aiChat(sys, question);
      setUnitAiAnswer(reply);
    } catch (e) {
      setUnitAiAnswer("לא הצלחתי לענות כרגע.");
    } finally {
      setAskingUnitAi(false);
    }
  }
  const [openGibush, setOpenGibush] = useState(null);
  const [gibushVersionsName, setGibushVersionsName] = useState(null);
  const [gibushVersionsSort, setGibushVersionsSort] = useState("new"); // 'new' | 'old'
  const [gibushPortalSearch, setGibushPortalSearch] = useState("");
  const [readGibushIds, setReadGibushIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_read_gibushim") || "[]"); } catch (e) { return []; }
  });
  const [openPhase, setOpenPhase] = useState(0);
  const [viewedPhaseIndices, setViewedPhaseIndices] = useState(new Set([0]));
  const [suitCheckList, setSuitCheckList] = useState({});
  const [openYerpa, setOpenYerpa] = useState(null);
  const [articleFilter, setArticleFilter] = useState("הכל");
  const [articleSortMode, setArticleSortMode] = useState("new"); // 'new' | 'unit'
  const [articleSearch, setArticleSearch] = useState("");
  const [readArticleIds, setReadArticleIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_read_articles") || "[]"); } catch (e) { return []; }
  });
  const hubReadPct = articles.length ? Math.round((articles.filter((a) => readArticleIds.includes(a.id)).length / articles.length) * 100) : 0;
  const hubDaysToGibush = profile?.gibushDate ? Math.ceil((new Date(`${profile.gibushDate}T00:00:00`) - new Date(new Date().toDateString())) / 86400000) : null;
  const hubGibushHex = (GIBUSH_TYPE_COLORS[profile?.gibushType] || {}).hex || "#f59e0b";
  const [recentArticleIds, setRecentArticleIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_recent_articles") || "[]"); } catch (e) { return []; }
  });
  function markArticleRead(id) {
    setReadArticleIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try { localStorage.setItem("sayert_read_articles", JSON.stringify(next)); } catch (e) {}
      return next;
    });
    setRecentArticleIds((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, 6);
      try { localStorage.setItem("sayert_recent_articles", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }
  const [unitSearch, setUnitSearch] = useState("");
  const [globalSearch, setGlobalSearch] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Recently-viewed and favorite units persist across sessions via localStorage -
  // lightweight, personal-device convenience that doesn't need a database round-trip.
  const [recentUnitIds, setRecentUnitIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_recent_units") || "[]"); } catch (e) { return []; }
  });
  const [favoriteUnitIds, setFavoriteUnitIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_favorite_units") || "[]"); } catch (e) { return []; }
  });
  function markUnitViewed(unitId) {
    setRecentUnitIds((prev) => {
      const next = [unitId, ...prev.filter((id) => id !== unitId)].slice(0, 6);
      try { localStorage.setItem("sayert_recent_units", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }
  function toggleFavoriteUnit(unitId, e) {
    e?.stopPropagation();
    if (!favoriteUnitIds.includes(unitId)) { const r = e?.currentTarget?.getBoundingClientRect?.(); if (r) fxConfetti(["#fbbf24", "#10b981"], { x: r.left + r.width / 2, y: r.top + r.height / 2, count: 14 }); }
    setFavoriteUnitIds((prev) => {
      const next = prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId];
      try { localStorage.setItem("sayert_favorite_units", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }

  // ---- Tips-article reading experience state (distinct features from values content) ----
  const [articleFontSize, setArticleFontSize] = useState(16);
  const [savedArticleIds, setSavedArticleIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sayert_saved_articles") || "[]"); } catch (e) { return []; }
  });
  const [articleProgress, setArticleProgress] = useState(0);
  const [checkedTips, setCheckedTips] = useState({});
  const [trainingPlanInsight, setTrainingPlanInsight] = useState("");
  const [loadingPlanInsight, setLoadingPlanInsight] = useState(false);

  function toggleSavedArticle(id, e) {
    e?.stopPropagation();
    setSavedArticleIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("sayert_saved_articles", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }
  function toggleTipChecked(idx) {
    setCheckedTips((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }
  async function getTrainingPlanInsight(article) {
    setLoadingPlanInsight(true);
    try {
      const sys = "אתה מאמן כושר קרבי עילי. קיבלת טיפ אישי שכתב בוגר יחידה, ורוצה לעזור לקורא לתרגם אותו לפעולה קונקרטית בתוכנית האימונים שלו. תן המלצה אחת קצרה, ישימה ומעשית (2-3 משפטים), בלי הקדמות.";
      const reply = await aiChat(sys, `הטיפ: ${article.title}\n\n${article.excerpt}\n\nאיך אני יכול לתרגם את זה לפעולה מעשית בתוכנית האימונים שלי השבוע?`, []);
      setTrainingPlanInsight(reply);
    } catch (e) {
      setTrainingPlanInsight("לא הצלחתי לייצר המלצה כרגע.");
    } finally {
      setLoadingPlanInsight(false);
    }
  }
  function extractTips(text) {
    return text.split(/[.\n]/).map((s) => s.trim()).filter((s) => s.length > 20 && s.length < 120 && /כדאי|חשוב|תתאמן|תתכונן|צריך|לזכור|לא לשכוח|מומלץ/.test(s)).slice(0, 5);
  }
  function extractPullQuote(text) {
    const sentences = text.split(/[.\n]/).map((s) => s.trim()).filter((s) => s.length > 40 && s.length < 130);
    return sentences.sort((a, b) => b.length - a.length)[Math.floor(sentences.length / 3)] || sentences[0] || null;
  }

  // ---- Gibush detail: deterministic parsing helpers, no AI involved ----
  function parseGibushPhases(body) {
    const parts = body.split(/^## /m).filter((p) => p.trim());
    return parts.map((p) => {
      const [title, ...rest] = p.split("\n");
      return { title: title.trim(), content: rest.join("\n").trim() };
    });
  }
  function parseGibushStats(body) {
    const nights = (body.match(/לילה (הראשון|השני|שלישי|רביעי)/g) || []).length || (body.match(/## לילה/g) || []).length;
    const marches = (body.match(/מסע/g) || []).length;
    const crawlMatches = [...body.matchAll(/(\d+)[–-](\d+)\s*מקצי זחילות/g)];
    const sprintMatches = [...body.matchAll(/(\d+)[–-](\d+)\s*מקצי ספרינטים/g)];
    const sumRange = (matches) => matches.reduce((sum, m) => sum + (parseInt(m[1], 10) + parseInt(m[2], 10)) / 2, 0);
    return {
      nights: nights || 2,
      marches,
      crawlRounds: Math.round(sumRange(crawlMatches)) || null,
      sprintRounds: Math.round(sumRange(sprintMatches)) || null,
      hasInterviews: /ראיונ/.test(body),
    };
  }
  function markGibushRead(id) {
    setReadGibushIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try { localStorage.setItem("sayert_read_gibushim", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  }

  async function openView(v) {
    setView(v);
    setLoadingPage(true);
    const content = await loadContentRemote("unit_info", v);
    setPageContent(content);
    setLoadingPage(false);
  }

  // Independent fetch for the currently-open unit - never trusts pageContent alone,
  // since that depends on however the user navigated here. This guarantees the real
  // content loads every single time, regardless of navigation path or timing.
  useEffect(() => {
    if (view !== "unit_detail" || !openUnit) return;
    let cancelled = false;
    setUnitContent({ loading: true, data: null });
    loadContentRemote("unit_info", "יחידות").then((rows) => {
      if (cancelled) return;
      const match = rows.find((c) => c.title === openUnit.id) || null;
      setUnitContent({ loading: false, data: match });
    });
    return () => { cancelled = true; };
  }, [view, openUnit]);

  if (view === "יחידות") {
    const baseUnits = showFavoritesOnly ? UNITS.filter((u) => favoriteUnitIds.includes(u.id)) : UNITS;
    const filteredUnits = unitSearch.trim() ? baseUnits.filter((u) => u.name.includes(unitSearch.trim())) : baseUnits;
    const recentUnits = recentUnitIds.map((id) => UNITS.find((u) => u.id === id)).filter(Boolean);
    return (
      <div className="p-4 hb-page relative">
        <UnitsAtmos />
        <button onClick={() => { setView("main"); setUnitSearch(""); }} className="flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 text-base font-bold mb-4">
          <ChevronRight size={16} /> חזרה למאגר
        </button>
        <HubPageHero title="יחידות עילית" sub="הכר כל יחידה, מהסמל ועד הדרישות" hex="#10b981" icon={Shield} images={UNITS.filter((u) => u.image).map((u) => u.image)} chips={[{ n: UNITS.length, l: "יחידות" }, { n: favoriteUnitIds.length, l: "מועדפים" }, { n: recentUnitIds.length, l: "נצפו לאחרונה" }]} />

        {recentUnits.length > 0 && !unitSearch.trim() && !showFavoritesOnly && (
          <div className="flex gap-2 overflow-x-auto pb-1 mb-3.5" style={{ scrollbarWidth: "none" }}>
            {recentUnits.map((u) => (
              <button key={u.id} onClick={() => { setOpenUnit(u); setView("unit_detail"); markUnitViewed(u.id); }} className="shrink-0 flex items-center gap-1.5 rounded-full pl-3 pr-2 py-1.5 border" style={{ borderColor: `${u.hex}50`, backgroundColor: `${u.hex}12` }}>
                <Clock size={11} style={{ color: u.hex }} />
                <span className="text-[12px] font-bold" style={{ color: u.hex }}>{u.name}</span>
              </button>
            ))}
          </div>
        )}

        <div className="relative mb-3">
          <input
            value={unitSearch}
            onChange={(e) => setUnitSearch(e.target.value)}
            placeholder={`חיפוש מתוך ${UNITS.length} יחידות...`}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pr-9 pl-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300"
          />
          <Compass size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
        </div>
        <UnitsStatusBar total={UNITS.length} shown={filteredUnits.length} hex="#10b981" />
        <button onClick={() => setShowFavoritesOnly((s) => !s)} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold border mb-4 transition ${showFavoritesOnly ? "bg-amber-500/15 border-amber-500 text-amber-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
          <Star size={12} fill={showFavoritesOnly ? "#fbbf24" : "none"} /> {showFavoritesOnly ? "מציג מועדפים" : "מועדפים בלבד"}
        </button>
        {filteredUnits.length === 0 ? (
          <div className="text-center py-12 text-sm text-zinc-600 bg-zinc-950 border border-zinc-800 rounded-xl">{showFavoritesOnly ? "עדיין לא סימנת יחידות מועדפות" : "אין תוצאות"}</div>
        ) : (
        <div className="grid grid-cols-2 gap-3">
          {filteredUnits.map((u, ui) => {
            const published = pageContent.find((c) => c.title === u.id);
            const isFav = favoriteUnitIds.includes(u.id);
            const isTarget = profile?.targetUnit === u.id;
            const seen = recentUnitIds.includes(u.id);
            return (
              <div role="button" tabIndex={0} {...fxTilt(8)} onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.currentTarget.click(); } }}
                key={u.id}
                onClick={() => { setOpenUnit(u); setView("unit_detail"); markUnitViewed(u.id); }}
                className="relative flex flex-col items-center gap-2 rounded-2xl p-4 pt-5 overflow-hidden active:scale-95 transition"
                style={{ ...fxTiltStyle, animation: `unEnter .6s cubic-bezier(.2,.8,.2,1) ${Math.min(ui, 16) * 0.045}s backwards`, background: `linear-gradient(160deg, ${u.hex}26, transparent 70%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${isTarget ? u.hex : u.hex + "40"} inset${isTarget ? `, 0 0 22px ${u.hex}55` : ""}`, animation: `hbRise .5s ease-out ${Math.min(ui, 12) * 0.04}s both` }}
              >
                <FxSpot radius="1rem" />
                <UnitFx hex={u.hex} i={ui} />
                <div className="absolute inset-y-0 w-1/4 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent)", animation: `hbShimmer ${5 + (ui % 4)}s ease-in-out ${(ui % 5) * 0.6}s infinite` }} />
                {isTarget && <span className="absolute right-2 top-2 text-[9px] font-black rounded-full px-1.5 py-0.5 text-black" style={{ backgroundColor: u.hex }}>היעד שלך</span>}
                {!isTarget && seen && <span className="absolute right-2 top-2 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: u.hex, boxShadow: `0 0 6px ${u.hex}` }} />}
                <div className="absolute -left-4 -top-4 w-20 h-20 rounded-full blur-2xl opacity-30" style={{ backgroundColor: u.hex }} />
                <button aria-label="מועדפים" onClick={(e) => { if (!isFav) { try { navigator.vibrate?.(12); fxConfetti([u.hex, "#fbbf24", "#ffffff"], { x: e.clientX, y: e.clientY, count: 18 }); } catch (er) {} } toggleFavoriteUnit(u.id, e); }} className="absolute left-2 top-2 z-10 w-6 h-6 rounded-full bg-black/50 backdrop-blur flex items-center justify-center">
                  <Star size={12} className={isFav ? "text-amber-400" : "text-zinc-500"} fill={isFav ? "#fbbf24" : "none"} />
                </button>
                <div className="relative w-[68px] h-[68px] rounded-full bg-black border-2 flex items-center justify-center overflow-hidden" style={{ borderColor: u.hex, "--uc": `${u.hex}99`, animation: "unBreathe 3s ease-in-out infinite" }}>
                  {published?.imageUrl ? (
                    <img src={published.imageUrl} alt={u.name} className="w-full h-full object-cover" />
                  ) : u.image ? (
                    <img src={u.image} alt={u.name} className="w-full h-full object-cover" />
                  ) : (
                    <Shield size={22} style={{ color: u.hex }} />
                  )}
                </div>
                <span className="relative text-[13px] font-bold text-zinc-100 text-center leading-tight">{u.name}</span>
              </div>
            );
          })}
        </div>
        )}
        {filteredUnits.length > 10 && (
          <button aria-label="צמצם" onClick={() => scrollToTop?.()} className="fixed bottom-24 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-lg active:scale-90 transition z-20" style={{ boxShadow: "0 4px 16px rgba(16,185,129,0.5)" }}>
            <ChevronUp size={18} />
          </button>
        )}
      </div>
    );
  }

  if (view === "unit_detail" && openUnit) {
    const published = unitContent?.data || null;
    const stillLoading = !unitContent || unitContent.loading;
    const isFav = favoriteUnitIds.includes(openUnit.id);
    const wordCount = published?.body ? published.body.split(/\s+/).length : 0;
    const readMins = Math.max(1, Math.ceil(wordCount / 180));
    const headers = published?.body ? (published.body.match(/^#{1,3}\s+.+$/gm) || []).map((h) => h.replace(/^#+\s*/, "")) : [];
    return (
      <div className="p-4 relative">
        <style>{`
          @keyframes unitDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(6px,-10px); opacity: 0.6; } }
          @keyframes unitConicSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes unitTextGlow { 0%, 100% { text-shadow: 0 0 8px var(--glow-color, transparent); } 50% { text-shadow: 0 0 16px var(--glow-color, transparent); } }
          @keyframes unitFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes unitShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
          @keyframes unitCornerPulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 0.7; } }
          @keyframes unitUnderline { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        `}</style>
        {/* Background watermark shield */}
        <Shield size={220} className="absolute top-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.03]" style={{ color: openUnit.hex }} />
        {/* Floating dust particles */}
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="absolute w-1 h-1 rounded-full pointer-events-none" style={{ backgroundColor: openUnit.hex, left: `${(i * 37 + 10) % 90}%`, top: `${(i * 23 + 15) % 40}%`, animation: `unitDust ${4 + i}s ease-in-out ${i * 0.4}s infinite` }} />
        ))}
        <div className="relative flex items-center justify-between mb-4">
          <button onClick={() => setView("יחידות")} className="flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 text-base font-bold">
            <ChevronRight size={16} /> חזרה ליחידות
          </button>
          <div className="flex items-center gap-2">
            <button aria-label="מועדפים" onClick={(e) => toggleFavoriteUnit(openUnit.id, e)} className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center">
              <Star size={15} className={isFav ? "text-amber-400" : "text-zinc-600"} fill={isFav ? "#fbbf24" : "none"} />
            </button>
            <button aria-label="שלח"
              onClick={() => {
                const shareText = `${openUnit.name} - ${openUnit.tagline}`;
                navigator.clipboard?.writeText(shareText);
                showToast?.("הועתק", "success");
              }}
              className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center"
            >
              <Send size={13} className="text-zinc-500" />
            </button>
          </div>
        </div>

        <div className="relative flex flex-col items-center text-center mb-5" style={{ animation: "unitFadeUp 0.35s ease-out both" }}>
          <div className="relative w-24 h-24 mb-3">
            <div className="absolute -inset-1.5 rounded-full opacity-50" style={{ background: `conic-gradient(from 0deg, ${openUnit.hex}, transparent 35%, transparent 65%, ${openUnit.hex})`, animation: "unitConicSpin 6s linear infinite" }} />
            <div className="absolute inset-0 rounded-full bg-black border-2 flex items-center justify-center overflow-hidden glow-pulse" style={{ borderColor: openUnit.hex, ...glowVars(openUnit.hex) }}>
              {published?.imageUrl ? (
                <img src={published.imageUrl} alt={openUnit.name} className="w-full h-full object-cover" />
              ) : openUnit.image ? (
                <img src={openUnit.image} alt={openUnit.name} className="w-full h-full object-cover" />
              ) : (
                <Shield size={38} style={{ color: openUnit.hex }} />
              )}
            </div>
          </div>
          <div className="text-xl font-black text-zinc-100">{openUnit.name}</div>
          <div className="text-base font-bold mt-1" style={{ color: openUnit.hex, "--glow-color": `${openUnit.hex}80`, animation: "unitTextGlow 3s ease-in-out infinite" }}>{openUnit.tagline}</div>
          <div className="w-12 h-0.5 rounded-full mt-2" style={{ backgroundImage: `linear-gradient(90deg, transparent, ${openUnit.hex}, transparent)`, backgroundSize: "200% auto", animation: "unitUnderline 3s ease-in-out infinite" }} />
        </div>

        {published && !stillLoading && (
          <div className="relative flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-[11px] font-bold text-zinc-500 flex items-center gap-1"><Clock size={11} /> {readMins} דק׳ קריאה</span>
            <div className="flex items-center gap-1 mr-auto">
              <button onClick={() => setUnitFontScale((s) => Math.max(0.85, s - 0.1))} className="w-6 h-6 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 text-[11px] font-bold">א-</button>
              <button onClick={() => setUnitFontScale((s) => Math.min(1.3, s + 0.1))} className="w-6 h-6 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-500 text-[13px] font-bold">א+</button>
            </div>
          </div>
        )}

        {headers.length > 1 && (
          <div className="relative flex gap-1.5 overflow-x-auto pb-1 mb-3" style={{ scrollbarWidth: "none" }}>
            {headers.map((h, i) => (
              <span key={i} className="shrink-0 text-[10px] font-bold rounded-full px-2.5 py-1" style={{ backgroundColor: `${openUnit.hex}18`, color: openUnit.hex }}>{i + 1}. {h}</span>
            ))}
          </div>
        )}

        <Card className="relative p-4 leading-9 [&>*:last-child]:mb-0 overflow-hidden" style={{ fontSize: `${17 * unitFontScale}px`, boxShadow: `0 0 0 1.5px ${openUnit.hex}30 inset` }}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-y-0 w-1/4" style={{ background: `linear-gradient(90deg, transparent, ${openUnit.hex}10, transparent)`, animation: "unitShimmer 5s ease-in-out 1s infinite" }} />
          </div>
          {[["top-3 right-3", "border-t-2 border-r-2"], ["top-3 left-3", "border-t-2 border-l-2"]].map(([pos, border], i) => (
            <div key={i} className={`absolute ${pos} w-4 h-4 ${border} pointer-events-none`} style={{ borderColor: `${openUnit.hex}50`, animation: `unitCornerPulse 3s ease-in-out ${i * 0.5}s infinite` }} />
          ))}
          <div className="relative text-zinc-200">
          {stillLoading ? (
            <div className="flex items-center justify-center gap-2 py-8 text-zinc-500 text-sm">
              <Loader2 size={16} className="animate-spin" /> טוען תוכן...
            </div>
          ) : published ? (
            <ReactMarkdown
              components={{
                p: ({ children }) => <p className="mb-3">{children}</p>,
                strong: ({ children }) => <strong className="font-black text-white">{children}</strong>,
                ul: ({ children }) => <ul className="list-disc pr-4 space-y-1 mb-3">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal pr-4 space-y-1 mb-3">{children}</ol>,
                li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                h1: ({ children }) => <div className="font-black text-lg mb-2 pb-1.5 border-b" style={{ color: openUnit.hex, borderColor: `${openUnit.hex}40` }}>{children}</div>,
                h2: ({ children }) => <div className="font-black text-lg mb-2 pb-1.5 border-b" style={{ color: openUnit.hex, borderColor: `${openUnit.hex}40` }}>{children}</div>,
                h3: ({ children }) => <div className="font-bold text-base mb-1.5" style={{ color: openUnit.hex }}>{children}</div>,
              }}
            >
              {published.body}
            </ReactMarkdown>
          ) : (
            <div className="text-center py-6">
              <div className="text-zinc-500 text-sm mb-3">עדיין לא פורסם תוכן ליחידה זו</div>
              <button onClick={() => setOpenUnit({ ...openUnit })} className="text-emerald-400 text-sm font-bold underline">נסה שוב</button>
            </div>
          )}
          </div>
        </Card>

        {published && !stillLoading && (
          <div className="relative mt-3 rounded-2xl p-3.5" style={{ background: `linear-gradient(120deg, ${openUnit.hex}18, transparent 75%)`, boxShadow: `0 0 0 1.5px ${openUnit.hex}40 inset` }}>
            {unitAiAnswer ? (
              <div className="text-[13px] text-zinc-200 leading-relaxed flex items-start gap-2">
                <Bot size={14} className="shrink-0 mt-0.5" style={{ color: openUnit.hex }} /> {unitAiAnswer}
              </div>
            ) : (
              <button onClick={() => askAiAboutUnit(openUnit.name, `מה חשוב לדעת כדי להתכונן ל${openUnit.name}?`)} disabled={askingUnitAi} className="w-full flex items-center justify-center gap-1.5 text-[12px] font-bold disabled:opacity-50" style={{ color: openUnit.hex }}>
                {askingUnitAi ? <Loader2 size={13} className="animate-spin" /> : <Bot size={13} />} {askingUnitAi ? "חושב..." : "שאל את ה-AI איך להתכונן ליחידה הזו"}
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  if (view === "גיבושים") {
    const availableCount = GIBUSHIM_LIST.filter((name) => pageContent.some((x) => x.title === name)).length;
    let namesToShow = GIBUSHIM_LIST;
    if (gibushPortalSearch.trim()) namesToShow = namesToShow.filter((name) => name.includes(gibushPortalSearch.trim()));
    return (
      <div className="p-4 hb-page">
        <style>{`
          @keyframes gibushCardFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
        <button onClick={() => setView("main")} className="flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 text-base font-bold mb-4">
          <ChevronRight size={16} /> חזרה למאגר
        </button>

        <HubPageHero title="פורטל גיבושים" sub={`${availableCount} מתוך ${GIBUSHIM_LIST.length} עם תוכן זמין`} hex="#f59e0b" icon={Target} chips={[{ n: GIBUSHIM_LIST.length, l: "גיבושים" }, { n: availableCount, l: "עם תוכן" }, { n: pageContent.filter((x) => readGibushIds.includes(x.id)).length, l: "נקראו" }]} />

        {GIBUSHIM_LIST.length > 6 && (
          <div className="relative mb-3.5">
            <input
              value={gibushPortalSearch}
              onChange={(e) => setGibushPortalSearch(e.target.value)}
              placeholder="חיפוש גיבוש..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pr-9 pl-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500/60 transition-all duration-300"
            />
            <Compass size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
          </div>
        )}

        {loadingPage ? (
          <HubSkeleton rows={6} hex="#f59e0b" />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {namesToShow.map((name, i) => {
              const matches = pageContent.filter((x) => x.title === name);
              const hasContent = matches.length > 0;
              const versionCount = matches.length;
              const anyRead = matches.some((m) => readGibushIds.includes(m.id));
              const style = GIBUSH_PORTAL_STYLE[name] || { hex: "#f59e0b", shiny: false };
              const textHex = style.dark ? "#a1a1aa" : style.hex;
              const CardIcon = GIBUSH_PORTAL_ICONS[name] || Target;
              return (
                <button
                  key={name} {...(hasContent ? fxTilt(8) : {})}
                  onClick={() => {
                    if (!hasContent) return;
                    setGibushVersionsName(name);
                    setView("gibush_versions");
                  }}
                  className={`relative rounded-2xl p-4 text-right border-2 transition overflow-hidden ${hasContent ? "active:scale-[0.97]" : "bg-zinc-950 border-zinc-800 opacity-40"} ${hasContent && style.shiny ? "glow-pulse" : ""}`}
                  style={{
                    ...(hasContent
                      ? {
                          background: style.dark ? "linear-gradient(160deg, #27272a, #000)" : `linear-gradient(160deg, ${style.hex}22, transparent 70%), #0a0a0a`,
                          borderColor: style.matte ? `${style.hex}55` : `${style.hex}80`,
                          boxShadow: style.shiny ? `0 0 16px 1px ${style.hex}50, 0 0 0 1px ${style.hex}90 inset` : `0 0 0 1px ${style.hex}40 inset`,
                          ...(style.shiny ? glowVars(style.hex) : {}),
                        }
                      : {}),
                    ...(hasContent ? fxTiltStyle : {}),
                    minHeight: 112,
                    animation: `gibushCardFadeUp 0.4s ease-out ${i * 0.05}s both`,
                  }}
                >
                  {hasContent && <FxSpot radius="1rem" />}
                  {hasContent && <div className="absolute inset-y-0 w-1/4 pointer-events-none" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.09),transparent)", animation: `hbShimmer ${5 + (i % 4)}s ease-in-out ${(i % 5) * 0.6}s infinite` }} />}
                  <span className="absolute left-2.5 bottom-1 text-[34px] font-black leading-none pointer-events-none select-none" style={{ color: `${style.hex}18` }}>{String(i + 1).padStart(2, "0")}</span>
                  {style.shiny && hasContent && (
                    <div className="absolute -left-4 -top-4 w-16 h-16 rounded-full blur-2xl opacity-30" style={{ backgroundColor: style.hex }} />
                  )}
                  {hasContent && anyRead && (
                    <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                      <Check size={11} className="text-black" />
                    </div>
                  )}
                  <CardIcon size={18} className="relative mb-2" style={{ color: hasContent ? textHex : "#3f3f46" }} />
                  <div className={`relative text-base font-black leading-tight ${hasContent ? "text-zinc-100" : "text-zinc-600"}`}>{name}</div>
                  {hasContent ? (
                    <div className="relative flex items-center gap-1.5 mt-1.5">
                      <span className="text-[12px] font-bold" style={{ color: textHex }}>בחר תאריך ←</span>
                      {versionCount > 1 && (
                        <span className="text-[10px] font-black rounded-full px-1.5 py-0.5" style={{ backgroundColor: `${style.hex}30`, color: textHex }}>{versionCount}</span>
                      )}
                    </div>
                  ) : (
                    <div className="relative text-[12px] text-zinc-700 mt-1.5">אין עדיין מידע</div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (view === "gibush_versions" && gibushVersionsName) {
    const style = GIBUSH_PORTAL_STYLE[gibushVersionsName] || { hex: "#f59e0b", shiny: false };
    const hex = style.dark ? "#a1a1aa" : style.hex;
    const CardIcon = GIBUSH_PORTAL_ICONS[gibushVersionsName] || Target;
    let versions = pageContent.filter((x) => x.title === gibushVersionsName);
    versions = [...versions].sort((a, b) => {
      const aTime = new Date(a.createdAt || 0).getTime();
      const bTime = new Date(b.createdAt || 0).getTime();
      return gibushVersionsSort === "new" ? bTime - aTime : aTime - bTime;
    });
    const newestId = versions.length > 0 ? [...versions].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))[0].id : null;
    return (
      <div className="p-4">
        <button onClick={() => { setView("גיבושים"); setGibushVersionsName(null); }} className="flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 text-base font-bold mb-4">
          <ChevronRight size={16} /> חזרה לפורטל
        </button>

        <div className="relative rounded-3xl overflow-hidden p-5 mb-4 tech-grid" style={{ background: `radial-gradient(ellipse 130% 90% at 25% -15%, ${hex}30, transparent 65%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${hex}45 inset` }}>
          <div className="absolute -right-8 -top-10 w-40 h-40 rounded-full blur-3xl opacity-25" style={{ backgroundColor: hex, animation: "heroPulse 4s ease-in-out infinite" }} />
          <div className="relative flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-black border-2 flex items-center justify-center shrink-0 glow-pulse" style={{ borderColor: hex, ...glowVars(hex) }}>
              <CardIcon size={22} style={{ color: hex }} />
            </div>
            <div className="flex-1">
              <div className="text-lg font-black text-zinc-50">{gibushVersionsName}</div>
              <div className="text-[12px] text-zinc-500">{versions.length === 1 ? "גרסה אחת זמינה" : `${versions.length} גרסאות זמינות`} · בחרו לפי תאריך</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[12px] text-zinc-500">מיון:</span>
          <button onClick={() => setGibushVersionsSort((s) => (s === "new" ? "old" : "new"))} className="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] font-bold bg-zinc-900 border border-zinc-800 text-zinc-400">
            <ChevronDown size={12} /> {gibushVersionsSort === "new" ? "החדש קודם" : "הישן קודם"}
          </button>
        </div>

        <div className="relative space-y-2.5">
          <div className="absolute right-[19px] top-2 bottom-2 w-0.5 bg-amber-500/20" />
          {versions.map((v, i) => {
            const isNewest = v.id === newestId;
            const isRead = readGibushIds.includes(v.id);
            return (
              <button
                key={v.id}
                onClick={() => { setOpenGibush(v); setView("gibush_detail"); markGibushRead(v.id); }}
                className="relative w-full flex items-start gap-3 text-right"
                style={{ animation: `gibushCardFadeUp 0.4s ease-out ${i * 0.07}s both` }}
              >
                <div className={`relative w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 z-10 ${isRead ? "bg-emerald-500/20 border-emerald-500" : "bg-black border-amber-500/50"}`}>
                  {isRead ? <Check size={16} className="text-emerald-400" /> : <Clock size={15} className="text-amber-400" />}
                </div>
                <div className="flex-1 rounded-2xl overflow-hidden p-3.5" style={{ background: "linear-gradient(120deg, #f59e0b18, transparent 70%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #f59e0b40 inset" }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 text-amber-400 text-[11px] font-bold px-2 py-0.5">
                      <Clock size={10} /> {v.dateLabel || "ללא תאריך"}
                    </span>
                    {isNewest && <span className="rounded-full bg-red-500 text-white text-[10px] font-black px-2 py-0.5">החדש ביותר</span>}
                  </div>
                  <div className="text-[13px] text-zinc-400 line-clamp-2 leading-relaxed">{v.body.replace(/[*_#>-]/g, "").slice(0, 90)}...</div>
                </div>
                <ChevronLeft size={17} className="text-amber-500/60 shrink-0 mt-3" />
              </button>
            );
          })}
        </div>

        {versions.length > 1 && (
          <button
            onClick={() => { const newest = versions.find((v) => v.id === newestId); if (newest) { setOpenGibush(newest); setView("gibush_detail"); markGibushRead(newest.id); } }}
            className="w-full mt-4 rounded-2xl py-3 text-center text-[13px] font-bold text-amber-400 border border-amber-500/40 bg-amber-500/10"
          >
            פתח את הגרסה החדשה ביותר ←
          </button>
        )}
      </div>
    );
  }

  if (view === "gibush_detail" && openGibush) {
    const phases = parseGibushPhases(openGibush.body);
    const stats = parseGibushStats(openGibush.body);
    const isRead = readGibushIds.includes(openGibush.id);
    const phaseIcons = [Compass, Moon, Moon, Users, Star];
    const phaseProgress = viewedPhaseIndices.size;
    // Deterministic (no AI) intensity score from parsed physical-activity volume,
    // not a raw count display - just how heavy the gibush reads overall, 1-5.
    const intensityScore = (stats.nights || 0) * 1.2 + (stats.marches || 0) * 1.5 + (stats.crawlRounds || 0) * 0.15 + (stats.sprintRounds || 0) * 0.15;
    const intensityLevel = Math.max(1, Math.min(5, Math.round(intensityScore / 3)));
    const intensityLabel = ["קלה", "בינונית", "גבוהה", "גבוהה מאוד", "קיצונית"][intensityLevel - 1];
    return (
      <div className="p-4 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, #f59e0b 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
        <div className="relative flex items-center justify-between mb-4">
          <button onClick={() => setView("גיבושים")} className="flex items-center gap-1.5 text-zinc-400 hover:text-amber-400 text-base font-bold">
            <ChevronRight size={16} /> חזרה לגיבושים
          </button>
          <div className="flex items-center gap-2">
            {navigator.share && (
              <button aria-label="שלח" onClick={() => navigator.share({ title: openGibush.title, text: `${openGibush.title} - ${openGibush.dateLabel || ""}` })} className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center">
                <Send size={13} className="text-zinc-400" />
              </button>
            )}
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden p-5 mb-4 tech-grid" style={{ background: "radial-gradient(ellipse 130% 90% at 25% -15%, #f59e0b30, transparent 65%), #0a0a12", boxShadow: "0 0 0 1.5px #f59e0b40 inset" }}>
          <div className="absolute -right-8 -top-10 w-40 h-40 rounded-full blur-3xl opacity-25" style={{ backgroundColor: "#f59e0b", animation: "heroPulse 4s ease-in-out infinite" }} />
          <style>{`
            @keyframes heroPulse { 0%, 100% { transform: scale(1); opacity: 0.3; } 50% { transform: scale(1.25); opacity: 0.45; } }
            @keyframes constellationFloat { 0%, 100% { transform: translate(0, 0); opacity: 0.2; } 50% { transform: translate(6px, -10px); opacity: 0.6; } }
          `}</style>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="absolute rounded-full bg-amber-300" style={{ width: 2, height: 2, left: `${(i * 43 + 15) % 90}%`, top: `${(i * 29 + 10) % 60}%`, opacity: 0.5, animation: `constellationFloat ${5 + (i % 3)}s ease-in-out ${i * 0.4}s infinite` }} />
          ))}
          <div className="relative flex flex-col items-center text-center">
            <div className="relative w-16 h-16 rounded-2xl bg-black border-2 border-amber-500/60 flex items-center justify-center mb-3 glow-pulse" style={glowVars("#f59e0b")}>
              <Moon size={26} className="text-amber-400" />
              {isRead && <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center"><Check size={11} className="text-black" /></span>}
            </div>
            <div className="text-xl font-black text-zinc-100">{openGibush.title}</div>
            {openGibush.dateLabel && (
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/40 px-3 py-1 text-sm font-bold text-amber-400 mt-2">
                <Clock size={12} /> מועד: {openGibush.dateLabel}
              </div>
            )}
          </div>

          {/* Feature 1: how much of the gibush write-up you've explored so far, as a ring */}
          <div className="relative flex items-center gap-3 mt-4 bg-black/40 rounded-2xl p-3">
            <div className="relative w-12 h-12 shrink-0">
              <svg viewBox="0 0 44 44" className="-rotate-90">
                <circle cx="22" cy="22" r="18" fill="none" stroke="#3f3f4650" strokeWidth="4" />
                <circle cx="22" cy="22" r="18" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray={`${(phaseProgress / phases.length) * 113} 113`} strokeLinecap="round" style={{ transition: "stroke-dasharray 0.5s ease-out" }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[11px] font-black text-amber-400">{phaseProgress}/{phases.length}</div>
            </div>
            <div className="flex-1 text-right">
              <div className="text-[13px] font-bold text-zinc-200">שלבים שנחקרו</div>
              <div className="text-[11px] text-zinc-500">פתחו את כל השלבים כדי להכיר את הגיבוש לעומק</div>
            </div>
          </div>

          {/* Feature 2: qualitative intensity gauge, not literal counted stats */}
          <div className="relative mt-2.5 bg-black/40 rounded-2xl p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[13px] font-bold text-zinc-200">רמת עצימות</span>
              <span className="text-[11px] font-black text-amber-400">{intensityLabel}</span>
            </div>
            <div className="h-2 rounded-full bg-zinc-800 overflow-hidden flex gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex-1 rounded-full transition-all duration-500" style={{ backgroundColor: i < intensityLevel ? "#f59e0b" : "transparent" }} />
              ))}
            </div>
          </div>

          {/* Feature 3: day/night timeline strip, one segment per phase, alternating tone */}
          <div className="relative flex items-center gap-1 mt-2.5">
            {phases.map((ph, i) => (
              <div key={i} className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: i % 2 === 0 ? "#312e81" : "#78350f", opacity: openPhase === i ? 1 : 0.5 }} />
            ))}
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1 mb-4" style={{ scrollbarWidth: "none" }}>
          {phases.map((ph, i) => (
            <button key={i} onClick={() => { setOpenPhase(i); setViewedPhaseIndices((prev) => new Set(prev).add(i)); }} className={`shrink-0 rounded-full px-3 py-1.5 text-[12px] font-bold border transition ${openPhase === i ? "bg-amber-500/20 border-amber-500 text-amber-400" : "bg-zinc-900 border-zinc-800 text-zinc-500"}`}>
              {ph.title}
            </button>
          ))}
        </div>

        <div className="relative space-y-2.5 mb-5">
          <div className="absolute right-[19px] top-2 bottom-2 w-0.5 bg-amber-500/20" />
          {phases.map((ph, i) => {
            const Icon = phaseIcons[i % phaseIcons.length];
            const isOpen = openPhase === i;
            return (
              <div key={i} className="relative flex items-start gap-3">
                <div className={`relative w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 z-10 ${isOpen ? "bg-amber-500 border-amber-400" : "bg-black border-amber-500/40"}`}>
                  <Icon size={16} className={isOpen ? "text-black" : "text-amber-400"} />
                </div>
                <div className="flex-1 rounded-2xl overflow-hidden" style={{ background: isOpen ? "linear-gradient(120deg, #f59e0b18, transparent 70%), var(--card-base-alt)" : "var(--card-base-alt)", boxShadow: `0 0 0 1px ${isOpen ? "#f59e0b45" : "#27272a"} inset` }}>
                  <button onClick={() => { setOpenPhase(isOpen ? -1 : i); setViewedPhaseIndices((prev) => new Set(prev).add(i)); }} className="w-full flex items-center justify-between px-3.5 py-3">
                    <span className="text-base font-bold text-zinc-200">{ph.title}</span>
                    <ChevronDown size={15} className={`text-amber-400/70 transition ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-3.5 pb-3.5 text-[15px] text-zinc-300 leading-8 [&>*:last-child]:mb-0">
                      <ReactMarkdown
                        components={{
                          p: ({ children }) => <p className="mb-2 whitespace-pre-line">{children}</p>,
                          strong: ({ children }) => <strong className="font-black text-white">{children}</strong>,
                          ul: ({ children }) => <ul className="list-disc pr-4 space-y-1 mb-2">{children}</ul>,
                          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                        }}
                      >
                        {ph.content}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <Card className="p-4 mb-4">
          <div className="text-[13px] font-black text-zinc-200 mb-2.5 flex items-center gap-1.5"><Target size={14} className="text-amber-400" /> מתאים לך אם...</div>
          <div className="space-y-1.5">
            {["נוח לך עם עבודה בלילה ובחוסר שינה", "אתה מתפקד טוב תחת עומס מנטלי, לא רק פיזי", "יש לך סבולת לזחילות ומסעות ארוכים", "אתה יכול לשמור על ריכוז גם כשעייף"].map((s, i) => (
              <button key={i} onClick={() => setSuitCheckList((p) => ({ ...p, [i]: !p[i] }))} className="w-full flex items-center gap-2.5 text-right">
                <span className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border-2 ${suitCheckList[i] ? "bg-amber-500 border-amber-500" : "border-zinc-600"}`}>
                  {suitCheckList[i] && <Check size={12} className="text-black" />}
                </span>
                <span className={`text-[13px] ${suitCheckList[i] ? "text-zinc-200" : "text-zinc-400"}`}>{s}</span>
              </button>
            ))}
          </div>
          {Object.values(suitCheckList).filter(Boolean).length > 0 && (
            <div className="text-[12px] text-amber-400 font-bold mt-3 text-center">{Object.values(suitCheckList).filter(Boolean).length}/4 מתאימים לך</div>
          )}
        </Card>
      </div>
    );
  }

  if (view === "ירפא") {
    return (
      <div className="p-4">
        <button onClick={() => setView("main")} className="flex items-center gap-1.5 text-zinc-400 hover:text-sky-400 text-base font-bold mb-4">
          <ChevronRight size={16} /> חזרה למאגר
        </button>
        <SectionTitle icon={ClipboardCheck} tone="amber">איך תעבור את הירפ״א</SectionTitle>
        {loadingPage ? (
          <HubSkeleton rows={6} hex="#10b981" />
        ) : (
          <div className="space-y-2">
            {YERPA_LIST.map((name) => {
              const c = pageContent.find((x) => x.title === name);
              return (
                <button
                  key={name}
                  onClick={() => c && setOpenYerpa(c)}
                  className={`w-full flex items-center justify-between rounded-xl px-4 py-3.5 border transition ${c ? "bg-zinc-900 border-sky-500/30 hover:border-sky-500/60 active:scale-[0.98]" : "bg-zinc-950 border-zinc-800 opacity-50"}`}
                >
                  <span className="text-base font-bold text-zinc-200">{name}</span>
                  {c ? <ChevronLeft size={16} className="text-sky-400" /> : <span className="text-[12px] text-zinc-600">אין עדיין מידע</span>}
                </button>
              );
            })}
          </div>
        )}

        {openYerpa && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm" dir="rtl" onClick={() => setOpenYerpa(null)}>
            <div className="w-full sm:max-w-sm bg-zinc-950 border border-sky-500/30 rounded-t-3xl sm:rounded-3xl p-5 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="text-base font-black text-zinc-100 mb-3">{openYerpa.title}</div>
              <div className="text-[17px] text-zinc-300 leading-8 whitespace-pre-line">{openYerpa.body}</div>
              <button onClick={() => setOpenYerpa(null)} className="w-full mt-4 text-center text-sm text-zinc-500 hover:text-zinc-300">סגור</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={hubRootRef} className="fx-root p-4 space-y-6 relative" onPointerDown={(e) => fxTouchRing(e, "#f59e0b")}>
      <FxStyles />
      <FxAmbience hex="#f59e0b" hex2="#10b981" hex3="#38bdf8" icons={[Newspaper, Shield, Trophy]} particles={10} />
      <FxScrollBar hex="#f59e0b" />
      <HubHero unitCount={UNITS.length} articleCount={articles.length} readPct={hubReadPct} gibushType={profile?.gibushType} daysToGibush={hubDaysToGibush} gibushHex={hubGibushHex} />
      <div className="relative">
        <input
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
          placeholder="חיפוש בכל המאגר - יחידות, כתבות..."
          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pr-9 pl-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300"
        />
        <Compass size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
        {globalSearch.trim() && (() => {
          const q = globalSearch.trim();
          const unitMatches = UNITS.filter((u) => u.name.includes(q)).slice(0, 4);
          const articleMatches = (articles || []).filter((a) => a.title.includes(q)).slice(0, 4);
          const noResults = unitMatches.length === 0 && articleMatches.length === 0;
          return (
            <div className="absolute top-full mt-1.5 w-full bg-zinc-950 border border-emerald-500/30 rounded-xl overflow-hidden z-10 max-h-72 overflow-y-auto">
              {noResults ? (
                <div className="text-[13px] text-zinc-600 text-center py-4">אין תוצאות</div>
              ) : (
                <>
                  {unitMatches.map((u) => (
                    <button key={u.id} onClick={() => { setOpenUnit(u); setView("unit_detail"); markUnitViewed(u.id); setGlobalSearch(""); }} className="w-full flex items-center gap-2.5 px-3.5 py-2.5 hover:bg-zinc-900 transition">
                      <Shield size={14} style={{ color: u.hex }} className="shrink-0" />
                      <span className="text-sm font-bold text-zinc-200 flex-1 text-right">{u.name}</span>
                      <span className="text-[10px] text-zinc-600">יחידה</span>
                    </button>
                  ))}
                  {articleMatches.map((a) => (
                    <button key={a.id} onClick={() => { setOpenArticle(a); setGlobalSearch(""); }} className="w-full flex items-center gap-2.5 px-3.5 py-2.5 hover:bg-zinc-900 transition">
                      <Newspaper size={14} className="text-amber-400 shrink-0" />
                      <span className="text-sm font-bold text-zinc-200 flex-1 text-right">{a.title}</span>
                      <span className="text-[10px] text-zinc-600">כתבה</span>
                    </button>
                  ))}
                </>
              )}
            </div>
          );
        })()}
      </div>

      <HubReveal>
        <HubQuickTiles tiles={[
          ...(profile?.targetUnit === "tayas" ? [{ id: "yerpa", title: "איך תעבור את הירפ״א", sub: "הכנה מלאה", hex: "#38bdf8", icon: ClipboardCheck, onClick: () => openView("ירפא") }] : []),
          { id: "units", title: "יחידות עילית", sub: `${UNITS.length} יחידות`, hex: "#10b981", icon: Shield, collage: UNITS.filter((u) => u.image).slice(0, 4).map((u) => u.image), onClick: () => openView("יחידות") },
          { id: "gibush", title: "פורטל גיבושים", sub: `${GIBUSHIM_LIST.length} סוגי גיבוש`, hex: "#f59e0b", icon: Target, onClick: () => openView("גיבושים") },
        ]} />
      </HubReveal>

      <HubReveal delay={40}><HubQuote /></HubReveal>

      <HubReveal delay={80}>
        <SectionTitle icon={Compass} tone="emerald">כל היחידות במבט אחד</SectionTitle>
        <HubUnitMarquee units={UNITS} targetId={profile?.targetUnit} onOpen={(u) => { setOpenUnit(u); setView("unit_detail"); markUnitViewed(u.id); }} />
      </HubReveal>

      {(() => {
        const day = Math.floor(Date.now() / 86400000);
        // Personalized pick, not a pure day-rotation: 1) the viewer's own target unit, if they
        // haven't seen it in the last few days, 2) otherwise a unit they've never opened at all,
        // 3) only once both of those are exhausted does it fall back to the plain rotation.
        const targetUnit = profile?.targetUnit ? UNITS.find((u) => u.id === profile.targetUnit) : null;
        const targetSeenRecently = targetUnit && recentUnitIds.slice(0, 2).includes(targetUnit.id);
        const neverOpened = UNITS.filter((u) => !recentUnitIds.includes(u.id) && u.id !== targetUnit?.id);
        let spotlight, spotlightReason;
        if (targetUnit && !targetSeenRecently) {
          spotlight = targetUnit; spotlightReason = "היעד שלך";
        } else if (neverOpened.length > 0) {
          spotlight = neverOpened[day % neverOpened.length]; spotlightReason = "עדיין לא קראת על זה";
        } else {
          spotlight = UNITS[day % UNITS.length]; spotlightReason = null;
        }
        return (
          <button onClick={() => { setOpenUnit(spotlight); setView("unit_detail"); markUnitViewed(spotlight.id); }} {...fxTilt(6)} className="w-full relative rounded-2xl overflow-hidden p-4 flex items-center gap-3.5 text-right" style={{ ...fxTiltStyle, background: `linear-gradient(120deg, ${spotlight.hex}22, transparent 70%), var(--card-base)`, boxShadow: `0 0 0 1px ${spotlight.hex}35 inset` }}>
            <FxFrame hex={spotlight.hex} hex2="#a855f7" radius="1rem" />
            <HudCorners hex={spotlight.hex} corners={2} inset={7} />
            <FxSpot radius="1rem" />
            {spotlight.image && <img src={spotlight.image} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-[0.09] pointer-events-none" />}
            <div className="relative w-14 h-14 rounded-full bg-black border-2 flex items-center justify-center shrink-0 overflow-hidden glow-pulse" style={{ borderColor: spotlight.hex, ...glowVars(spotlight.hex) }}>
              {spotlight.image ? (
                <img src={spotlight.image} alt={spotlight.name} className="w-full h-full object-cover" />
              ) : (
                <Shield size={24} style={{ color: spotlight.hex }} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wide flex items-center gap-1.5" style={{ color: spotlight.hex }}>
                יחידה מומלצת היום
                {spotlightReason && <span className="normal-case rounded-full px-1.5 py-0.5" style={{ backgroundColor: `${spotlight.hex}25` }}>{spotlightReason}</span>}
              </div>
              <div className="text-base font-black text-zinc-50">{spotlight.name}</div>
              <div className="text-[12px] text-zinc-500 truncate">{spotlight.tagline}</div>
            </div>
            <ChevronLeft size={18} className="shrink-0" style={{ color: spotlight.hex }} />
          </button>
        );
      })()}

      {isPremium ? (
      <div className="relative">
        <style>{`
          @keyframes newspaperFadeUp {
            from { opacity: 0; transform: translateY(14px) rotate(var(--card-rot, 0deg)); }
            to { opacity: 1; transform: translateY(0) rotate(var(--card-rot, 0deg)); }
          }
          @keyframes newBadgePulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(248,113,113,0.6); }
            50% { box-shadow: 0 0 0 5px rgba(248,113,113,0); }
          }
          @keyframes featuredShimmer {
            0% { transform: translateX(-100%) skewX(-15deg); }
            100% { transform: translateX(250%) skewX(-15deg); }
          }
        `}</style>

        {/* Masthead */}
        <div className="relative rounded-t-2xl overflow-hidden px-4 pt-4 pb-3" style={{ background: "linear-gradient(160deg, #f59e0b18, transparent 60%), var(--card-base-alt)" }}>
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)", backgroundSize: "10px 10px" }} />
          <HudCorners hex="#f59e0b" corners={2} inset={8} />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-8 pointer-events-none" style={{ background: "linear-gradient(180deg, #f59e0b22, transparent)", animation: "fxScan 5s linear infinite" }} />
          <div className="relative flex items-end justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-500/70 uppercase tracking-widest mb-1">
                <Newspaper size={12} /> גיליון · {new Date().toLocaleDateString("he-IL", { day: "numeric", month: "long" })}
              </div>
              <div className="text-2xl font-black text-zinc-50 tracking-tight">עיתון הטיפים</div>
            </div>
            <div className="text-left relative">
              <span aria-hidden="true" className="absolute -inset-2 rounded-full pointer-events-none" style={{ "--gc": "#f59e0b70", animation: "fxGlow 2.6s ease-in-out infinite" }} />
              <div className="relative text-xl font-black text-amber-400"><AnimatedNumber value={articles.length} /></div>
              <div className="relative text-[10px] text-zinc-500">כתבות</div>
            </div>
          </div>
          {(() => {
            const unreadTotal = articles.filter((a) => !readArticleIds.includes(a.id)).length;
            if (unreadTotal === 0 || articles.length === 0) return null;
            return <div className="relative text-[11px] font-bold text-amber-300/80 mt-2">{unreadTotal} כתבות מחכות לך שעוד לא קראת</div>;
          })()}
          <HubHeadlineTicker titles={(articles || []).slice(0, 6).map((a) => a.title)} />
          <TipsBoost articles={articles} readIds={readArticleIds} savedIds={savedArticleIds} onOpen={(a) => { setOpenArticle(a); markArticleRead(a.id); }} />
          {/* torn-paper divider */}
          <svg viewBox="0 0 400 12" preserveAspectRatio="none" className="w-full h-3 mt-3 relative">
            <polyline points="0,6 10,2 20,9 30,3 40,8 50,1 60,7 70,4 80,10 90,2 100,6 110,9 120,3 130,7 140,1 150,8 160,4 170,10 180,2 190,6 200,9 210,3 220,7 230,1 240,8 250,4 260,10 270,2 280,6 290,9 300,3 310,7 320,1 330,8 340,4 350,10 360,2 370,6 380,9 390,3 400,6" fill="none" stroke="#f59e0b30" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="px-0.5 pt-3 space-y-2.5">
          <div className="relative">
            <input
              value={articleSearch}
              onChange={(e) => setArticleSearch(e.target.value)}
              placeholder="חיפוש כתבה..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pr-9 pl-3 py-2 text-[14px] text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500/60 transition-all duration-300"
            />
            <Compass size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1.5 overflow-x-auto pb-1 flex-1" style={{ scrollbarWidth: "none" }}>
              {["הכל", ...ARTICLE_UNIT_TAGS].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setArticleFilter(tag)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] font-bold border whitespace-nowrap transition ${articleFilter === tag ? "bg-amber-500/15 border-amber-500 text-amber-400" : "bg-zinc-900 border-zinc-800 text-zinc-500"}`}
                >
                  {tag}<span className="mr-1 text-[10px] opacity-60">{tag === "הכל" ? articles.length : articles.filter((a) => a.unit === tag).length}</span>
                </button>
              ))}
            </div>
            <button onClick={() => setArticleSortMode((s) => (s === "new" ? "unit" : "new"))} className="shrink-0 flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] font-bold bg-zinc-900 border border-zinc-800 text-zinc-400">
              <ChevronDown size={12} /> {articleSortMode === "new" ? "חדש" : "יחידה"}
            </button>
          </div>

          {recentArticleIds.length > 0 && !articleSearch.trim() && (
            <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
              {recentArticleIds.map((id) => {
                const a = articles.find((x) => x.id === id);
                if (!a) return null;
                const hex = UNITS.find((u) => u.name === a.unit)?.hex || "#f59e0b";
                return (
                  <button key={id} onClick={() => { setOpenArticle(a); markArticleRead(a.id); }} className="shrink-0 flex items-center gap-1.5 rounded-full pl-3 pr-2 py-1.5 border" style={{ borderColor: `${hex}50`, backgroundColor: `${hex}12` }}>
                    <Clock size={11} style={{ color: hex }} />
                    <span className="text-[12px] font-bold max-w-[110px] truncate" style={{ color: hex }}>{a.title}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {(() => {
          let filtered = articleFilter === "הכל" ? articles : articles.filter((a) => a.unit === articleFilter);
          if (articleSearch.trim()) filtered = filtered.filter((a) => a.title.includes(articleSearch.trim()));
          if (articleSortMode === "unit") filtered = [...filtered].sort((a, b) => (a.unit || "").localeCompare(b.unit || "", "he"));
          return filtered.length === 0 ? (
            <div className="text-center py-8 text-sm text-zinc-600 bg-zinc-950 border border-zinc-800 rounded-xl mt-3">
              {articleSearch.trim() ? "אין תוצאות לחיפוש" : articleFilter === "הכל" ? "אין עדיין כתבות" : `אין עדיין כתבות בסיווג ${articleFilter}`}
            </div>
          ) : (
            <div className="space-y-3 mt-3">
              {(() => {
                // Personalized ordering: unread articles before read ones, and within each of
                // those groups, articles tagged to the viewer's own target unit come first -
                // so the one thing featured is actually relevant to this specific person.
                const targetUnitObj = profile?.targetUnit ? UNITS.find((u) => u.id === profile.targetUnit) : null;
                const matchesTarget = (a) => targetUnitObj && (a.unit === targetUnitObj.name || a.unit === targetUnitObj.id);
                const personalized = [...filtered].sort((a, b) => {
                  const aUnread = !readArticleIds.includes(a.id), bUnread = !readArticleIds.includes(b.id);
                  if (aUnread !== bUnread) return aUnread ? -1 : 1;
                  const aMatch = matchesTarget(a), bMatch = matchesTarget(b);
                  if (aMatch !== bMatch) return aMatch ? -1 : 1;
                  return 0;
                });
                const [featured, ...rest] = (articleFilter === "הכל" && !articleSearch.trim() && articleSortMode !== "unit") ? personalized : filtered;
                const featuredIsUnread = !readArticleIds.includes(featured.id);
                const featuredMatchesTarget = matchesTarget(featured);
                const unreadCount = filtered.filter((a) => !readArticleIds.includes(a.id)).length;
                const fHex = UNITS.find((u) => u.name === featured.unit || u.id === featured.unit)?.hex || "#10b981";
                const isNew = featured.createdAt && (Date.now() - new Date(featured.createdAt)) < 3 * 86400000;
                const isSaved = savedArticleIds.includes(featured.id);
                const mins = Math.max(1, Math.round((featured.excerpt || "").split(/\s+/).length / 150));
                return (
                  <>
                  <div role="button" tabIndex={0} onClick={() => { setOpenArticle(featured); markArticleRead(featured.id); }} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { setOpenArticle(featured); markArticleRead(featured.id); } }} {...fxTilt(5)} className="relative w-full text-right rounded-2xl overflow-hidden active:scale-[0.98] transition cursor-pointer" style={{ ...fxTiltStyle, height: 210, boxShadow: `0 0 0 1.5px ${fHex}50` }}>
                    {featured.imageUrl ? (
                      <img src={featured.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 tech-grid" style={{ background: `linear-gradient(135deg, ${fHex}55, ${fHex}15)` }} />
                    )}
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.92) 10%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.35) 100%)" }} />
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)", animation: "featuredShimmer 3.5s ease-in-out 0.5s infinite" }} />
                    </div>
                    <span className="absolute top-3 right-3 rounded-md px-2.5 py-1 text-[11px] font-black" style={{ backgroundColor: `${fHex}35`, color: fHex, boxShadow: `0 0 0 1.5px ${fHex}70 inset`, transform: "rotate(-4deg)" }}>{featured.unit}</span>
                    <FxFrame hex={fHex} hex2="#a855f7" radius="1rem" />
                    <FxSpot radius="1rem" />
                    {isNew && <span className="absolute top-3 left-3 rounded-full bg-red-500 text-white text-[10px] font-black px-2 py-0.5" style={{ animation: "newBadgePulse 1.8s ease-in-out infinite" }}>חדש</span>}
                    {!isNew && featuredMatchesTarget && <span className="absolute top-3 left-3 rounded-full text-white text-[10px] font-black px-2 py-0.5" style={{ backgroundColor: fHex }}>ליעד שלך</span>}
                    {!isNew && !featuredMatchesTarget && featuredIsUnread && <span className="absolute top-3 left-3 rounded-full bg-black/60 text-white text-[10px] font-bold px-2 py-0.5">עוד לא קראת</span>}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                      <button aria-label="מועדפים"
                        onClick={(e) => { e.stopPropagation(); toggleSavedArticle(featured.id, e); if (!isSaved) fxConfetti([fHex, "#fbbf24", "#ffffff"], { count: 16 }); }}
                        className="w-7 h-7 rounded-full bg-black/50 backdrop-blur flex items-center justify-center"
                        style={isSaved ? { animation: "obCheckPop 0.35s ease-out" } : undefined}
                      >
                        {isSaved ? <Star size={13} className="text-amber-400" fill="#fbbf24" /> : <Star size={13} className="text-white/70" />}
                      </button>
                    </div>
                    <div className="absolute bottom-0 right-0 left-0 p-4">
                      <div className="text-[10px] font-bold uppercase tracking-wide text-amber-400 mb-1 flex items-center gap-2">
                        כתבה מובילה <span className="text-zinc-400 normal-case font-semibold flex items-center gap-1"><Clock size={10} /> {mins} דק׳</span>
                      </div>
                      <div className="text-lg font-black text-white leading-tight line-clamp-2" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}>{featured.title}</div>
                    </div>
                  </div>

                  {rest.length > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {rest.map((a, i) => {
                        const unitObj = UNITS.find((u) => u.name === a.unit || u.id === a.unit);
                        const hex = unitObj?.hex || ["#10b981", "#f59e0b", "#38bdf8", "#f87171"][i % 4];
                    const rotation = ((i * 37) % 7) - 3;
                    const isNew = a.createdAt && (Date.now() - new Date(a.createdAt)) < 3 * 86400000;
                    const isSaved = savedArticleIds.includes(a.id);
                    const isRead = readArticleIds.includes(a.id);
                    const mins = Math.max(1, Math.round((a.excerpt || "").split(/\s+/).length / 150));
                    return (
                      <button
                        key={a.id}
                        onClick={() => { setOpenArticle(a); markArticleRead(a.id); }}
                        {...fxTilt(6)}
                        className="relative text-right rounded-2xl overflow-hidden active:scale-95 transition"
                        style={{ ...fxTiltStyle, height: 150, boxShadow: `0 0 0 1.5px ${hex}45`, "--card-rot": `${rotation}deg`, animation: `newspaperFadeUp 0.45s ease-out ${i * 0.06}s both`, opacity: isRead ? 0.75 : 1 }}
                      >
                        <FxSpot radius="1rem" />
                        {a.imageUrl ? (
                          <img src={a.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center tech-grid" style={{ background: `radial-gradient(circle at ${(a.title || "").length * 29 % 100}% 0%, ${hex}77, transparent 60%), linear-gradient(140deg, ${hex}40, ${hex}10)` }}>
                            <Newspaper size={26} style={{ color: hex }} />
                          </div>
                        )}
                        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.92) 20%, transparent 65%)" }} />
                        <div className="absolute top-0 bottom-0 right-0 w-1.5" style={{ backgroundColor: hex, boxShadow: `0 0 8px ${hex}` }} />
                        <span className="absolute top-2 right-3 rounded-md px-2 py-0.5 text-[10px] font-black" style={{ backgroundColor: `${hex}40`, color: hex, transform: "rotate(-5deg)" }}>{a.unit}</span>
                        {isNew && <span className="absolute top-2 left-2 rounded-full bg-red-500 w-2.5 h-2.5" style={{ animation: "newBadgePulse 1.8s ease-in-out infinite" }} />}
                        {isSaved && <Star size={12} className="absolute bottom-2 left-2 text-amber-400" fill="#fbbf24" />}
                        {isRead && <Check size={12} className="absolute bottom-2 left-2 text-emerald-400" style={{ display: isSaved ? "none" : "block" }} />}
                        <div className="absolute bottom-0 right-0 left-0 p-2.5">
                          <div className="text-[13px] font-black text-white line-clamp-2 leading-tight mb-1">{a.title}</div>
                          <div className="text-[10px] text-zinc-400 flex items-center gap-1"><Clock size={9} /> {mins} דק׳</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
              </>
                );
              })()}
            </div>
          );
        })()}
      </div>
      ) : (
        <button onClick={() => showToast?.("שדרג לפרימיום כדי לפתוח את עיתון הטיפים", "info")} className="relative rounded-2xl overflow-hidden p-5 flex items-center gap-3.5 text-right" style={{ background: "linear-gradient(120deg, #f59e0b18, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #f59e0b40 inset" }}>
          <div className="w-12 h-12 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
            <Lock size={20} className="text-amber-400" />
          </div>
          <div className="flex-1">
            <div className="text-[15px] font-black text-zinc-100">עיתון הטיפים - פרימיום</div>
            <div className="text-[12px] text-zinc-500">כתבות וטיפים שבועיים זמינים רק במנוי הפרימיום</div>
          </div>
          <Star size={16} className="text-amber-400 shrink-0" />
        </button>
      )}

      {openArticle && (() => {
        const unitObj = UNITS.find((u) => u.name === openArticle.unit);
        const hex = unitObj?.hex || "#10b981";
        const wordCount = (openArticle.excerpt || "").split(/\s+/).filter(Boolean).length;
        const readMins = Math.max(1, Math.round(wordCount / 150));
        const tips = extractTips(openArticle.excerpt || "");
        const pullQuote = extractPullQuote(openArticle.excerpt || "");
        const isMyTargetUnit = profile?.targetUnitName && openArticle.unit === profile.targetUnitName;
        const relatedArticles = (articles || []).filter((a) => a.id !== openArticle.id && a.unit === openArticle.unit).slice(0, 3);
        return (
          <div
            className="fixed inset-0 z-50 bg-black overflow-y-auto"
            dir="rtl"
            onScroll={(e) => {
              const el = e.currentTarget;
              const pct = (el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)) * 100;
              setArticleProgress(Math.min(100, Math.round(pct)));
            }}
          >
            <div className="fixed top-0 right-0 left-0 h-1 bg-zinc-900 z-[60]">
              <div className="h-full" style={{ width: `${articleProgress}%`, backgroundColor: hex, transition: "width 0.15s linear", boxShadow: `0 0 8px ${hex}` }} />
            </div>
            <div className="relative w-full" style={{ height: openArticle.imageUrl ? "42vh" : "auto" }}>
              {openArticle.imageUrl ? (
                <>
                  <img src={openArticle.imageUrl} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to top, rgba(0,0,0,0.97) 5%, rgba(0,0,0,0.35) 55%, ${hex}25 100%)` }} />
                </>
              ) : (
                <div className="relative w-full h-52 flex items-center justify-center overflow-hidden tech-grid" style={{ background: `linear-gradient(160deg, ${hex}35, #000)` }}>
                  <div className="absolute -left-8 -bottom-8 w-40 h-40 rounded-full blur-3xl opacity-40" style={{ backgroundColor: hex }} />
                  {unitObj ? <Shield size={90} style={{ color: hex }} className="absolute opacity-[0.08]" /> : null}
                  <Newspaper size={48} style={{ color: hex }} className="relative opacity-70" />
                </div>
              )}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <button aria-label="מועדפים" onClick={(e) => toggleSavedArticle(openArticle.id, e)} className="w-9 h-9 rounded-full bg-black/60 backdrop-blur flex items-center justify-center border border-white/10">
                  <Star size={16} className={savedArticleIds.includes(openArticle.id) ? "text-amber-400" : "text-white"} fill={savedArticleIds.includes(openArticle.id) ? "#fbbf24" : "none"} />
                </button>
              </div>
              <button aria-label="סגור" onClick={() => setOpenArticle(null)} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur flex items-center justify-center border border-white/10">
                <X size={18} className="text-white" />
              </button>
              <div className="absolute bottom-0 right-0 left-0 p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold" style={{ backgroundColor: `${hex}30`, color: hex, boxShadow: `0 0 0 1px ${hex}60 inset` }}>
                  {unitObj && <Shield size={11} />} {openArticle.unit}
                </span>
                <div className="text-2xl font-black text-white leading-tight mt-2" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}>{openArticle.title}</div>
                <div className="flex items-center gap-3 mt-2 text-[12px] text-zinc-400">
                  {openArticle.author && <span className="font-semibold flex items-center gap-1"><Award size={11} style={{ color: hex }} /> {openArticle.author} · מלש״ב שעבר את התהליך</span>}
                </div>
                <div className="flex items-center gap-3 mt-1.5 text-[12px] text-zinc-400">
                  <span className="flex items-center gap-1"><Clock size={11} /> {readMins} דק׳ קריאה</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setArticleFontSize((s) => Math.max(13, s - 1))} className="w-6 h-6 rounded bg-black/50 flex items-center justify-center text-zinc-300 font-black text-[11px]">A-</button>
                    <button onClick={() => setArticleFontSize((s) => Math.min(21, s + 1))} className="w-6 h-6 rounded bg-black/50 flex items-center justify-center text-zinc-300 font-black text-[13px]">A+</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 pb-10 max-w-lg mx-auto">
              {isMyTargetUnit && (
                <div className="rounded-2xl p-3.5 mb-5 flex items-center gap-2.5" style={{ background: `${hex}15`, boxShadow: `0 0 0 1.5px ${hex}45 inset` }}>
                  <Target size={16} style={{ color: hex }} className="shrink-0" />
                  <span className="text-[13px] font-bold" style={{ color: hex }}>זה בדיוק היעד הקרבי שלך - שווה קריאה כפולה{profile?.gibushDate ? ` · ${Math.max(0, Math.ceil((new Date(profile.gibushDate) - new Date()) / 86400000))} ימים לגיבוש` : ""}</span>
                </div>
              )}

              {pullQuote && (
                <div className="relative pr-4 mb-6" style={{ borderRight: `3px solid ${hex}` }}>
                  <div className="text-lg font-black text-zinc-100 italic leading-relaxed">"{pullQuote}"</div>
                </div>
              )}

              <div className="leading-8 [&>*:last-child]:mb-0" style={{ fontSize: articleFontSize, "--tw-prose-bullets": hex }}>
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p className="mb-4 whitespace-pre-line text-zinc-200">{children}</p>,
                    strong: ({ children }) => <strong className="font-black" style={{ color: hex }}>{children}</strong>,
                    ul: ({ children }) => <ul className="list-disc pr-4 space-y-1.5 mb-4">{children}</ul>,
                    li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                  }}
                >
                  {openArticle.excerpt}
                </ReactMarkdown>
              </div>

              {tips.length > 0 && (
                <div className="rounded-2xl p-4 mb-6" style={{ background: `${hex}10`, boxShadow: `0 0 0 1px ${hex}30 inset` }}>
                  <div className="text-[12px] font-black uppercase tracking-wide mb-2.5" style={{ color: hex }}>רשימת פעולות לקחת ממך</div>
                  <div className="space-y-2">
                    {tips.map((tip, i) => (
                      <button key={i} onClick={() => toggleTipChecked(i)} className="w-full flex items-start gap-2.5 text-right">
                        <span className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border-2 transition ${checkedTips[i] ? "border-transparent" : "border-zinc-600"}`} style={checkedTips[i] ? { backgroundColor: hex } : undefined}>
                          {checkedTips[i] && <Check size={12} className="text-black" />}
                        </span>
                        <span className={`text-[13px] leading-relaxed ${checkedTips[i] ? "text-zinc-500 line-through" : "text-zinc-300"}`}>{tip}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-6 pt-5" style={{ borderTop: `1px solid ${hex}25` }}>
                <div className="flex items-center gap-2 mb-2.5">
                  <Dumbbell size={15} className="text-emerald-400" />
                  <span className="text-[13px] font-black text-zinc-200">תרגם לתוכנית האימונים שלי</span>
                </div>
                {trainingPlanInsight ? (
                  <div className="rounded-xl p-3.5 bg-emerald-500/10 text-[13px] text-zinc-300 leading-relaxed">{trainingPlanInsight}</div>
                ) : (
                  <GlowButton tone="ghost" icon={loadingPlanInsight ? Loader2 : Dumbbell} className="w-full" disabled={loadingPlanInsight} onClick={() => getTrainingPlanInsight(openArticle)}>
                    {loadingPlanInsight ? "חושב..." : "קבל המלצה מעשית"}
                  </GlowButton>
                )}
              </div>

              <div className="flex items-center gap-2 pt-5" style={{ borderTop: `1px solid ${hex}30` }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${hex}20` }}>
                  {unitObj ? <Shield size={14} style={{ color: hex }} /> : <Newspaper size={14} style={{ color: hex }} />}
                </div>
                <span className="text-[12px] text-zinc-500">כתבה מתוך עיתון הטיפים · {openArticle.unit}</span>
              </div>

              {relatedArticles.length > 0 && (
                <div className="mt-8">
                  <div className="text-[13px] font-black text-zinc-200 mb-2.5">עוד כתבות על {openArticle.unit}</div>
                  <div className="flex gap-2.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                    {relatedArticles.map((a) => (
                      <button key={a.id} onClick={() => { setOpenArticle(a); setArticleProgress(0); }} className="shrink-0 w-40 text-right rounded-xl overflow-hidden" style={{ background: `${hex}10`, boxShadow: `0 0 0 1px ${hex}30 inset` }}>
                        <div className="h-16 flex items-center justify-center" style={{ background: `linear-gradient(140deg, ${hex}30, transparent)` }}>
                          <Newspaper size={20} style={{ color: hex }} />
                        </div>
                        <div className="p-2 text-[12px] font-bold text-zinc-200 line-clamp-2">{a.title}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })()}
      <HubJumpTop anchorRef={hubRootRef} />
    </div>
  );
}

/* ============================== PROFILE TAB ============================== */

/* ============================== FITNESS TAB (score table + per-test detail) ============================== */

function ScoreCircle({ score, size = 56, isPersonalBest }) {
  const hex = scoreColor(score);
  const r = (size - 8) / 2;
  const circumference = 2 * Math.PI * r;
  const [animated, setAnimated] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimated(score));
    return () => cancelAnimationFrame(id);
  }, [score]);
  const dash = (animated / 100) * circumference;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {isPersonalBest && (
        <div className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center z-10" style={{ boxShadow: "0 0 8px 2px rgba(251,191,36,0.7)" }}>
          <Star size={11} className="text-black" fill="black" />
        </div>
      )}
      <svg viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#27272a" strokeWidth="5" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={hex} strokeWidth="5" strokeDasharray={`${dash} 999`} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 3px ${hex})`, transition: "stroke-dasharray 1s cubic-bezier(0.16, 1, 0.3, 1)" }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-black text-white tabular-nums" style={{ fontSize: size * 0.32 }}>{score}</span>
      </div>
    </div>
  );
}

function ScoreBar({ score }) {
  const hex = scoreColor(score);
  return (
    <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
      <div className="h-full rounded-full" style={{ width: `${score}%`, background: `linear-gradient(90deg, #fde047, ${hex})`, boxShadow: `0 0 8px ${hex}80` }} />
    </div>
  );
}

const FITNESS_GROUPS = [
  { label: "ריצות", tests: ["run_1000", "run_2000", "run_3000", "run_5000"], hex: "#38bdf8", icon: Timer },
  { label: "מתח", tests: ["pullups", "pullups_weighted"], hex: "#f59e0b", icon: Dumbbell },
  { label: "כוח גוף עליון", tests: ["pushups", "dips"], hex: "#a78bfa", icon: Zap },
];

/* ============================== FITNESS BOOST KIT ("fb") ============================== */
const FB_CSS = `
@keyframes fbNeedle { from { transform: rotate(-90deg); } to { transform: rotate(var(--ang, 0deg)); } }
@keyframes fbGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes fbPop { 0% { transform: scale(0); opacity: 0; } 70% { transform: scale(1.25); } 100% { transform: scale(1); opacity: 1; } }
@keyframes fbFoil { 0% { background-position: 0% 50%; } 100% { background-position: 300% 50%; } }
@keyframes fbPing { 0% { transform: scale(1); opacity: .8; } 100% { transform: scale(2.6); opacity: 0; } }
@keyframes fbLine { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@keyframes fbRise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes fbRip { from { transform: scale(.2); opacity: .6; } to { transform: scale(3); opacity: 0; } }
.fb-card { position: relative; border-radius: 1.4rem; overflow: hidden; background: #07090a; animation: fbRise .55s ease-out both; }
`;
const FB_TIERS = [[0, "מתחיל", "#fde047"], [20, "בסיסי", "#facc15"], [40, "בינוני", "#fb923c"], [60, "מתקדם", "#f97316"], [75, "מתקדם מאוד", "#ef4444"], [90, "עילית", "#dc2626"]];
const fbDate = (d) => String(d || "").slice(0, 10);

function FbRipple({ children, className = "", style, onClick }) {
  const [r, setR] = useState(null);
  return (
    <div className={`relative overflow-hidden ${className}`} style={style} onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); setR({ t: Date.now(), x: e.clientX - b.left, y: e.clientY - b.top }); try { navigator.vibrate?.(8); } catch (er) {} onClick?.(e); }}>
      {r && <span key={r.t} className="absolute rounded-full pointer-events-none" style={{ left: r.x - 20, top: r.y - 20, width: 40, height: 40, background: "#ffffff55", animation: "fbRip .7s ease-out forwards" }} />}
      {children}
    </div>
  );
}

function FitnessBoost({ allResults, goals, overallAvg, bestScoreFor, latestFor, trendFor, isPersonalBestNow, goalProgressPct }) {
  const tests = FITNESS_TESTS.map((t) => ({ t, score: bestScoreFor(t.id), hist: allResults[t.id] || [] }));
  const scored = tests.filter((x) => x.score != null);
  if (scored.length === 0) return null;
  const hex = scoreColor(overallAvg);
  const tierIdx = FB_TIERS.reduce((a, t, i) => (overallAvg >= t[0] ? i : a), 0);
  const nextTier = FB_TIERS[tierIdx + 1];
  const sorted = [...scored].sort((a, b) => b.score - a.score);
  const best = sorted[0], worst = sorted[sorted.length - 1];
  const allEntries = tests.flatMap((x) => x.hist.map((h) => ({ ...h, t: x.t, d: fbDate(h.date) }))).filter((e) => e.d).sort((a, b) => (a.d < b.d ? 1 : -1));
  const recent = allEntries.slice(0, 5);
  const dateSet = allEntries.reduce((m, e) => { m[e.d] = (m[e.d] || 0) + 1; return m; }, {});
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const heat = Array.from({ length: 35 }).map((_, i) => { const d = new Date(today); d.setDate(d.getDate() - (34 - i)); return { k: keyOf(d), n: dateSet[keyOf(d)] || 0 }; });
  const lastDate = allEntries[0] ? new Date(`${allEntries[0].d}T00:00:00`) : null;
  const daysSince = lastDate ? Math.max(0, Math.round((today - lastDate) / 86400000)) : null;
  const fresh = daysSince == null ? 0 : Math.max(0, 100 - daysSince * 7);
  const trends = scored.map((x) => trendFor(x.t.id));
  const ups = trends.filter((x) => x === "up").length, downs = trends.filter((x) => x === "down").length;
  const pbs = scored.filter((x) => isPersonalBestNow(x.t.id));
  const goalRows = scored.map((x) => ({ x, p: goalProgressPct(x.t.id) })).filter((r) => r.p != null).sort((a, b) => b.p - a.p).slice(0, 3);
  const testOfDay = tests[Math.floor(Date.now() / 86400000) % tests.length];
  const ang = -90 + (overallAvg / 100) * 180;
  const grp = FITNESS_GROUPS.map((g) => { const v = g.tests.map((id) => bestScoreFor(id)).filter((x) => x != null); return { g, v: v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : 0 }; });
  const cover = Math.round((scored.length / FITNESS_TESTS.length) * 100);
  const confettiFired = useRef(false);
  useEffect(() => { if (overallAvg >= 75 && !confettiFired.current) { confettiFired.current = true; try { if (localStorage.getItem("sayert_fb_conf") !== String(tierIdx)) { fxConfetti(["#ef4444", "#fbbf24", "#fff"], { count: 30 }); localStorage.setItem("sayert_fb_conf", String(tierIdx)); } } catch (e) {} } }, [overallAvg, tierIdx]);
  const tierName = FB_TIERS[tierIdx][1];

  return (
    <div className="space-y-3 mb-5">
      <style>{FB_CSS}</style>

      {/* 1+2: gauge + tier badge + next milestone */}
      <div {...fxTilt(5)} className="fb-card p-4" style={{ ...fxTiltStyle, boxShadow: `0 0 0 1px ${hex}44, 0 12px 34px -16px ${hex}` }}>
        <FxSpot radius="1.4rem" />
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 160 92" className="w-[150px] shrink-0">
            {FB_TIERS.map((t, i) => { const a0 = Math.PI * (1 - t[0] / 100), a1 = Math.PI * (1 - (FB_TIERS[i + 1]?.[0] ?? 100) / 100); const p = (a, r) => `${80 + r * Math.cos(a)},${82 - r * Math.sin(a)}`; return <path key={i} d={`M${p(a0, 62)} A62 62 0 0 1 ${p(a1, 62)}`} fill="none" stroke={t[2]} strokeWidth="9" opacity={i === tierIdx ? 1 : 0.28} style={i === tierIdx ? { filter: `drop-shadow(0 0 5px ${t[2]})` } : undefined} />; })}
            <g style={{ transformOrigin: "80px 82px", "--ang": `${ang}deg`, animation: "fbNeedle 1.6s cubic-bezier(.34,1.3,.64,1) both", transform: `rotate(${ang}deg)` }}><line x1="80" y1="82" x2="80" y2="30" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /></g>
            <circle cx="80" cy="82" r="5" fill="#fff" />
          </svg>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-black tracking-[0.22em]" style={{ color: hex }}>OVERALL TIER</div>
            <div className="text-[24px] font-black leading-none mt-0.5 bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg,#fff,${hex},#fff,${hex})`, backgroundSize: "300% auto", animation: "fbFoil 5s linear infinite", textShadow: "none" }}>{tierName}</div>
            <div className="text-[11.5px] text-zinc-400 mt-1.5 leading-snug">{nextTier ? `עוד ${nextTier[0] - overallAvg} נקודות לדרגת ${nextTier[1]}` : "הגעת לדרגה הגבוהה ביותר"}</div>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3 px-0.5">
          {FB_TIERS.map((t, i) => (
            <div key={i} className="flex flex-col items-center gap-1 relative">
              {i === tierIdx && <span className="absolute -top-0.5 w-5 h-5 rounded-full" style={{ backgroundColor: t[2], animation: "fbPing 1.8s ease-out infinite" }} />}
              <span className="relative w-3.5 h-3.5 rounded-full" style={{ backgroundColor: i <= tierIdx ? t[2] : "#27272a", boxShadow: i <= tierIdx ? `0 0 8px ${t[2]}` : "none" }} />
              <span className="text-[8.5px] font-bold" style={{ color: i === tierIdx ? t[2] : "#52525b" }}>{t[1]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3: strongest / weakest */}
      <div className="grid grid-cols-2 gap-3">
        {[["החזק ביותר", best, "#10b981", TrendingUp], ["הכי הרבה פוטנציאל", worst, "#f59e0b", Target]].map(([title, x, h, Ic], i) => (
          <FbRipple key={title} className="fb-card p-3.5" style={{ boxShadow: `0 0 0 1px ${h}44`, background: `linear-gradient(150deg, ${h}1c, #07090a 70%)`, animationDelay: `${i * 80}ms` }}>
            <Ic size={15} style={{ color: h }} />
            <div className="text-[10px] font-black mt-1.5" style={{ color: h }}>{title}</div>
            <div className="text-[14px] font-black text-white leading-tight mt-0.5">{x.t.label}</div>
            <div className="text-[26px] font-black leading-none mt-2" style={{ color: h, textShadow: `0 0 14px ${h}88` }}><AnimatedNumber value={x.score} /></div>
          </FbRipple>
        ))}
      </div>

      {/* 4+5: group bars + coverage ring */}
      <div className="fb-card p-4" style={{ boxShadow: "0 0 0 1px #a855f733", animationDelay: "100ms" }}>
        <div className="flex items-center justify-between mb-3"><span className="text-[13px] font-black text-white flex items-center gap-1.5"><Activity size={14} className="text-purple-400" /> איזון בין הקבוצות</span>
          <div className="flex items-center gap-1.5"><HubRing pct={cover} hex="#a855f7" size={34} /><span className="text-[10px] text-zinc-500 font-bold leading-tight">{scored.length}/{FITNESS_TESTS.length}<br />מדדים</span></div></div>
        <div className="space-y-2.5">
          {grp.map(({ g, v }, i) => (
            <div key={g.label}><div className="flex justify-between text-[11.5px] font-bold mb-1"><span className="flex items-center gap-1.5 text-zinc-300"><g.icon size={12} style={{ color: g.hex }} />{g.label}</span><span style={{ color: g.hex }}>{v}</span></div>
              <div className="h-2.5 rounded-full bg-zinc-900 overflow-hidden"><div className="h-full rounded-full relative overflow-hidden" style={{ width: `${Math.max(3, v)}%`, backgroundColor: g.hex, boxShadow: `0 0 10px ${g.hex}`, transformOrigin: "right", animation: `fbGrow 1s ease-out ${i * 0.15}s both` }}><div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)", animation: "pgShine 2.6s linear infinite" }} /></div></div></div>
          ))}
        </div>
      </div>

      {/* 6+10+12: PB shelf, trends, freshness */}
      <div className="grid grid-cols-3 gap-2">
        {[[pbs.length, "שיאים אישיים", Trophy, "#fbbf24"], [ups, "במגמת שיפור", TrendingUp, "#10b981"], [downs, "בירידה", ChevronDown, "#ef4444"]].map(([n, l, Ic, h], i) => (
          <div key={l} className="fb-card py-3 text-center" style={{ boxShadow: `0 0 0 1px ${h}40`, background: `linear-gradient(160deg, ${h}1a, #07090a 75%)`, animationDelay: `${i * 60}ms` }}>
            <Ic size={15} className="mx-auto" style={{ color: h }} /><div className="text-[22px] font-black text-white leading-none mt-1"><AnimatedNumber value={n} /></div><div className="text-[9.5px] text-zinc-500 font-bold mt-1">{l}</div>
          </div>
        ))}
      </div>
      <div className="fb-card p-3.5 flex items-center gap-3" style={{ boxShadow: "0 0 0 1px #38bdf833" }}>
        <Clock size={16} className="text-sky-400 shrink-0" />
        <div className="flex-1"><div className="flex justify-between text-[12px] font-bold"><span className="text-zinc-300">רעננות המדידות</span><span className="text-sky-300">{daysSince == null ? "-" : daysSince === 0 ? "היום" : `לפני ${daysSince} ימים`}</span></div>
          <div className="h-1.5 rounded-full bg-zinc-900 mt-1.5 overflow-hidden"><div className="h-full rounded-full bg-sky-400" style={{ width: `${fresh}%`, boxShadow: "0 0 8px #38bdf8", transformOrigin: "right", animation: "fbGrow 1s ease-out both" }} /></div></div>
      </div>

      {/* 7: goals ladder */}
      {goalRows.length > 0 && (
        <div className="fb-card p-4" style={{ boxShadow: "0 0 0 1px #f59e0b33" }}>
          <div className="text-[13px] font-black text-white flex items-center gap-1.5 mb-3"><Target size={14} className="text-amber-400" /> יעדים קרובים</div>
          <div className="space-y-2.5">{goalRows.map(({ x, p }, i) => <div key={x.t.id}><div className="flex justify-between text-[11.5px] font-bold mb-1"><span className="text-zinc-300">{x.t.label}</span><span className="text-amber-300 tabular-nums">{p}%</span></div><div className="h-2 rounded-full bg-zinc-900 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${Math.max(3, p)}%`, background: "linear-gradient(270deg,#f59e0b,#fde047)", boxShadow: "0 0 10px #f59e0b", transformOrigin: "right", animation: `fbGrow 1s ease-out ${i * 0.12}s both` }} /></div></div>)}</div>
        </div>
      )}

      {/* 11: score histogram */}
      <div className="fb-card p-4" style={{ boxShadow: "0 0 0 1px #10b98133" }}>
        <div className="text-[13px] font-black text-white flex items-center gap-1.5 mb-3"><BarChart3 size={14} className="text-emerald-400" /> כל הציונים במבט אחד</div>
        <div className="flex items-end gap-1.5 h-24" dir="ltr">
          {sorted.map((x, i) => <div key={x.t.id} className="flex-1 flex flex-col items-center justify-end h-full gap-1"><span className="text-[9px] font-black text-zinc-400">{x.score}</span><div className="w-full rounded-t-md" style={{ height: `${Math.max(6, x.score)}%`, background: `linear-gradient(180deg, ${scoreColor(x.score)}, ${scoreColor(x.score)}55)`, boxShadow: `0 0 8px ${scoreColor(x.score)}66`, transformOrigin: "bottom", animation: `fbLine .8s ease-out ${i * 0.07}s both` }} /></div>)}
        </div>
      </div>

      {/* 9: heatmap */}
      <div className="fb-card p-4" style={{ boxShadow: "0 0 0 1px #22d3ee33" }}>
        <div className="flex justify-between items-center mb-2.5"><span className="text-[13px] font-black text-white flex items-center gap-1.5"><CalendarDays size={14} className="text-cyan-400" /> עקביות מדידות - 5 שבועות</span><span className="text-[10px] text-zinc-500 font-bold">{heat.filter((h) => h.n).length} ימים פעילים</span></div>
        <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(7, 1fr)" }}>
          {heat.map((h, i) => <div key={h.k} className="aspect-square rounded-md" style={{ background: h.n ? `rgba(34,211,238,${Math.min(1, 0.4 + h.n * 0.25)})` : "#111113", boxShadow: h.n ? "0 0 8px #22d3ee88" : "none", animation: `fbPop .4s ease-out ${i * 0.015}s both` }} />)}
        </div>
      </div>

      {/* 8: timeline */}
      {recent.length > 0 && (
        <div className="fb-card p-4" style={{ boxShadow: "0 0 0 1px #a78bfa33" }}>
          <div className="text-[13px] font-black text-white flex items-center gap-1.5 mb-3"><Clock size={14} className="text-violet-400" /> מדידות אחרונות</div>
          <div className="relative space-y-3">
            <div className="absolute right-[7px] top-2 bottom-2 w-px bg-violet-500/40" style={{ transformOrigin: "top", animation: "fbLine 1s ease-out both" }} />
            {recent.map((e, i) => <div key={i} className="relative flex items-center gap-3"><span className="relative w-[15px] h-[15px] rounded-full bg-black border-2 border-violet-400 shrink-0" style={{ boxShadow: "0 0 8px #a78bfa" }} /><span className="flex-1 text-[12.5px] font-bold text-zinc-200">{e.t.label}</span><span className="text-[11px] text-zinc-500 tabular-nums">{e.d.slice(5).split("-").reverse().join("/")}</span></div>)}
          </div>
        </div>
      )}

      {/* 14: test of the day */}
      <FbRipple className="fb-card p-4 flex items-center gap-3" style={{ boxShadow: "0 0 0 1px #10b98144", background: "linear-gradient(135deg,#10b98120,#07090a 70%)" }}>
        <span className="w-11 h-11 rounded-xl bg-black/60 flex items-center justify-center shrink-0" style={{ boxShadow: "0 0 0 1px #10b98166, 0 0 16px #10b98155" }}><testOfDay.t.icon size={20} className="text-emerald-400" /></span>
        <div className="flex-1"><div className="text-[10px] font-black tracking-[0.2em] text-emerald-400">המדד להיום</div><div className="text-[14px] font-black text-white">{testOfDay.t.label}</div><div className="text-[11px] text-zinc-500">{testOfDay.hist.length ? `${testOfDay.hist.length} מדידות עד כה` : "עוד לא נמדד, זה זמן טוב להתחיל"}</div></div>
      </FbRipple>

      {/* 13/15: color scale with marker */}
      <div className="fb-card p-4" style={{ boxShadow: "0 0 0 1px #3f3f4660" }}>
        <div className="text-[12px] font-black text-zinc-300 mb-3">איפה אתה על הסקאלה</div>
        <div className="relative h-3 rounded-full" style={{ background: `linear-gradient(270deg, ${FB_TIERS.map((t) => t[2]).join(",")})` }}>
          <span className="absolute -top-1.5 w-6 h-6 rounded-full bg-white border-4" style={{ right: `calc(${overallAvg}% - 12px)`, borderColor: hex, boxShadow: `0 0 14px ${hex}`, transition: "right 1s" }} />
        </div>
        <div className="flex justify-between text-[9.5px] text-zinc-600 font-bold mt-2.5"><span>0</span><span>50</span><span>100</span></div>
      </div>
    </div>
  );
}


function FitnessTab({ userId, showToast, goToHome }) {
  const [view, setView] = useState("table"); // 'table' | 'detail'
  const [allResults, setAllResults] = useState({}); // testId -> [{value,date}]
  const [loadingTable, setLoadingTable] = useState(true);
  const [activeTest, setActiveTest] = useState(null);
  const [fitnessHistory, setFitnessHistory] = useState([]);
  const [loadingFitness, setLoadingFitness] = useState(false);
  const [addingResult, setAddingResult] = useState(false);
  const [newResultVal, setNewResultVal] = useState("");
  const [newResultMin, setNewResultMin] = useState("");
  const [newResultSec, setNewResultSec] = useState("");
  const [savingResult, setSavingResult] = useState(false);
  const [editingPoint, setEditingPoint] = useState(null);
  const [confirmDeletePoint, setConfirmDeletePoint] = useState(null);
  const [sortMode, setSortMode] = useState("group"); // 'group' | 'weakest'
  const [goals, setGoals] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [goalInput, setGoalInput] = useState("");
  const [goalInputSec, setGoalInputSec] = useState("");
  const [goalCelebration, setGoalCelebration] = useState(null);
  const [aiTip, setAiTip] = useState("");
  const [goalEstimate, setGoalEstimate] = useState(null); // { text, loading } per active test
  const [loadingGoalEstimate, setLoadingGoalEstimate] = useState(false);
  const [loadingAiTip, setLoadingAiTip] = useState(false);

  async function refreshTable() {
    setLoadingTable(true);
    const [rows, goalMap] = await Promise.all([loadAllFitnessTests(userId), loadFitnessGoals(userId)]);
    const grouped = {};
    for (const r of rows) { (grouped[r.testType] ||= []).push(r); }
    setAllResults(grouped);
    setGoals(goalMap);
    setLoadingTable(false);
  }
  useEffect(() => { refreshTable(); }, [userId]);

  async function manualRefresh() {
    setRefreshing(true);
    await refreshTable();
    setTimeout(() => setRefreshing(false), 500);
    showToast("עודכן", "success");
  }

  function bestScoreFor(testId) {
    const hist = allResults[testId];
    if (!hist || hist.length === 0) return null;
    const t = FITNESS_TESTS.find((x) => x.id === testId);
    const best = t.unit === "time" ? Math.min(...hist.map((h) => h.value)) : Math.max(...hist.map((h) => h.value));
    return scoreForTest(testId, best);
  }
  function latestFor(testId) {
    const hist = allResults[testId];
    if (!hist || hist.length === 0) return null;
    return hist[hist.length - 1];
  }
  function isPersonalBestNow(testId) {
    const hist = allResults[testId];
    if (!hist || hist.length < 2) return false;
    const t = FITNESS_TESTS.find((x) => x.id === testId);
    const latest = hist[hist.length - 1].value;
    const bestOfAll = t.unit === "time" ? Math.min(...hist.map((h) => h.value)) : Math.max(...hist.map((h) => h.value));
    return latest === bestOfAll;
  }
  function goalProgressPct(testId) {
    const goal = goals[testId];
    const hist = allResults[testId];
    if (goal == null || !hist || hist.length === 0) return null;
    const t = FITNESS_TESTS.find((x) => x.id === testId);
    const baseline = hist[0].value;
    const current = t.unit === "time" ? Math.min(...hist.map((h) => h.value)) : Math.max(...hist.map((h) => h.value));
    if (baseline === goal) return 100;
    const pct = ((current - baseline) / (goal - baseline)) * 100;
    return Math.max(0, Math.min(100, Math.round(pct)));
  }
  function trendFor(testId) {
    const hist = allResults[testId];
    if (!hist || hist.length < 2) return null;
    const t = FITNESS_TESTS.find((x) => x.id === testId);
    const latest = hist[hist.length - 1].value;
    const prev = hist[hist.length - 2].value;
    if (latest === prev) return "same";
    return isImprovement(t.unit, latest, prev) ? "up" : "down";
  }
  function copySummary() {
    const lines = FITNESS_TESTS.map((t) => {
      const latest = latestFor(t.id);
      const score = bestScoreFor(t.id);
      return latest ? `${t.label}: ${formatTestValue(t.unit, latest.value)} (ציון ${score})` : `${t.label}: אין תוצאה`;
    });
    const text = `מד הכושר שלי - ציון כללי ${overallAvg} (${scoreRank(overallAvg)})\n\n${lines.join("\n")}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 1800);
    });
  }
  function openGoalEditor(t) {
    setEditingGoal(t);
    const existing = goals[t.id];
    if (existing != null) {
      if (t.unit === "time") {
        setGoalInput(String(Math.floor(existing / 60)));
        setGoalInputSec(String(Math.round(existing % 60)));
      } else {
        setGoalInput(String(existing));
        setGoalInputSec("");
      }
    } else {
      setGoalInput("");
      setGoalInputSec("");
    }
  }

  async function saveGoal() {
    const t = editingGoal;
    let val;
    if (t.unit === "time") {
      const m = parseInt(goalInput, 10) || 0;
      const s = parseInt(goalInputSec, 10) || 0;
      if (m === 0 && s === 0) { showToast("נא להזין זמן", "error"); return; }
      val = m * 60 + s;
    } else {
      val = parseInt(goalInput, 10);
      if (!val || val <= 0) { showToast("נא להזין ערך", "error"); return; }
    }
    await saveFitnessGoal(userId, t.id, val);
    setGoals((g) => ({ ...g, [t.id]: val }));
    setEditingGoal(null);
    setGoalInput(""); setGoalInputSec("");
    showToast("היעד נשמר", "success");
  }

  async function getAiTip() {
    setLoadingAiTip(true);
    setAiTip("");
    try {
      const sortedByScore = [...FITNESS_TESTS].map((t) => ({ t, score: bestScoreFor(t.id) })).filter((x) => x.score !== null).sort((a, b) => a.score - b.score);
      const weakest = sortedByScore.slice(0, 2);
      const summary = FITNESS_TESTS.map((t) => {
        const latest = latestFor(t.id);
        const goal = goals[t.id];
        if (!latest) return `${t.label}: אין תוצאה`;
        return `${t.label}: ${formatTestValue(t.unit, latest.value)} (ציון ${bestScoreFor(t.id)})${goal != null ? `, יעד: ${formatTestValue(t.unit, goal)}` : ""}`;
      }).join("; ");
      const weakestNames = weakest.map((x) => x.t.label).join(" ו-");
      const sys = "אתה מאמן כושר קרבי עילי, מקצועי ותומך, המתמחה בהכנה לגיבושים צבאיים. תן עצה קצרה, ממוקדת וישימה - עד 4 משפטים, בלי הקדמות מיותרות, מבוססת על עקרונות אימון מדעיים אך מוסברת בפשטות לבן נוער 16-19.";
      const userMsg = `אלו התוצאות והיעדים הנוכחיים שלי במד הכושר: ${summary}. המדדים הכי חלשים שלי הם ${weakestNames}. תן לי עצה ממוקדת איך להתקדם הכי מהר לעבר היעדים שלי, במיוחד במדדים החלשים.`;
      const reply = await aiChat(sys, userMsg, []);
      setAiTip(reply);
    } catch (e) {
      setAiTip("לא הצלחתי לקבל עצה כרגע - נסה שוב בעוד רגע.");
    } finally {
      setLoadingAiTip(false);
    }
  }

  const allScores = FITNESS_TESTS.map((t) => bestScoreFor(t.id) ?? 0);
  const overallAvg = Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length);

  async function openTest(t) {
    setActiveTest(t);
    setView("detail");
    setAddingResult(false);
    setGoalEstimate(null);
    setLoadingFitness(true);
    const rows = await loadFitnessTests(userId, t.id);
    setFitnessHistory(rows);
    setLoadingFitness(false);
  }

  if (view === "detail" && activeTest) {
    const t = activeTest;
    const latest = fitnessHistory[fitnessHistory.length - 1];
    const prev = fitnessHistory[fitnessHistory.length - 2];
    const improved = latest && prev ? isImprovement(t.unit, latest.value, prev.value) : null;
    const latestScore = latest ? scoreForTest(t.id, latest.value) : null;

    async function saveResult() {
      let val;
      if (t.unit === "time") {
        const m = parseInt(newResultMin, 10) || 0;
        const s = parseInt(newResultSec, 10) || 0;
        if (m === 0 && s === 0) { showToast("נא להזין זמן", "error"); return; }
        val = m * 60 + s;
      } else {
        val = parseInt(newResultVal, 10);
        if (!val || val <= 0) { showToast("נא להזין מספר חזרות", "error"); return; }
      }
      setSavingResult(true);
      try {
        if (editingPoint) {
          await updateFitnessTest(editingPoint.id, val, editingPoint.date);
          setFitnessHistory((prev) => prev.map((p) => p.id === editingPoint.id ? { ...p, value: val } : p));
          showToast("התוצאה עודכנה", "success");
        } else {
          const saved = await addFitnessTest(userId, { testType: t.id, value: val, date: toKey(new Date()) });
          setFitnessHistory((prev) => [...prev, saved]);
          setGoalEstimate(null);
          const goalVal = goals[t.id];
          const reachedGoal = goalVal != null && (t.unit === "time" ? val <= goalVal : val >= goalVal);
          if (reachedGoal) {
            setGoalCelebration(t);
          } else {
            showToast("התוצאה נשמרה", "success");
          }
        }
        setAddingResult(false);
        setEditingPoint(null);
        setNewResultVal(""); setNewResultMin(""); setNewResultSec("");
        refreshTable();
      } catch (e) {
        showToast("שגיאה בשמירה", "error");
      } finally {
        setSavingResult(false);
      }
    }

    async function getGoalEstimate() {
      const goalVal = goals[t.id];
      if (goalVal == null || fitnessHistory.length < 2) return;
      setLoadingGoalEstimate(true);
      setGoalEstimate(null);
      try {
        const sorted = [...fitnessHistory].sort((a, b) => new Date(a.date) - new Date(b.date));
        const first = sorted[0];
        const last = sorted[sorted.length - 1];
        const totalDays = Math.max(1, (new Date(last.date) - new Date(first.date)) / 86400000);
        const isTime = t.unit === "time";
        const changePerWeek = isTime
          ? ((first.value - last.value) / totalDays) * 7
          : ((last.value - first.value) / totalDays) * 7;
        const remaining = isTime ? (last.value - goalVal) : (goalVal - last.value);

        let mathSummary;
        if (remaining <= 0) {
          mathSummary = `כבר עמדת ביעד (${formatTestValue(t.unit, last.value)} מול יעד ${formatTestValue(t.unit, goalVal)}).`;
        } else if (changePerWeek <= 0) {
          mathSummary = `לפי הנתונים שלך, אין כרגע שיפור ברור (התוצאה האחרונה: ${formatTestValue(t.unit, last.value)}, לפני ${Math.round(totalDays)} ימים: ${formatTestValue(t.unit, first.value)}). אי אפשר להעריך זמן ריאלי בקצב הנוכחי.`;
        } else {
          const weeksNeeded = remaining / changePerWeek;
          mathSummary = `בקצב השיפור הנוכחי שלך (כ-${formatTestValue(t.unit, changePerWeek)} לשבוע, מבוסס על ${sorted.length} תוצאות ב-${Math.round(totalDays)} הימים האחרונים), נותרו כ-${remaining > 0 ? formatTestValue(t.unit, remaining) : ""} עד היעד, שזה בערך ${Math.max(1, Math.round(weeksNeeded))} שבועות בקצב הזה.`;
        }

        const sys = "אתה מאמן כושר קרבי עילי מקצועי. קיבלת הערכה מספרית מדויקת שכבר חושבה מנתונים אמיתיים - אל תמציא מספר אחר, תסביר את זה בפשטות ותוסיף המלצה קצרה (2-3 סוגי אימונים, לא רק כושר קרבי) שיעזרו להגיע ליעד מהר יותר. עד 4 משפטים, בלי הקדמות.";
        const userMsg = `המדד: ${t.label}. ${mathSummary} תסביר לי את זה בקצרה ותציע אימונים משלימים (מעבר לכושר קרבי) שיעזרו לי להתקדם מהר יותר למדד הזה.`;
        const reply = await aiChat(sys, userMsg, []);
        setGoalEstimate({ text: reply });
      } catch (e) {
        setGoalEstimate({ text: "לא הצלחתי לחשב הערכה כרגע - נסה שוב בעוד רגע." });
      } finally {
        setLoadingGoalEstimate(false);
      }
    }

    function openEdit(point) {
      setEditingPoint(point);
      setAddingResult(true);
      if (t.unit === "time") {
        setNewResultMin(String(Math.floor(point.value / 60)));
        setNewResultSec(String(Math.round(point.value % 60)));
      } else {
        setNewResultVal(String(point.value));
      }
    }

    async function deletePoint() {
      try {
        await deleteFitnessTest(userId, confirmDeletePoint.id);
        setFitnessHistory((prev) => prev.filter((p) => p.id !== confirmDeletePoint.id));
        showToast("התוצאה נמחקה", "success");
        refreshTable();
      } catch (e) {
        showToast("שגיאה במחיקה", "error");
      }
      setConfirmDeletePoint(null);
      setAddingResult(false);
      setEditingPoint(null);
    }

    return (
      <div className="p-4 max-w-lg mx-auto">
        <button onClick={() => setView("table")} className="flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 text-base font-bold mb-4">
          <ChevronRight size={16} /> חזרה לטבלה
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
            <t.icon size={22} className="text-emerald-400" />
          </div>
          <div className="text-xl font-black text-zinc-50">{t.label}</div>
        </div>

        {goals[t.id] != null && (
          <div className="rounded-2xl p-3.5 mb-4 flex items-center gap-3" style={{ background: "linear-gradient(120deg, #f59e0b20, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #f59e0b40 inset" }}>
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
              <Target size={16} className="text-amber-400" />
            </div>
            <div className="flex-1">
              <div className="text-[11px] font-bold text-amber-400/80 uppercase tracking-wide">היעד האישי שלך</div>
              <div className="text-[16px] font-black text-zinc-100">{formatTestValue(t.unit, goals[t.id])}</div>
            </div>
            <button onClick={() => openGoalEditor(t)} className="text-[11px] font-bold text-zinc-500 hover:text-zinc-300 shrink-0">שינוי</button>
          </div>
        )}

        {loadingFitness ? (
          <div className="text-center py-16 text-sm text-zinc-600">טוען...</div>
        ) : fitnessHistory.length === 0 ? (
          <div className="text-center py-10 text-sm text-zinc-600 bg-zinc-950 border border-zinc-800 rounded-2xl mb-4">עדיין אין תוצאות - תמלאו את הראשונה!</div>
        ) : (
          <div className="rounded-3xl overflow-hidden p-5 mb-4" style={{ background: "linear-gradient(160deg, #10b98118, transparent 55%), var(--card-base)", boxShadow: "0 0 0 1px #10b98130 inset" }}>
            <FitnessLineGraph points={fitnessHistory} unit={t.unit} onPointClick={openEdit} />
            <div className="text-[11px] text-zinc-600 text-center -mt-1 mb-1">הקישו על נקודה בגרף כדי לערוך אותה</div>
            <div className="flex items-end justify-between mt-2">
              <div>
                <div className="text-[11px] text-zinc-500 mb-1">התוצאה האחרונה</div>
                <div className="text-4xl font-black text-emerald-400 tabular-nums">{formatTestValue(t.unit, latest.value)}</div>
                <div className="text-[12px] text-zinc-500 mt-1">מולא בתאריך {latest.date} · ציון {latestScore}</div>
              </div>
              {improved !== null && (
                <div className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-bold ${improved ? "bg-emerald-500/15 text-emerald-400" : "bg-zinc-800 text-zinc-400"}`}>
                  <TrendingUp size={13} className={improved ? "" : "rotate-90"} /> {improved ? "שיפור!" : "המשך כך"}
                </div>
              )}
            </div>
          </div>
        )}

        {!loadingFitness && fitnessHistory.length >= 2 && goals[t.id] != null && (
          <div className="mb-4">
            {goalEstimate ? (
              <div className="rounded-2xl p-4" style={{ background: "linear-gradient(120deg, #a78bfa20, transparent 70%), var(--card-base-alt)", boxShadow: "0 0 0 1px #a78bfa35 inset" }}>
                <div className="flex items-center gap-2 mb-2">
                  <Bot size={14} className="text-violet-400 shrink-0" />
                  <span className="text-[13px] font-black text-zinc-100">כמה זמן עד היעד?</span>
                </div>
                <div className="text-[13px] text-zinc-300 leading-relaxed">{goalEstimate.text}</div>
                <button onClick={getGoalEstimate} className="text-[11px] font-bold text-violet-400 mt-2">חשב מחדש</button>
              </div>
            ) : (
              <GlowButton tone="ghost" icon={loadingGoalEstimate ? Loader2 : Bot} className="w-full" disabled={loadingGoalEstimate} onClick={getGoalEstimate}>
                {loadingGoalEstimate ? "מחשב הערכה..." : "כמה זמן ייקח לי להגיע ליעד?"}
              </GlowButton>
            )}
          </div>
        )}

        {addingResult ? (
          <Card className="p-4">
            <div className="text-base font-black text-zinc-100 mb-3">{editingPoint ? "עריכת תוצאה" : "תוצאה חדשה"}</div>
            {t.unit === "time" ? (
              <div className="flex gap-2 mb-3">
                <div className="flex-1">
                  <label className="text-[11px] text-zinc-500 font-semibold block mb-1">דקות</label>
                  <input type="number" value={newResultMin} onChange={(e) => setNewResultMin(e.target.value)} placeholder="0" className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
                </div>
                <div className="flex-1">
                  <label className="text-[11px] text-zinc-500 font-semibold block mb-1">שניות</label>
                  <input type="number" value={newResultSec} onChange={(e) => setNewResultSec(e.target.value)} placeholder="0" className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
                </div>
              </div>
            ) : (
              <div className="mb-3">
                <label className="text-[11px] text-zinc-500 font-semibold block mb-1">מספר חזרות</label>
                <input type="number" value={newResultVal} onChange={(e) => setNewResultVal(e.target.value)} placeholder="0" className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
              </div>
            )}
            <div className="flex gap-2">
              <GlowButton tone="ghost" className="flex-1" onClick={() => { setAddingResult(false); setEditingPoint(null); setNewResultVal(""); setNewResultMin(""); setNewResultSec(""); }}>ביטול</GlowButton>
              {editingPoint && (
                <GlowButton tone="red" icon={Trash2} onClick={() => setConfirmDeletePoint(editingPoint)}>מחק</GlowButton>
              )}
              <GlowButton tone="emerald" icon={savingResult ? Loader2 : Check} className="flex-1" disabled={savingResult} onClick={saveResult}>שמור</GlowButton>
            </div>
          </Card>
        ) : (
          <GlowButton tone="emerald" icon={Plus} className="w-full" onClick={() => { setEditingPoint(null); setNewResultVal(""); setNewResultMin(""); setNewResultSec(""); setAddingResult(true); }}>מלא תוצאה חדשה</GlowButton>
        )}

        {confirmDeletePoint && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm" dir="rtl" onClick={() => setConfirmDeletePoint(null)}>
            <div className="w-full sm:max-w-xs bg-zinc-950 border-2 border-red-500/40 rounded-t-3xl sm:rounded-3xl p-5" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2 text-red-400 font-black text-base mb-2">
                <Trash2 size={18} /> מחיקת תוצאה
              </div>
              <div className="text-sm text-zinc-400 mb-4">למחוק את התוצאה {formatTestValue(t.unit, confirmDeletePoint.value)} מתאריך {confirmDeletePoint.date}?</div>
              <div className="flex gap-2">
                <GlowButton tone="ghost" className="flex-1" onClick={() => setConfirmDeletePoint(null)}>ביטול</GlowButton>
                <GlowButton tone="red" icon={Trash2} className="flex-1" onClick={deletePoint}>מחק</GlowButton>
              </div>
            </div>
          </div>
        )}

        {goalCelebration && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85" dir="rtl" onClick={() => setGoalCelebration(null)}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, left: `${(i * 41) % 100}%`, top: "-5%",
                    backgroundColor: ["#f59e0b", "#fbbf24", "#10b981", "#34d399"][i % 4],
                    animation: `confettiFall ${2 + (i % 5) * 0.3}s ease-in ${(i % 6) * 0.12}s forwards`,
                  }}
                />
              ))}
            </div>
            <style>{`@keyframes confettiFall { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(70vh) rotate(360deg); opacity: 0; } }`}</style>
            <div className="relative flex flex-col items-center text-center px-6" onClick={(e) => e.stopPropagation()}>
              <div className="w-24 h-24 rounded-full bg-amber-400 flex items-center justify-center mb-4" style={{ boxShadow: "0 0 40px 10px rgba(251,191,36,0.5)" }}>
                <Target size={44} className="text-black" strokeWidth={2.5} />
              </div>
              <div className="text-2xl font-black text-white mb-1.5">היעד הושג! 🎉</div>
              <div className="text-[14px] text-zinc-300 mb-6">{goalCelebration.label} - עמדת ביעד שהצבת לעצמך</div>
              <GlowButton tone="emerald" icon={Check} onClick={() => setGoalCelebration(null)}>מעולה!</GlowButton>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="fx-root p-4 max-w-lg mx-auto fx-stagger relative" onPointerDown={(e) => fxTouchRing(e, scoreColor(overallAvg))}>
      <FxStyles />
      <FxAmbience hex={scoreColor(overallAvg)} hex2="#a855f7" hex3="#38bdf8" icons={[Trophy, TrendingUp, Target]} particles={10} />
      <FxScrollBar hex={scoreColor(overallAvg)} />
      <style>{`
        @keyframes fitDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(6px,-10px); opacity: 0.6; } }
        @keyframes fitHueShift { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.85; } }
        @keyframes fitRankPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.15); } 50% { box-shadow: 0 0 0 5px rgba(255,255,255,0); } }
        @keyframes fitCardFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fitGroupRing { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes fitShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
        @keyframes fitPbGlow { 0%, 100% { filter: drop-shadow(0 0 4px currentColor); } 50% { filter: drop-shadow(0 0 10px currentColor); } }
      `}</style>
      <div className="flex items-center justify-between mb-4">
        <div className="text-xl font-black text-zinc-50">מד הכושר</div>
        <div className="flex items-center gap-2">
          <button aria-label="העתק" onClick={copySummary} className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center active:scale-90 transition">
            {copiedSummary ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} className="text-zinc-400" />}
          </button>
          <button aria-label="רענן מדדים" onClick={manualRefresh} className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center active:scale-90 transition">
            <Loader2 size={15} className={`text-zinc-400 ${refreshing ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {(
        <div {...fxTilt(6)} className="relative rounded-3xl overflow-hidden p-6 mb-5 flex flex-col items-center tech-grid" style={{ ...fxTiltStyle, background: `linear-gradient(160deg, ${scoreColor(overallAvg)}20, transparent 60%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${scoreColor(overallAvg)}45 inset` }}>
          <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full blur-3xl opacity-25 pointer-events-none" style={{ backgroundColor: scoreColor(overallAvg), animation: "fitHueShift 5s ease-in-out infinite" }} />
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className="absolute rounded-full" style={{ width: 2, height: 2, backgroundColor: scoreColor(overallAvg), left: `${(i * 29 + 8) % 92}%`, top: `${(i * 21 + 6) % 80}%`, opacity: 0.4, animation: `fitDust ${5 + (i % 3)}s ease-in-out ${i * 0.35}s infinite` }} />
            ))}
          </div>
          <FxFrame hex={scoreColor(overallAvg)} hex2="#a855f7" radius="1.5rem" />
          <FxSpot />
          {[["top-2 right-2", "border-t-2 border-r-2"], ["top-2 left-2", "border-t-2 border-l-2"], ["bottom-2 right-2", "border-b-2 border-r-2"], ["bottom-2 left-2", "border-b-2 border-l-2"]].map(([pos, border], i) => (
            <div key={i} className={`absolute ${pos} w-4 h-4 ${border} pointer-events-none opacity-40`} style={{ borderColor: scoreColor(overallAvg) }} />
          ))}
          <div className="relative text-[12px] font-bold text-zinc-400 mb-2">ציון כושר כללי</div>
          <div className="relative" style={{ width: 130, height: 130 }}>
            <svg viewBox="0 0 130 130" className="-rotate-90">
              <circle cx="65" cy="65" r="56" fill="none" stroke="#27272a" strokeWidth="9" />
              <circle cx="65" cy="65" r="56" fill="none" stroke={scoreColor(overallAvg)} strokeWidth="9" strokeDasharray={`${(overallAvg / 100) * 2 * Math.PI * 56} 999`} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 6px ${scoreColor(overallAvg)})`, transition: "stroke-dasharray 1.2s cubic-bezier(0.16, 1, 0.3, 1)" }} />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatedNumber value={overallAvg} className="text-4xl font-black text-white tabular-nums" />
            </div>
          </div>
          <span className="relative mt-3 rounded-full px-3 py-1 text-[12px] font-black" style={{ backgroundColor: `${scoreColor(overallAvg)}25`, color: scoreColor(overallAvg), animation: "fitRankPulse 2.2s ease-in-out infinite" }}>{scoreRank(overallAvg)}</span>
          <div className="relative text-[11px] text-zinc-500 mt-2">מבוסס על התוצאה הטובה ביותר בכל מדד</div>
        </div>
      )}

      {!loadingTable && <FitnessBoost allResults={allResults} goals={goals} overallAvg={overallAvg} bestScoreFor={bestScoreFor} latestFor={latestFor} trendFor={trendFor} isPersonalBestNow={isPersonalBestNow} goalProgressPct={goalProgressPct} />}

      {!loadingTable && (() => {
        const scored = FITNESS_TESTS.map((t) => ({ t, score: bestScoreFor(t.id) })).filter((x) => x.score !== null);
        if (scored.length === 0) return null;
        const weakest = scored.sort((a, b) => a.score - b.score)[0];
        const bankCat = TEST_TO_BANK_CATEGORY[weakest.t.id];
        return (
          <div className="rounded-2xl p-4 mb-4" style={{ background: "linear-gradient(160deg, #a78bfa20, transparent 60%), var(--card-base-alt)", boxShadow: "0 0 0 1px #a78bfa35 inset" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0">
                <Bot size={15} className="text-violet-400" />
              </div>
              <div className="text-[14px] font-black text-zinc-100">עוזר AI אישי</div>
            </div>

            {bankCat && (
              <button onClick={() => { goToHome?.(); showToast(`חפשו את "${bankCat}" במאגר האימונים`, "info"); }} className="w-full flex items-center gap-2.5 rounded-xl bg-black/40 p-2.5 mb-2.5 text-right">
                <Target size={14} className="text-amber-400 shrink-0" />
                <span className="flex-1 text-[12px] text-zinc-300">המדד החלש ביותר שלכם: <b className="text-zinc-100">{weakest.t.label}</b> - מומלץ להתאמן על "{bankCat}"</span>
                <ChevronLeft size={14} className="text-zinc-500 shrink-0" />
              </button>
            )}

            {aiTip ? (
              <div className="text-[13px] text-zinc-300 leading-relaxed bg-black/40 rounded-xl p-3">{aiTip}</div>
            ) : (
              <GlowButton tone="ghost" icon={loadingAiTip ? Loader2 : Bot} className="w-full" disabled={loadingAiTip} onClick={getAiTip}>
                {loadingAiTip ? "חושב..." : "קבל עצה אישית מה-AI"}
              </GlowButton>
            )}
          </div>
        );
      })()}

      {!loadingTable && (() => {
        const scoredGroups = FITNESS_GROUPS.map((g) => {
          const vals = g.tests.map((tid) => bestScoreFor(tid)).filter((x) => x != null);
          return { label: g.label.replace("כוח ", "").replace("סיבולת ", ""), value: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length / 100 : 0, hex: g.hex };
        });
        if (scoredGroups.every((g) => g.value === 0)) return null;
        return (
          <div className="mb-4">
            <FxSectionHead icon={Activity} title="מאזן קבוצות" hex="#a855f7" />
            <div className="rounded-2xl p-3 mt-2" style={{ background: "var(--card-base-alt)", boxShadow: "0 0 0 1px #3f3f4660 inset" }}>
              <FxRadar items={scoredGroups} size={190} hex="#a855f7" />
            </div>
          </div>
        );
      })()}

      <div className="flex bg-zinc-900 rounded-xl p-1 gap-1 mb-4">
        {[["group", "לפי קבוצה"], ["weakest", "החלש ביותר קודם"]].map(([id, label]) => (
          <button key={id} onClick={() => setSortMode(id)} className={`flex-1 rounded-lg py-2 text-[12px] font-bold transition ${sortMode === id ? "bg-emerald-500 text-black" : "text-zinc-400"}`}>{label}</button>
        ))}
      </div>

      {loadingTable ? (
        <div className="text-center py-16 text-sm text-zinc-600">טוען...</div>
      ) : (
        <div className="space-y-5">
          {(sortMode === "weakest"
            ? [{ label: "כל המדדים - מהחלש לחזק", tests: [...FITNESS_TESTS].sort((a, b) => (bestScoreFor(a.id) ?? 0) - (bestScoreFor(b.id) ?? 0)).map((t) => t.id), hex: "#ef4444", icon: TrendingUp }]
            : FITNESS_GROUPS
          ).map((group, gi) => (
            <div key={group.label}>
              <div className="flex items-center gap-2 mb-2.5">
                <div className="relative w-8 h-8 shrink-0">
                  <svg viewBox="0 0 32 32" className="absolute inset-0" style={{ animation: "fitGroupRing 7s linear infinite" }}>
                    <circle cx="16" cy="16" r="14" fill="none" stroke={group.hex} strokeWidth="1.5" strokeDasharray="8 80" strokeLinecap="round" opacity="0.6" />
                  </svg>
                  <div className="absolute inset-[3px] rounded-lg flex items-center justify-center" style={{ backgroundColor: `${group.hex}22` }}>
                    <group.icon size={13} style={{ color: group.hex }} />
                  </div>
                </div>
                <span className="text-base font-black text-zinc-100">{group.label}</span>
                <div className="flex-1 h-px rounded-full" style={{ background: `linear-gradient(90deg, ${group.hex}50, transparent)` }} />
              </div>
              <div className="space-y-2">
                {group.tests.map((testId, ti) => {
                  const t = FITNESS_TESTS.find((x) => x.id === testId);
                  const latest = latestFor(testId);
                  const score = bestScoreFor(testId);
                  const goal = goals[testId];
                  const goalPct = goalProgressPct(testId);
                  const trend = trendFor(testId);
                  const pb = isPersonalBestNow(testId);
                  return (
                    <div key={testId} {...fxTilt(5)} className="relative rounded-2xl overflow-hidden" style={{ ...fxTiltStyle, background: `linear-gradient(120deg, ${group.hex}14, transparent 70%), var(--card-base-alt)`, boxShadow: pb ? `0 0 0 1.5px ${group.hex}70 inset, 0 0 14px 0 ${group.hex}30` : `0 0 0 1px ${group.hex}25 inset`, animation: `fitCardFadeUp 0.35s ease-out ${(gi * 3 + ti) * 0.04}s both` }}>
                      {pb && (
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <div className="absolute inset-y-0 w-1/4" style={{ background: `linear-gradient(90deg, transparent, ${group.hex}22, transparent)`, animation: "fitShimmer 3.5s ease-in-out infinite" }} />
                        </div>
                      )}
                      <FxSpot />
                      <button onClick={() => openTest(t)} className="relative w-full flex items-center gap-3 p-3.5 text-right">
                        {score != null ? (
                          <FxRing size={40} stroke={3} pct={score} hex={group.hex}>
                            <t.icon size={15} style={{ color: group.hex }} />
                          </FxRing>
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center shrink-0" style={{ boxShadow: `0 0 0 1px ${group.hex}40 inset` }}>
                            <t.icon size={18} style={{ color: group.hex }} />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[14px] font-bold text-zinc-200">{t.label}</span>
                            {pb && <Trophy size={12} className="text-amber-400" style={{ animation: "fitPbGlow 2s ease-in-out infinite" }} />}
                            {trend === "up" && <TrendingUp size={12} className="text-emerald-400" />}
                            {trend === "down" && <TrendingUp size={12} className="text-red-400 rotate-180" />}
                          </div>
                          {latest ? (
                            <>
                              <div className="text-[12px] text-zinc-500 mb-1">
                                {formatTestValue(t.unit, latest.value)}
                                {goal != null && <span className="text-zinc-600"> · יעד {formatTestValue(t.unit, goal)}</span>}
                              </div>
                              <ScoreBar score={score} />
                              {goalPct != null && (
                                <div className="mt-1.5">
                                  <div className="flex items-center justify-between text-[10px] text-amber-400/80 mb-0.5">
                                    <span>התקדמות ליעד</span>
                                    <span className="font-bold">{goalPct}%</span>
                                  </div>
                                  <div className="relative h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                                    <div className="h-full rounded-full bg-amber-400" style={{ width: `${goalPct}%`, transition: "width 0.8s ease-out", boxShadow: "0 0 6px #fbbf24" }} />
                                  </div>
                                </div>
                              )}
                            </>
                          ) : (
                            <div className="text-[12px] text-zinc-600">אין עדיין תוצאה - הקישו למילוי</div>
                          )}
                        </div>
                        {score !== null ? <ScoreCircle score={score} size={48} isPersonalBest={pb} /> : <ChevronLeft size={17} className="text-zinc-600 shrink-0" />}
                      </button>
                      <button
                        onClick={() => openGoalEditor(t)}
                        className="relative w-full flex items-center justify-center gap-1.5 py-2 text-[11px] font-bold text-zinc-500 border-t border-zinc-800/80"
                      >
                        <Target size={11} /> {goal != null ? "עדכן יעד אישי" : "הגדר יעד אישי"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {editingGoal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm" dir="rtl" onClick={() => setEditingGoal(null)}>
          <div className="w-full sm:max-w-xs bg-zinc-950 border-2 border-emerald-500/40 rounded-t-3xl sm:rounded-3xl p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2 text-emerald-400 font-black text-base mb-3">
              <Target size={18} /> יעד אישי - {editingGoal.label}
            </div>
            {editingGoal.unit === "time" ? (
              <div className="flex gap-2 mb-4">
                <div className="flex-1">
                  <label className="text-[11px] text-zinc-500 font-semibold block mb-1">דקות</label>
                  <input type="number" value={goalInput} onChange={(e) => setGoalInput(e.target.value)} placeholder="0" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
                </div>
                <div className="flex-1">
                  <label className="text-[11px] text-zinc-500 font-semibold block mb-1">שניות</label>
                  <input type="number" value={goalInputSec} onChange={(e) => setGoalInputSec(e.target.value)} placeholder="0" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
                </div>
              </div>
            ) : (
              <div className="mb-4">
                <label className="text-[11px] text-zinc-500 font-semibold block mb-1">מספר חזרות</label>
                <input type="number" value={goalInput} onChange={(e) => setGoalInput(e.target.value)} placeholder="0" className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2.5 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
              </div>
            )}
            <div className="flex gap-2">
              <GlowButton tone="ghost" className="flex-1" onClick={() => setEditingGoal(null)}>ביטול</GlowButton>
              <GlowButton tone="emerald" icon={Check} className="flex-1" onClick={saveGoal}>שמור יעד</GlowButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================== INSTALL + OFFLINE ============================== */
// The app is a PWA: it can be installed to the home screen and opens offline (shell only).
// This just surfaces that to the user.
let _installPromptEvent = null;
const _installListeners = new Set();
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); _installPromptEvent = e; _installListeners.forEach((f) => f()); });
  window.addEventListener("appinstalled", () => { _installPromptEvent = null; _installListeners.forEach((f) => f()); });
}
function useInstallState() {
  const [, force] = useState(0);
  useEffect(() => { const f = () => force((n) => n + 1); _installListeners.add(f); return () => _installListeners.delete(f); }, []);
  const standalone = typeof window !== "undefined" && (window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone === true);
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  return { standalone, canPrompt: !!_installPromptEvent, isIos, prompt: async () => { const ev = _installPromptEvent; if (!ev) return; ev.prompt(); try { await ev.userChoice; } catch (e) {} _installPromptEvent = null; _installListeners.forEach((f) => f()); } };
}
function InstallCard() {
  const { standalone, canPrompt, isIos, prompt } = useInstallState();
  if (standalone || (!canPrompt && !isIos)) return null;
  return (
    <div className="relative rounded-2xl overflow-hidden p-3.5 flex items-center gap-3" style={{ background: "linear-gradient(120deg, #22d3ee1c, transparent 75%), var(--card-base)", boxShadow: "0 0 0 1.5px #22d3ee45 inset" }}>
      <HudCorners hex="#22d3ee" corners={2} inset={7} />
      <div className="relative w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#22d3ee1f" }}><Zap size={19} className="text-cyan-300" /></div>
      <div className="relative flex-1 min-w-0">
        <div className="text-[13px] font-black text-zinc-100">התקן את האפליקציה</div>
        <div className="text-[11px] text-zinc-400 leading-snug">{canPrompt ? "פתיחה במסך מלא ישר ממסך הבית, וגם בלי חיבור לרשת" : "בספארי: לחץ על שיתוף ואז על \"הוסף למסך הבית\""}</div>
      </div>
      {canPrompt && <button onClick={prompt} className="relative rounded-xl px-3 py-2 text-[12px] font-black text-black active:scale-95 transition" style={{ background: "linear-gradient(135deg, #22d3ee, #a855f7)" }}>התקן</button>}
    </div>
  );
}

// Full-screen "install as a separate app" welcome shown on first open in a mobile browser.
// Visual: aurora + particles + tilting phone mockup + glass step cards. Psychology: goal-gradient
// progress, risk reversal, identity framing, warm time-aware greeting, positive reinforcement, guilt-free skip.
const IG_KEY = "sayert_install_skip";
const IG_CSS = `
@keyframes igUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes igGlow{0%,100%{box-shadow:0 0 30px #14b8a655}50%{box-shadow:0 0 64px #14b8a6aa}}
@keyframes igAurora{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(30px,-20px) scale(1.2)}}
@keyframes igFloat{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-10px) rotate(-4deg)}}
@keyframes igShine{0%{transform:translateX(140%) skewX(-18deg)}100%{transform:translateX(-340%) skewX(-18deg)}}
@keyframes igRing{0%{transform:scale(1);opacity:.6}100%{transform:scale(1.7);opacity:0}}
@keyframes igPoint{0%,100%{transform:translate(0,0)}50%{transform:translate(-6px,-8px)}}
@keyframes igRise{0%{transform:translateY(0);opacity:0}15%{opacity:.8}100%{transform:translateY(-120px);opacity:0}}
@keyframes igPop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}
@keyframes igGrad{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes igBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
`;
function InstallGate() {
  const { standalone, canPrompt, isIos, prompt } = useInstallState();
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const touchMac = typeof navigator !== "undefined" && /Macintosh/.test(ua) && navigator.maxTouchPoints > 1; // iPadOS reports a Mac user agent
  const isMobile = /Android|iPhone|iPad|iPod/i.test(ua) || touchMac;
  const isIosDev = isIos || touchMac;
  const isEdge = /Edg\//.test(ua), isFirefox = /Firefox\//.test(ua);
  const isSafariDesk = !isMobile && /Safari\//.test(ua) && !/Chrome\/|Chromium\/|Edg\//.test(ua);
  const inApp = /FBAN|FBAV|Instagram|Line\/|WhatsApp|Telegram|; wv\)/i.test(ua);
  const iosNotSafari = isIosDev && /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
  const recent = (k, ms) => { try { const t = parseInt(localStorage.getItem(k) || "0", 10); return !!t && Date.now() - t < ms; } catch (e) { return false; } };
  // "installed" is remembered per device/browser so opening the site in a normal tab afterwards doesn't nag again.
  const [skipped, setSkipped] = useState(() => recent(IG_KEY, 3 * 86400000) || recent("sayert_installed", 90 * 86400000));
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0);
  const [secs, setSecs] = useState(10);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  useEffect(() => { if (standalone) { try { localStorage.setItem("sayert_installed", String(Date.now())); } catch (e) {} } }, [standalone]);
  useEffect(() => { const f = () => { setDone(true); try { localStorage.setItem("sayert_installed", String(Date.now())); } catch (e) {} }; window.addEventListener("appinstalled", f); return () => window.removeEventListener("appinstalled", f); }, []);
  useEffect(() => { const t = setInterval(() => setSecs((x) => (x > 3 ? x - 1 : 10)), 1000); return () => clearInterval(t); }, []);
  if (standalone || skipped) return null;
  const skip = () => { try { localStorage.setItem(IG_KEY, String(Date.now())); } catch (e) {} setSkipped(true); };
  const hr = new Date().getHours();
  const hello = hr < 5 ? "לילה טוב" : hr < 12 ? "בוקר טוב" : hr < 17 ? "צהריים טובים" : hr < 21 ? "ערב טוב" : "לילה טוב";
  const hap = (p = 10) => { try { navigator.vibrate?.(p); } catch (e) {} };
  const celebrate = (e) => { try { fxConfetti(["#14b8a6", "#22c55e", "#ffffff", "#fbbf24"], { x: e?.clientX ?? window.innerWidth / 2, y: e?.clientY ?? 300, count: 30 }); } catch (er) {} };
  const stepsDesk = isSafariDesk
    ? [[Share2, "לחץ על כפתור השיתוף", "בסרגל הכלים של ספארי"], [PlusSquare, "בחר \"הוסף ל-Dock\"", "תפריט Mac Sonoma ומעלה"], [Check, "לחץ \"הוסף\"", "והאפליקציה תופיע ב-Dock"]]
    : [[Download, "חפש את אייקון ההתקנה", "בקצה שורת הכתובת (מסך עם חץ)"], [PlusSquare, "לחץ \"התקן\"", "או תפריט ⋮ ← \"התקן את SayertTracking\""], [Check, "אשר", "האפליקציה תיפתח בחלון משלה"]];
  const stepsIos = [[Share2, "לחץ על כפתור השיתוף", "בתחתית ספארי (ריבוע עם חץ)"], [PlusSquare, "בחר \"הוסף למסך הבית\"", "אם לא רואים - גלול ברשימה"], [Check, "לחץ \"הוסף\"", "בפינה העליונה"]];
  const stepsAnd = [[MoreVertical, "פתח את תפריט הדפדפן", "שלוש הנקודות בפינה"], [Download, "בחר \"התקן אפליקציה\"", "או \"הוסף למסך הבית\""], [Check, "אשר", "זהו, סיימנו"]];
  const manual = isIosDev || !canPrompt;
  const steps = isIosDev ? stepsIos : !isMobile ? stepsDesk : stepsAnd;
  const allDone = done || step >= steps.length;
  const pct = allDone ? 100 : Math.round((step / steps.length) * 100);
  const perks = !isMobile
    ? [[Maximize2, "חלון משלה", "בלי לשוניות דפדפן", "#14b8a6"], [Zap, "פתיחה מהירה", "משולחן העבודה / סרגל", "#fbbf24"], [Gauge, "גם בלי רשת", "נשמר במחשב", "#38bdf8"]]
    : [[Maximize2, "מסך מלא", "בלי שורת כתובת", "#14b8a6"], [Zap, "פתיחה מהירה", "אייקון במסך הבית", "#fbbf24"], [Gauge, "גם בלי רשת", "נשמר במכשיר", "#38bdf8"]];
  const onNext = (e) => { hap([12, 30, 12]); const n = step + 1; setStep(n); if (n >= steps.length) celebrate(e); };
  const doInstall = async (e) => { hap(15); await prompt(); celebrate(e); };
  return (
    <div className="fixed inset-0 z-[9999] overflow-y-auto" dir="rtl" style={{ background: "#04070a" }}>
      <style>{IG_CSS}</style>
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute w-[420px] h-[420px] rounded-full blur-3xl opacity-40" style={{ top: -140, right: -120, background: "#0f766e", animation: "igAurora 11s ease-in-out infinite" }} />
        <div className="absolute w-[360px] h-[360px] rounded-full blur-3xl opacity-25" style={{ bottom: -120, left: -120, background: "#2563eb", animation: "igAurora 14s ease-in-out infinite reverse" }} />
        {Array.from({ length: 9 }).map((_, i) => <span key={i} className="absolute w-[3px] h-[3px] rounded-full bg-teal-200" style={{ left: `${8 + i * 10.5}%`, bottom: `${6 + (i * 13) % 40}%`, animation: `igRise ${5 + (i % 4)}s ease-out ${i * 0.7}s infinite` }} />)}
      </div>

      <div className="relative mx-auto max-w-[448px] min-h-full px-5 pt-7 pb-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full pl-4 pr-2 py-1.5 text-[14px] font-black text-teal-50 backdrop-blur" style={{ background: "linear-gradient(120deg,#14b8a62e,#22c55e1a)", boxShadow: "0 0 0 1px #5eead455, 0 6px 22px -8px #14b8a6", animation: "igUp .6s ease-out both" }}>
          <span className="w-7 h-7 rounded-full flex items-center justify-center text-[15px]" style={{ background: "#14b8a633" }}>{hr < 5 || hr >= 21 ? "🌙" : hr < 12 ? "🌅" : hr < 17 ? "☀️" : "🌆"}</span>{hello}
        </div>

        <div className="relative mt-10" onTouchMove={(e) => { const t = e.touches[0]; setTilt({ x: ((t.clientX / window.innerWidth) - 0.5) * 16, y: ((t.clientY / window.innerHeight) - 0.5) * -16 }); }} style={{ perspective: 700, animation: "igUp .7s ease-out .1s both" }}>
          <span className="absolute inset-0 m-auto w-28 h-28 rounded-[2rem]" style={{ border: "2px solid #14b8a6", animation: "igRing 2.6s ease-out infinite" }} />
          <div style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`, transition: "transform .2s" }}>
            <div className="relative w-[104px] h-[104px] rounded-[1.9rem] overflow-hidden" style={{ animation: "igGlow 3s ease-in-out infinite, igFloat 5s ease-in-out infinite" }}>
              <img src="./icons/icon-192.png" alt="" className="w-full h-full object-cover" />
              <span className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.4),transparent)", animation: "igShine 3.8s ease-in-out infinite" }} />
            </div>
          </div>
        </div>

        <h1 className="mt-5 text-[27px] font-black leading-[1.3]" style={{ background: "linear-gradient(90deg,#ffffff,#5eead4,#86efac,#ffffff)", backgroundSize: "300% 100%", WebkitBackgroundClip: "text", color: "transparent", animation: "igGrad 6s ease-in-out infinite, igUp .7s ease-out .15s both" }}>{allDone ? "מעולה, כמעט שם!" : (isMobile ? "האימון הבא שלך, במרחק לחיצה" : "הפוך את המעטפת לאפליקציה במחשב")}</h1>
        <p className="mt-2.5 text-[15px] leading-[1.7] text-zinc-300 max-w-[330px]" style={{ animation: "igUp .7s ease-out .2s both" }}>{allDone ? (done ? "האפליקציה הותקנה. מחפשים את האייקון אצלך במכשיר." : "אחרי האישור, האפליקציה תופיע אצלך ותיפתח בלחיצה אחת.") : "מי שמתאמן ליחידות עילית צריך את הכלים תמיד ביד. מתקינים פעם אחת - והמעטפת נפתחת כמו אפליקציה אמיתית."}</p>

        {!allDone && <div className="mt-4 flex flex-wrap justify-center gap-2" style={{ animation: "igUp .7s ease-out .25s both" }}>
          {[["⏱", `${secs} שניות`], [manual ? "3 צעדים" : "לחיצה אחת", ""], ["חינם", ""]].map(([a2, b2], i) => <span key={i} className="rounded-full px-3 py-1 text-[12px] font-bold text-teal-100" style={{ background: "#14b8a61c", boxShadow: "0 0 0 1px #14b8a655" }}>{a2} {b2}</span>)}
        </div>}

        {!allDone && <div className="w-full grid grid-cols-3 gap-2.5 mt-6">{perks.map(([Ic, t, d, c], i) => <div key={t} className="rounded-2xl px-2 py-3.5 backdrop-blur" style={{ background: `${c}12`, boxShadow: `0 0 0 1px ${c}44`, animation: `igUp .6s ease-out ${0.3 + i * 0.08}s both` }}><div className="w-9 h-9 rounded-full mx-auto flex items-center justify-center" style={{ background: `${c}22` }}><Ic size={18} style={{ color: c }} /></div><div className="text-[13px] font-black text-white mt-2">{t}</div><div className="text-[11.5px] text-zinc-400 mt-0.5 leading-snug">{d}</div></div>)}</div>}

        {!inApp && !isIosDev && canPrompt && !allDone && (
          <div className="w-full mt-7">
            <button onClick={doInstall} className="relative overflow-hidden w-full h-16 rounded-[1.4rem] text-[18px] font-black text-black flex items-center justify-center gap-2.5 active:scale-[0.97] transition" style={{ background: "linear-gradient(135deg,#2dd4bf,#4ade80)", boxShadow: "0 10px 40px -8px #14b8a6, 0 0 0 1px #99f6e4 inset", animation: "igGlow 2.5s ease-in-out infinite" }}>
              <span className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)", animation: "igShine 3s ease-in-out infinite" }} />
              <Download size={22} />התקן עכשיו
            </button>
          </div>
        )}

        {!allDone && isFirefox && !isMobile && <div className="w-full mt-6 rounded-2xl p-4 text-right text-[14px] leading-[1.7] text-amber-100" style={{ background: "#f59e0b14", boxShadow: "0 0 0 1px #f59e0b55" }}>Firefox במחשב לא תומך בהתקנת אפליקציות. פתח את הכתובת ב-<b>Chrome</b> או <b>Edge</b> כדי להתקין.</div>}

        {!allDone && inApp && <div className="w-full mt-6 rounded-2xl p-4 text-right text-[14px] leading-[1.7] text-amber-100" style={{ background: "#f59e0b14", boxShadow: "0 0 0 1px #f59e0b55" }}>פתחת את הקישור בתוך אפליקציה אחרת. נפתח אותו בדפדפן: תפריט ⋮ ← <b>"פתח בדפדפן"</b> ({isIosDev ? "ספארי" : "Chrome"}) ואז מתקינים.</div>}

        {!inApp && manual && !done && !(isFirefox && !isMobile) && (
          <div className="w-full mt-6 text-right">
            {iosNotSafari && <div className="rounded-2xl p-3.5 mb-3 text-[14px] leading-[1.7] text-amber-100" style={{ background: "#f59e0b14", boxShadow: "0 0 0 1px #f59e0b55" }}>באייפון אפשר להתקין רק דרך <b>ספארי</b>. מעתיקים את הקישור ופותחים אותו שם.</div>}
            <div className="flex items-center justify-between text-[12.5px] font-bold mb-2"><span className="text-teal-200">{allDone ? "כל הכבוד, סיימת!" : `שלב ${step + 1} מתוך ${steps.length}`}</span><span className="text-zinc-400">{pct}%</span></div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden mb-4"><div className="h-full rounded-full" style={{ width: `${Math.max(pct, 6)}%`, background: "linear-gradient(90deg,#14b8a6,#4ade80)", boxShadow: "0 0 12px #14b8a6", transition: "width .6s cubic-bezier(.2,.8,.2,1)" }} /></div>
            <div className="space-y-3">
              {steps.map(([Ic, t, d], i) => { const on = i === step, ok = i < step; return (
                <div key={t} className="relative rounded-[1.3rem] p-4 flex items-center gap-3.5 transition-all duration-500" style={{ background: on ? "#14b8a61f" : ok ? "#22c55e12" : "#ffffff08", boxShadow: on ? "0 0 0 1.5px #14b8a6, 0 12px 32px -12px #14b8a6" : ok ? "0 0 0 1px #22c55e66" : "0 0 0 1px #27272a", opacity: !on && !ok ? 0.65 : 1, transform: on ? "scale(1.02)" : "none" }}>
                  <div className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: ok ? "#22c55e" : "#00000066" }}>
                    {ok ? <Check size={22} className="text-black" strokeWidth={3.5} style={{ animation: "igPop .45s ease-out" }} /> : <Ic size={22} className={on ? "text-teal-200" : "text-zinc-500"} />}
                    {on && isIos && i === 0 && <span className="absolute -bottom-3 -left-2 text-[22px]" style={{ animation: "igPoint 1.2s ease-in-out infinite" }}>👆</span>}
                  </div>
                  <div className="flex-1 min-w-0"><div className="text-[17px] font-black text-white leading-snug">{t}</div><div className="text-[13px] text-zinc-400 leading-snug mt-0.5">{d}</div></div>
                </div>); })}
            </div>
            {step < steps.length && <button onClick={onNext} className="relative overflow-hidden w-full h-14 rounded-[1.3rem] mt-5 text-[16.5px] font-black text-black active:scale-[0.97] transition" style={{ background: "linear-gradient(135deg,#2dd4bf,#4ade80)", boxShadow: "0 8px 30px -8px #14b8a6" }}>
              <span className="absolute inset-y-0 w-1/4" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent)", animation: "igShine 3.2s ease-in-out infinite" }} />עשיתי, המשך ✓</button>}
          </div>
        )}

        {!allDone && <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[12.5px] text-zinc-400" style={{ animation: "igUp .7s ease-out .5s both" }}><span>✓ בלי חנות אפליקציות</span><span>✓ בלי הרשאות מיוחדות</span><span>✓ אפשר להסיר בכל רגע</span><span className="basis-full">🔒 חיבור מוצפן, והנתונים האישיים שלך מוגנים בהרשאות לכל משתמש</span></div>}

        <div className="mt-auto pt-7 w-full">
          {allDone ? <button onClick={(e) => { celebrate(e); skip(); }} className="w-full h-14 rounded-[1.3rem] text-[16px] font-black text-black" style={{ background: "linear-gradient(135deg,#2dd4bf,#4ade80)" }}>מעולה, ממשיכים</button> : <button onClick={skip} className="w-full h-12 rounded-[1.2rem] text-[14.5px] font-bold text-zinc-300 active:scale-[0.97] transition" style={{ background: "#ffffff0d", boxShadow: "0 0 0 1px #3f3f46" }}>אולי אחר כך, ממשיכים בדפדפן</button>}
        </div>
      </div>
    </div>
  );
}

function OfflineBanner() {
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine !== false));
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener("online", on); window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  if (online) return null;
  return (
    <div role="status" aria-live="polite" className="shrink-0 px-3 py-1.5 flex items-center justify-center gap-2 text-[11px] font-black" style={{ background: "linear-gradient(90deg, #f59e0b, #ef4444)", color: "#000" }}>
      <span className="w-1.5 h-1.5 rounded-full bg-black" style={{ animation: "fxBlink 1.2s ease-in-out infinite" }} />
      אין חיבור לרשת - אפשר להמשיך, ה-AI והסנכרון יחזרו כשהחיבור יחזור
    </div>
  );
}

/* ============================== PROFILE BOOST KIT ("pf") ============================== */
const PF_CSS = `
@keyframes pfFoil { 0% { background-position: 0% 50%; } 100% { background-position: 300% 50%; } }
@keyframes pfScan { 0% { transform: translateY(-120%); } 100% { transform: translateY(520%); } }
@keyframes pfPulse { 0%,100% { box-shadow: 0 0 0 0 var(--pc, #10b98166); } 50% { box-shadow: 0 0 0 8px transparent; } }
@keyframes pfNeedle { from { transform: rotate(-90deg); } to { transform: rotate(var(--ang)); } }
@keyframes pfGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes pfRise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes pfRipple { from { transform: scale(.2); opacity: .5; } to { transform: scale(3); opacity: 0; } }
@keyframes pfFloat { 0%,100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-4px) rotate(.6deg); } }
@keyframes pfLine { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.pf-card { position: relative; border-radius: 1.4rem; overflow: hidden; background: #07090a; }
`;

function PfRipple({ children, className = "", style, onClick }) {
  const [r, setR] = useState(null);
  return (
    <div className={`relative overflow-hidden ${className}`} style={style} onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); setR({ t: Date.now(), x: e.clientX - b.left, y: e.clientY - b.top }); try { navigator.vibrate?.(8); } catch (er) {} onClick?.(e); }}>
      {r && <span key={r.t} className="absolute rounded-full pointer-events-none" style={{ left: r.x - 20, top: r.y - 20, width: 40, height: 40, background: "#ffffff44", animation: "pfRipple .7s ease-out forwards" }} />}
      {children}
    </div>
  );
}

function ProfileBoost({ profile, user, hex, targetUnit }) {
  const [now] = useState(() => new Date());
  const h = now.getHours();
  const hello = h < 5 ? "לילה טוב" : h < 12 ? "בוקר טוב" : h < 17 ? "צהריים טובים" : h < 21 ? "ערב טוב" : "לילה טוב";
  const name = (profile.fullName || "לוחם").split(" ")[0];
  const serial = String(user?.id || profile.fullName || "SAYERT").replace(/[^a-zA-Z0-9]/g, "").slice(0, 8).toUpperCase().padEnd(8, "0");
  const hM = Number(profile.height) / 100, wKg = Number(profile.weight);
  const bmi = hM > 0.5 && wKg > 20 ? Math.round((wKg / (hM * hM)) * 10) / 10 : null;
  const bmiCat = bmi == null ? null : bmi < 18.5 ? ["תת משקל", "#38bdf8"] : bmi < 25 ? ["משקל תקין", "#10b981"] : bmi < 30 ? ["עודף משקל", "#f59e0b"] : ["השמנה", "#ef4444"];
  const bmiAng = bmi == null ? -90 : -90 + (Math.min(Math.max(bmi, 14), 36) - 14) / 22 * 180;
  const days = profile.gibushDate ? Math.ceil((new Date(`${profile.gibushDate}T00:00:00`) - new Date(new Date().toDateString())) / 86400000) : null;
  const streak = profile.streakValue || 0;
  const checks = [
    ["שם מלא", Boolean(profile.fullName), "personal-section"], ["גיל", Boolean(profile.age), "personal-section"], ["גובה ומשקל", Boolean(profile.height && profile.weight), "personal-section"],
    ["רמת כושר", Boolean(profile.level), "level-section"], ["יחידת יעד", Boolean(profile.targetUnit), "level-section"], ["מועד גיבוש", Boolean(profile.gibushDate), "gibush-section"],
  ];
  const done = checks.filter((c) => c[1]).length;
  const pct = Math.round((done / checks.length) * 100);
  const levels = ["בסיס", "בינוני", "מתקדם", "קשה"];
  const lvIdx = Math.max(0, levels.findIndex((l) => String(profile.level || "").includes(l)));
  const fired = useRef(false);
  useEffect(() => { if (pct === 100 && !fired.current) { fired.current = true; try { if (!localStorage.getItem("sayert_pf_conf")) { fxConfetti([hex, "#fbbf24", "#a855f7"], { count: 34 }); localStorage.setItem("sayert_pf_conf", "1"); } } catch (e) {} } }, [pct, hex]);
  const glitch = (e) => { const el = e.currentTarget; el.classList.remove("hb-glitch"); void el.offsetWidth; el.classList.add("hb-glitch"); try { navigator.vibrate?.(14); } catch (er) {} };
  const goto = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  const stats = [[profile.age, "גיל", Cake, "#f472b6"], [profile.height, "ס״מ", Ruler, "#38bdf8"], [profile.weight, "ק״ג", Scale, "#f59e0b"]];
  const timeline = [["הצטרפת", true, "#10b981"], ["פרופיל מלא", pct === 100, "#22d3ee"], ["מועד גיבוש", Boolean(profile.gibushDate), "#f59e0b"], ["יום הגיבוש", days != null && days <= 0, "#ef4444"]];

  return (
    <div className="space-y-3">
      <style>{PF_CSS}</style>

      {/* 1+11: greeting typewriter */}
      <div className="pf-card px-4 py-3 flex items-center gap-3" style={{ boxShadow: `0 0 0 1px ${hex}33`, animation: "pfRise .5s ease-out both" }}>
        <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${hex}1f`, boxShadow: `0 0 0 1px ${hex}55` }}><Sparkles size={16} style={{ color: hex }} /></span>
        <div className="flex-1 min-w-0"><div className="text-[14px] font-black text-white">{hello}, {name}</div><div className="text-[11.5px] text-zinc-400 h-4"><Typewriter phrases={["הפרופיל שלך הוא תעודת הזהות הלוחמת", "כל נתון כאן מדייק את המסלול שלך", days != null && days >= 0 ? `${days} ימים עד הגיבוש` : "קבע מועד גיבוש כדי להתחיל לספור"]} speed={45} /></div></div>
      </div>

      {/* 2: ID dog-tag card */}
      <div {...fxTilt(9)} className="pf-card p-4" style={{ ...fxTiltStyle, background: `linear-gradient(135deg, #111418, #05070a 60%)`, boxShadow: `0 0 0 1.5px ${hex}55, 0 18px 40px -20px ${hex}`, animation: "pfRise .55s ease-out .05s both" }}>
        <FxSpot radius="1.4rem" />
        <div className="absolute inset-0 opacity-50 pointer-events-none" style={{ background: "linear-gradient(115deg, transparent 20%, #10b98122 35%, #a855f722 45%, #38bdf822 55%, #f59e0b22 65%, transparent 80%)", backgroundSize: "300% 100%", animation: "pfFoil 7s linear infinite", mixBlendMode: "screen" }} />
        <div className="absolute inset-x-0 h-16 pointer-events-none" style={{ background: `linear-gradient(180deg, transparent, ${hex}22, transparent)`, animation: "pfScan 5s linear infinite" }} />
        <div className="relative flex items-center justify-between">
          <span className="text-[10px] font-black tracking-[0.3em] text-zinc-400">SAYERT · ID</span>
          <span className="flex items-center gap-1 text-[10px] font-black" style={{ color: hex }}><BadgeCheck size={13} /> VERIFIED</span>
        </div>
        <div className="relative flex items-center gap-3.5 mt-3">
          <div className="relative w-[72px] h-[72px] rounded-2xl overflow-hidden shrink-0" style={{ boxShadow: `0 0 0 2px ${hex}, 0 0 22px ${hex}77`, animation: "pfPulse 2.6s ease-in-out infinite", "--pc": `${hex}88` }}>
            {profile.photoUrl ? <img src={profile.photoUrl} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-[28px] font-black text-black" style={{ background: `linear-gradient(135deg, ${hex}, ${hex}88)` }}>{name.charAt(0)}</div>}
            <div className="absolute inset-x-0 h-6 pointer-events-none" style={{ background: "linear-gradient(180deg, transparent, rgba(255,255,255,.35), transparent)", animation: "pfScan 3.2s linear infinite" }} />
          </div>
          <div className="flex-1 min-w-0">
            <div onClick={glitch} className="text-[21px] font-black text-white leading-tight truncate" style={{ textShadow: `0 0 18px ${hex}88` }}>{profile.fullName || "לוחם"}</div>
            <div className="text-[12px] font-bold mt-0.5" style={{ color: hex }}>{targetUnit ? `יעד: ${targetUnit.name}` : "יעד: טרם נבחר"}</div>
            <div className="text-[10.5px] text-zinc-500 mt-1 font-mono tracking-widest" dir="ltr">{serial.slice(0, 4)}-{serial.slice(4)}</div>
          </div>
          {targetUnit?.image && <img src={targetUnit.image} alt="" className="w-[52px] h-[52px] rounded-full object-cover shrink-0" style={{ boxShadow: `0 0 0 2px ${targetUnit.hex}, 0 0 16px ${targetUnit.hex}88`, animation: "pfFloat 5s ease-in-out infinite" }} />}
        </div>
        <div className="relative mt-3.5 flex items-end justify-between">
          <div className="flex gap-[2px] h-7 items-end" dir="ltr">{Array.from({ length: 34 }).map((_, i) => <span key={i} className="w-[2px] bg-zinc-500/70" style={{ height: `${40 + ((i * 37) % 60)}%` }} />)}</div>
          <QrCode size={30} className="text-zinc-600" />
        </div>
      </div>

      {/* 3: body stats */}
      <div className="grid grid-cols-3 gap-2">
        {stats.map(([v, l, Ic, c], i) => (
          <PfRipple key={l} className="pf-card py-3 text-center" style={{ background: `linear-gradient(160deg, ${c}1c, #07090a 75%)`, boxShadow: `0 0 0 1px ${c}40`, animation: `pfRise .5s ease-out ${0.1 + i * 0.07}s both` }}>
            <Ic size={15} className="mx-auto" style={{ color: c }} />
            <div className="text-[24px] font-black text-white leading-none mt-1.5" style={{ textShadow: `0 0 14px ${c}77` }}>{v ? <AnimatedNumber value={Number(v)} /> : "-"}</div>
            <div className="text-[10px] font-bold text-zinc-500 mt-1">{l}</div>
          </PfRipple>
        ))}
      </div>

      {/* 4: BMI gauge */}
      {bmi != null && bmiCat && (
        <div className="pf-card p-4 flex items-center gap-3" style={{ boxShadow: `0 0 0 1px ${bmiCat[1]}44`, animation: "pfRise .5s ease-out .2s both" }}>
          <svg viewBox="0 0 120 70" className="w-[116px] shrink-0">
            {[[14, 18.5, "#38bdf8"], [18.5, 25, "#10b981"], [25, 30, "#f59e0b"], [30, 36, "#ef4444"]].map(([a, b, c], i) => { const f = (v) => Math.PI * (1 - (v - 14) / 22); const p = (v) => `${60 + 46 * Math.cos(f(v))},${62 - 46 * Math.sin(f(v))}`; return <path key={i} d={`M${p(a)} A46 46 0 0 1 ${p(b)}`} fill="none" stroke={c} strokeWidth="9" opacity={c === bmiCat[1] ? 1 : 0.28} />; })}
            <g style={{ transformOrigin: "60px 62px", "--ang": `${bmiAng}deg`, transform: `rotate(${bmiAng}deg)`, animation: "pfNeedle 1.5s cubic-bezier(.34,1.3,.64,1) both" }}><line x1="60" y1="62" x2="60" y2="24" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" /></g>
            <circle cx="60" cy="62" r="4.5" fill="#fff" />
          </svg>
          <div className="flex-1"><div className="text-[10px] font-black tracking-[0.2em] text-zinc-500">BMI</div><div className="text-[26px] font-black leading-none" style={{ color: bmiCat[1], textShadow: `0 0 14px ${bmiCat[1]}77` }}>{bmi}</div><div className="text-[12px] font-bold text-zinc-300 mt-1">{bmiCat[0]}</div></div>
        </div>
      )}

      {/* 5: level meter + streak */}
      <div className="grid grid-cols-2 gap-3">
        <div className="pf-card p-3.5" style={{ boxShadow: "0 0 0 1px #a855f733", animation: "pfRise .5s ease-out .25s both" }}>
          <div className="text-[11px] font-black text-purple-300 flex items-center gap-1.5 mb-2.5"><GaugeIcon size={13} /> רמת כושר</div>
          <div className="flex gap-1" dir="ltr">{levels.map((l, i) => <div key={l} className="flex-1 h-8 rounded-md relative overflow-hidden" style={{ background: i <= lvIdx && profile.level ? "linear-gradient(180deg,#c084fc,#7e22ce)" : "#141417", boxShadow: i <= lvIdx && profile.level ? "0 0 10px #a855f788" : "none", transformOrigin: "bottom", animation: `pfLine .6s ease-out ${i * 0.1}s both` }} />)}</div>
          <div className="text-[11.5px] font-black text-white mt-2 truncate">{profile.level || "לא הוגדרה"}</div>
        </div>
        <div className="pf-card p-3.5" style={{ boxShadow: "0 0 0 1px #f9731633", animation: "pfRise .5s ease-out .3s both" }}>
          <div className="text-[11px] font-black text-orange-300 flex items-center gap-1.5 mb-2"><Flame size={13} style={{ animation: "flameFlicker 1.2s ease-in-out infinite" }} /> רצף</div>
          <div className="text-[30px] font-black text-white leading-none" style={{ textShadow: "0 0 16px #f9731688" }}><AnimatedNumber value={streak} /></div>
          <div className="flex gap-1 mt-2.5" dir="ltr">{Array.from({ length: 7 }).map((_, i) => <span key={i} className="flex-1 h-1.5 rounded-full" style={{ background: i < Math.min(7, streak) ? "#f97316" : "#1c1c1f", boxShadow: i < Math.min(7, streak) ? "0 0 6px #f97316" : "none" }} />)}</div>
        </div>
      </div>

      {/* 6: gibush countdown ring */}
      {days != null && days >= 0 && (
        <div className="pf-card p-4 flex items-center gap-3.5" style={{ boxShadow: "0 0 0 1px #f59e0b44", background: "linear-gradient(135deg,#f59e0b1c,#07090a 70%)", animation: "pfRise .5s ease-out .35s both" }}>
          <HubRing pct={Math.max(4, Math.min(100, Math.round(100 - (days / 120) * 100)))} hex="#f59e0b" size={56} label={days} />
          <div className="flex-1"><div className="text-[10px] font-black tracking-[0.2em] text-amber-400">COUNTDOWN</div><div className="text-[16px] font-black text-white">{days} ימים ל{profile.gibushType || "גיבוש"}</div><div className="text-[11px] text-zinc-500">{new Date(`${profile.gibushDate}T00:00:00`).toLocaleDateString("he-IL", { day: "numeric", month: "long", year: "numeric" })}</div></div>
        </div>
      )}

      {/* 7: journey timeline */}
      <div className="pf-card p-4" style={{ boxShadow: "0 0 0 1px #22d3ee33", animation: "pfRise .5s ease-out .4s both" }}>
        <div className="text-[13px] font-black text-white flex items-center gap-1.5 mb-3"><Compass size={14} className="text-cyan-400" /> המסע שלך</div>
        <div className="flex items-start justify-between relative">
          <div className="absolute top-[10px] right-3 left-3 h-[2px] bg-zinc-800" />
          <div className="absolute top-[10px] right-3 h-[2px]" style={{ width: `${(timeline.filter((t) => t[1]).length - 1) / (timeline.length - 1) * 94}%`, background: "linear-gradient(270deg,#10b981,#22d3ee,#f59e0b)", boxShadow: "0 0 8px #22d3ee", transformOrigin: "right", animation: "pfGrow 1.2s ease-out both" }} />
          {timeline.map(([l, ok, c]) => <div key={l} className="relative z-10 flex flex-col items-center gap-1.5 w-1/4"><span className="w-[22px] h-[22px] rounded-full flex items-center justify-center" style={ok ? { background: c, boxShadow: `0 0 12px ${c}` } : { background: "#0b0b0c", boxShadow: "0 0 0 1.5px #3f3f46" }}>{ok && <Check size={12} strokeWidth={3.5} className="text-black" />}</span><span className="text-[10px] font-bold text-center leading-tight" style={{ color: ok ? "#e4e4e7" : "#52525b" }}>{l}</span></div>)}
        </div>
      </div>

      {/* 10: achievements ring */}
      {(() => { const ach = [Boolean(profile.fullName), Boolean(profile.age && profile.height && profile.weight), Boolean(profile.targetUnit), Boolean(profile.gibushDate), streak >= 7]; const got = ach.filter(Boolean).length; return (
        <div className="pf-card p-4 flex items-center gap-3.5" style={{ boxShadow: "0 0 0 1px #fbbf2433", animation: "pfRise .5s ease-out .42s both" }}>
          <HubRing pct={Math.round((got / 5) * 100)} hex="#fbbf24" size={52} label={`${got}/5`} />
          <div className="flex-1"><div className="text-[13px] font-black text-white flex items-center gap-1.5"><Trophy size={14} className="text-amber-400" /> הישגים</div><div className="text-[11.5px] text-zinc-500 mt-0.5">{got === 5 ? "פתחת את כל ההישגים!" : `עוד ${5 - got} הישגים לפתיחה`}</div></div>
          <div className="flex -space-x-1.5" dir="ltr">{ach.map((a, i) => <span key={i} className="w-6 h-6 rounded-full flex items-center justify-center border-2 border-black" style={{ background: a ? "linear-gradient(135deg,#fbbf24,#f59e0b)" : "#18181b", boxShadow: a ? "0 0 8px #f59e0b88" : "none" }}>{a ? <Check size={11} strokeWidth={3.5} className="text-black" /> : <Lock size={9} className="text-zinc-600" />}</span>)}</div>
        </div>); })()}

      {/* 11: smart tip */}
      <div className="pf-card p-3.5 flex items-start gap-3" style={{ boxShadow: "0 0 0 1px #38bdf833", animation: "pfRise .5s ease-out .44s both" }}>
        <Lightbulb size={16} className="text-sky-400 shrink-0 mt-0.5" />
        <div className="text-[12px] text-zinc-300 leading-relaxed">{bmiCat && bmiCat[0] === "עודף משקל" ? "ריצות קלות ושמירה על תזונה יעזרו להתקרב למשקל היעד בלי לפגוע באימונים." : bmiCat && bmiCat[0] === "תת משקל" ? "חשוב להעלות קלוריות וחלבון כדי לתמוך בעומס האימונים." : !profile.gibushDate ? "קבע מועד גיבוש, כך האפליקציה תתאים את העומס לזמן שנשאר." : "אתה בכיוון נכון. שמור על עקביות ועל שינה טובה."}</div>
      </div>

      {/* 8: completion checklist */}
      {pct < 100 && (
        <div className="pf-card p-4" style={{ boxShadow: "0 0 0 1px #10b98133", animation: "pfRise .5s ease-out .45s both" }}>
          <div className="flex items-center justify-between mb-2.5"><span className="text-[13px] font-black text-white flex items-center gap-1.5"><ClipboardCheck size={14} className="text-emerald-400" /> מה חסר בפרופיל</span><span className="text-[11px] font-black text-emerald-300">{pct}%</span></div>
          <div className="h-2 rounded-full bg-zinc-900 overflow-hidden mb-3"><div className="h-full rounded-full relative overflow-hidden" style={{ width: `${Math.max(4, pct)}%`, background: "linear-gradient(270deg,#10b981,#34d399)", boxShadow: "0 0 10px #10b981", transformOrigin: "right", animation: "pfGrow 1s ease-out both" }}><div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)", animation: "pgShine 2.4s linear infinite" }} /></div></div>
          <div className="flex flex-wrap gap-1.5">{checks.filter((c) => !c[1]).map(([l, , id]) => <button key={l} onClick={() => goto(id)} className="rounded-full px-3 py-1.5 text-[11.5px] font-black text-amber-300 bg-amber-500/12 border border-amber-500/35 active:scale-90 transition">+ {l}</button>)}</div>
        </div>
      )}
    </div>
  );
}


function ProfileTab({ user, setCurrentUser, showToast, onLogout, goBack }) {
  const profile = user.profile || {};
  const targetUnitObj = UNITS.find((u) => u.id === profile.targetUnit);
  const heroHex = targetUnitObj?.hex || "#10b981";
  const pfRootRef = useRef(null);
  const [warConfirmOpen, setWarConfirmOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [gibushDraftType, setGibushDraftType] = useState("");
  const [gibushDraftDate, setGibushDraftDate] = useState("");
  const [editingGibush, setEditingGibush] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [profileView, setProfileView] = useState("profile"); // 'profile' | 'settings' | 'about'
  const [uploadingBg, setUploadingBg] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [fieldDraft, setFieldDraft] = useState("");
  const [justSaved, setJustSaved] = useState(null);
  const [copiedStats, setCopiedStats] = useState(false);
  const [statsExpanded, setStatsExpanded] = useState(true);

  function startEdit(field, currentVal) {
    setEditingField(field);
    setFieldDraft(String(currentVal ?? ""));
  }
  async function saveField(field) {
    const val = ["age", "height", "weight"].includes(field) ? Number(fieldDraft) : fieldDraft.trim();
    if (["age", "height", "weight"].includes(field) && (!val || val <= 0)) { showToast("ערך לא תקין", "error"); return; }
    await updateProfile({ [field]: val });
    setEditingField(null);
    setJustSaved(field);
    setTimeout(() => setJustSaved(null), 1800);
  }
  function copyStats() {
    const lines = [
      profile.fullName, targetUnitObj?.name,
      profile.age ? `גיל ${profile.age}` : null, profile.height ? `${profile.height} ס״מ` : null, profile.weight ? `${profile.weight} ק״ג` : null,
    ].filter(Boolean).join(" · ");
    navigator.clipboard?.writeText(lines).then(() => {
      setCopiedStats(true);
      setTimeout(() => setCopiedStats(false), 1800);
    });
  }

  async function updateProfile(patch) {
    const newProfile = { ...profile, ...patch };
    const newUser = { ...user, profile: newProfile };
    setCurrentUser(newUser);
    try {
      await saveUserProfile(newUser);
    } catch (e) {
      showToast("שגיאה בשמירה", "error");
    }
  }

  async function handlePhotoFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { showToast("נא לבחור קובץ תמונה", "error"); return; }
    setUploadingPhoto(true);
    try {
      const url = await uploadUnitImage(file);
      await updateProfile({ photoUrl: url });
      showToast("התמונה עודכנה", "success");
    } catch (e) {
      showToast(`שגיאת העלאה: ${e.message || "לא ידוע"}`, "error");
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleBgFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { showToast("נא לבחור קובץ תמונה", "error"); return; }
    setUploadingBg(true);
    try {
      const url = await uploadUnitImage(file);
      await updateProfile({ customBgUrl: url, customBgEnabled: true });
      showToast("הרקע עודכן", "success");
    } catch (e) {
      showToast(`שגיאת העלאה: ${e.message || "לא ידוע"}`, "error");
    } finally {
      setUploadingBg(false);
    }
  }

  function toggleIssue(opt) {
    const list = profile.healthIssues || [];
    const next = list.includes(opt) ? list.filter((x) => x !== opt) : [...list, opt];
    updateProfile({ healthIssues: next });
  }

  return (
    <div ref={pfRootRef} className="fx-root p-4 space-y-4 relative" onPointerDown={(e) => fxTouchRing(e, targetUnitObj?.hex || "#10b981")}>
      <HubJumpTop anchorRef={pfRootRef} />
      <FxStyles />
      <FxAmbience hex={targetUnitObj?.hex || "#10b981"} hex2="#a855f7" hex3="#38bdf8" icons={[Shield, Target, Trophy]} particles={8} />
      <FxScrollBar hex={targetUnitObj?.hex || "#10b981"} />
      <button onClick={goBack} className="relative flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 text-base font-bold">
        <ChevronRight size={16} /> חזרה לבית
      </button>
      <InstallCard />
      <div {...fxTilt(4)} className="relative rounded-3xl overflow-hidden p-6 tech-grid" style={{ ...fxTiltStyle, background: `linear-gradient(160deg, ${targetUnitObj?.hex || "#10b981"}22, transparent 55%), var(--card-base)`, boxShadow: `0 0 0 1px ${targetUnitObj?.hex || "#10b981"}35 inset` }}>
        <FxFrame hex={targetUnitObj?.hex || "#10b981"} hex2="#a855f7" radius="1.5rem" />
        <HudCorners hex={targetUnitObj?.hex || "#10b981"} corners={4} inset={10} />
        <FxSpot radius="1.5rem" />
        <div className="absolute -left-8 -top-8 w-40 h-40 rounded-full blur-3xl opacity-40" style={{ backgroundColor: targetUnitObj?.hex || "#10b981", animation: "profileHeroPulse 4s ease-in-out infinite" }} />
        <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full blur-3xl opacity-20" style={{ backgroundColor: targetUnitObj?.hex || "#10b981" }} />
        <style>{`
          @keyframes profileHeroPulse { 0%, 100% { transform: scale(1); opacity: 0.35; } 50% { transform: scale(1.2); opacity: 0.5; } }
          @keyframes ringSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes savedPop { 0% { transform: scale(0); opacity: 0; } 60% { transform: scale(1.2); } 100% { transform: scale(1); opacity: 1; } }
          @keyframes heroShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
        `}</style>
        {targetUnitObj && (
          <Shield size={190} className="absolute -left-10 top-1/2 -translate-y-1/2 pointer-events-none opacity-[0.05]" style={{ color: targetUnitObj.hex }} />
        )}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-y-0 w-1/4" style={{ background: `linear-gradient(90deg, transparent, ${targetUnitObj?.hex || "#10b981"}15, transparent)`, animation: "heroShimmer 3s ease-in-out 0.3s 1" }} />
        </div>
        <div className="relative flex flex-col items-center text-center">
          <div className="relative mb-3">
            <svg viewBox="0 0 120 120" className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)]" style={{ animation: "ringSpin 12s linear infinite" }}>
              <circle cx="60" cy="60" r="56" fill="none" stroke={targetUnitObj?.hex || "#10b981"} strokeWidth="1.5" strokeDasharray="6 8" opacity="0.5" />
            </svg>
            <div className="w-28 h-28 rounded-full flex items-center justify-center shadow-xl overflow-hidden" style={{ background: `linear-gradient(135deg, ${targetUnitObj?.hex || "#10b981"}, ${targetUnitObj?.hex || "#10b981"}99)`, boxShadow: `0 8px 28px ${targetUnitObj?.hex || "#10b981"}55` }}>
              {profile.photoUrl ? (
                <img src={profile.photoUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl font-black text-black">{(profile.fullName || "?").trim().charAt(0) || "?"}</span>
              )}
            </div>
            <div className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 pointer-events-none" style={{ borderColor: targetUnitObj?.hex || "#10b981" }} />
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 pointer-events-none" style={{ borderColor: targetUnitObj?.hex || "#10b981" }} />
            <div className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 pointer-events-none" style={{ borderColor: targetUnitObj?.hex || "#10b981" }} />
            <div className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 pointer-events-none" style={{ borderColor: targetUnitObj?.hex || "#10b981" }} />
            <label className="absolute bottom-0 left-0 w-9 h-9 rounded-full bg-black border-2 flex items-center justify-center cursor-pointer active:scale-90 transition" style={{ borderColor: targetUnitObj?.hex || "#3f3f46" }}>
              {uploadingPhoto ? <Loader2 size={15} className="text-zinc-300 animate-spin" /> : <Camera size={15} className="text-zinc-300" />}
              <input type="file" accept="image/*" className="hidden" disabled={uploadingPhoto} onChange={(e) => handlePhotoFile(e.target.files?.[0])} />
            </label>
          </div>

          {editingField === "fullName" ? (
            <div className="flex items-center gap-1.5 w-full max-w-[220px]">
              <input autoFocus value={fieldDraft} onChange={(e) => setFieldDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && saveField("fullName")} className="flex-1 bg-black border border-zinc-700 rounded-lg px-2.5 py-1.5 text-base text-zinc-100 text-center focus:outline-none focus:ring-2 focus:ring-emerald-500/40" />
              <button aria-label="אישור" onClick={() => saveField("fullName")} className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center shrink-0"><Check size={13} className="text-black" /></button>
            </div>
          ) : (
            <button onClick={() => startEdit("fullName", profile.fullName)} className="flex items-center gap-1.5 group">
              <span className="text-xl font-black text-zinc-50">{profile.fullName || "ללא שם"}</span>
              {justSaved === "fullName" ? <Check size={13} className="text-emerald-400" style={{ animation: "savedPop 0.4s ease-out" }} /> : <Edit2 size={11} className="text-zinc-600 opacity-0 group-hover:opacity-100 transition" />}
            </button>
          )}

          <div className="flex items-center gap-2 mt-3 flex-wrap justify-center">
            {targetUnitObj && (
              <span className="rounded-full px-3 py-1.5 text-[12px] font-bold border" style={{ borderColor: `${targetUnitObj.hex}60`, color: targetUnitObj.hex, backgroundColor: `${targetUnitObj.hex}15` }}>
                {targetUnitObj.name}
              </span>
            )}
            {profile.level && (
              <span className="rounded-full px-3 py-1.5 text-[12px] font-bold border border-zinc-700 text-zinc-300 bg-black/60">
                {profile.level}
              </span>
            )}
            {(profile.streakValue || 0) >= 7 && (
              <span className="rounded-full px-3 py-1.5 text-[12px] font-black border border-amber-500/50 text-amber-400 bg-amber-500/10 flex items-center gap-1">
                <Flame size={11} fill="#f59e0b" /> רצף {profile.streakValue >= 30 ? "אגדי" : profile.streakValue >= 14 ? "חזק" : "פעיל"}
              </span>
            )}
          </div>

          <button onClick={() => setStatsExpanded((s) => !s)} className="flex items-center gap-1 text-[11px] text-zinc-600 mt-3">
            {statsExpanded ? "הסתר נתונים" : "הצג נתונים"} <ChevronDown size={12} className={`transition ${statsExpanded ? "rotate-180" : ""}`} />
          </button>

          {statsExpanded && (profile.age || profile.height || profile.weight) && (
            <div className="flex items-center gap-2 mt-2 w-full">
              {[["age", "גיל", profile.age], ["height", "גובה (ס״מ)", profile.height], ["weight", "משקל (ק״ג)", profile.weight]].map(([field, label, val]) => (
                val != null && val !== "" ? (
                  <div key={field} className="flex-1 bg-black/50 border border-zinc-800 rounded-xl py-2.5 relative">
                    {editingField === field ? (
                      <div className="flex items-center justify-center gap-1 px-1">
                        <input autoFocus type="number" value={fieldDraft} onChange={(e) => setFieldDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && saveField(field)} className="w-12 bg-zinc-900 border border-zinc-700 rounded px-1 py-0.5 text-sm text-zinc-100 text-center focus:outline-none" />
                        <button aria-label="אישור" onClick={() => saveField(field)} className="text-emerald-400"><Check size={13} /></button>
                      </div>
                    ) : (
                      <button onClick={() => startEdit(field, val)} className="w-full">
                        <div className="text-lg font-black text-zinc-100 flex items-center justify-center gap-1">
                          {val}
                          {justSaved === field && <Check size={11} className="text-emerald-400" style={{ animation: "savedPop 0.4s ease-out" }} />}
                        </div>
                        <div className="text-[10px] text-zinc-500 font-semibold">{label}</div>
                      </button>
                    )}
                  </div>
                ) : null
              ))}
            </div>
          )}

          <button onClick={copyStats} className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-500 mt-3">
            {copiedStats ? <><Check size={11} className="text-emerald-400" /> <span className="text-emerald-400">הועתק</span></> : <><Copy size={11} /> העתק פרופיל</>}
          </button>
        </div>
      </div>

      {(() => {
        const days = user.createdAt ? Math.max(1, Math.ceil((new Date() - new Date(user.createdAt)) / 86400000)) : null;
        const motivationLine = targetUnitObj?.tagline || "כל יום שאתה מתאמן הוא יום שמקרב אותך ליעד";
        return (
          <div className="rounded-2xl p-3.5 flex items-center gap-3" style={{ background: `linear-gradient(120deg, ${targetUnitObj?.hex || "#10b981"}18, transparent 75%), var(--card-base-alt)`, boxShadow: `0 0 0 1px ${targetUnitObj?.hex || "#10b981"}30 inset` }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${targetUnitObj?.hex || "#10b981"}22` }}>
              <Sparkles size={16} style={{ color: targetUnitObj?.hex || "#10b981" }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold text-zinc-200 leading-snug">{motivationLine}</div>
              {days && <div className="text-[11px] text-zinc-500 mt-0.5">{days} ימים בדרך שלך</div>}
            </div>
          </div>
        );
      })()}

      <div className="relative flex bg-zinc-900 rounded-2xl p-1 gap-1">
        {(() => {
          const tabs = ["profile", "settings", "about"];
          const idx = tabs.indexOf(profileView);
          return (
            <div
              className="absolute top-1 bottom-1 rounded-xl bg-emerald-500 transition-all duration-300 ease-out"
              style={{ width: "calc(33.333% - 3px)", right: `calc(${idx} * 33.333% + ${idx * 4}px + 4px)` }}
            />
          );
        })()}
        {[["profile", "פרופיל", User], ["settings", "הגדרות", GaugeIcon], ["about", "על המערכת", BookOpen]].map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => setProfileView(id)}
            className={`relative flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-bold transition-colors duration-300 ${profileView === id ? "text-black" : "text-zinc-400"}`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {profileView === "profile" && (
      <>
      <div className="relative rounded-3xl overflow-hidden p-5 mb-1" style={{ background: "#050505" }}>
        <style>{`
          @keyframes holoShift { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } }
          @keyframes blobMorph { 0%, 100% { border-radius: 42% 58% 65% 35% / 45% 40% 60% 55%; transform: scale(1) translate(0,0); } 33% { border-radius: 60% 40% 35% 65% / 55% 65% 35% 45%; transform: scale(1.08) translate(6px,-8px); } 66% { border-radius: 35% 65% 55% 45% / 40% 50% 50% 60%; transform: scale(0.96) translate(-6px,6px); } }
          @keyframes constellationDrift { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
          @keyframes grainShiftUnit { 0%, 100% { transform: translate(0,0); } 50% { transform: translate(-2%, -1%); } }
          @keyframes letterReveal { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
        {/* Liquid morphing blob */}
        <div className="absolute -right-10 -top-14 w-52 h-52 opacity-[0.16] pointer-events-none" style={{ background: `linear-gradient(135deg, ${heroHex}, #a855f7)`, animation: "blobMorph 9s ease-in-out infinite, holoShift 12s linear infinite" }} />
        {/* Constellation network background */}
        <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" viewBox="0 0 300 140">
          {Array.from({ length: 9 }).map((_, i) => {
            const x1 = (i * 37 + 10) % 300, y1 = (i * 23 + 8) % 140;
            const x2 = ((i + 1) * 37 + 10) % 300, y2 = ((i + 1) * 23 + 8) % 140;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={heroHex} strokeWidth="0.5" />;
          })}
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx={(i * 37 + 10) % 300} cy={(i * 23 + 8) % 140} r="1.6" fill={heroHex} style={{ animation: `constellationDrift ${4 + (i % 3)}s ease-in-out ${i * 0.3}s infinite` }} />
          ))}
        </svg>
        {/* Film grain texture */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", animation: "grainShiftUnit 0.5s steps(2) infinite" }} />
        {/* Holographic iridescent ring around avatar */}
        <div className="relative flex items-center gap-3.5">
          <div className="relative w-16 h-16 shrink-0">
            <div className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg, #10b981, #a855f7, #38bdf8, #f59e0b, #10b981)", animation: "holoShift 6s linear infinite", padding: 2 }}>
              <div className="w-full h-full rounded-full bg-black" />
            </div>
            <div className="absolute inset-[3px] rounded-full overflow-hidden flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${heroHex}, ${heroHex}99)` }}>
              {profile.photoUrl ? <img src={profile.photoUrl} alt="" className="w-full h-full object-cover" /> : <span className="text-xl font-black text-black">{(profile.fullName || "?").trim().charAt(0)}</span>}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-lg font-black text-white flex flex-wrap">
              {(profile.fullName || "המתאמן/ת שלנו").split("").map((ch, i) => (
                <span key={i} style={{ animation: `letterReveal 0.4s ease-out ${i * 0.03}s both` }}>{ch === " " ? "\u00A0" : ch}</span>
              ))}
            </div>
            <div className="text-[12px] text-zinc-500">{profile.targetUnitName ? `בדרך ל${profile.targetUnitName}` : "בדרך לשירות משמעותי"}</div>
          </div>
        </div>
      </div>

      <ProfileBoost profile={profile} user={user} hex={heroHex} targetUnit={targetUnitObj} />

      {(() => {
        const fields = [profile.fullName, profile.age, profile.height, profile.weight, profile.level, profile.targetUnit];
        const filledCount = fields.filter(Boolean).length;
        const pct = Math.round((filledCount / fields.length) * 100);
        return (
          <div className="rounded-2xl p-3.5 flex items-center gap-3" style={{ background: "linear-gradient(120deg, #10b98118, transparent 75%), var(--card-base-alt)", boxShadow: "0 0 0 1.5px #10b98140 inset" }}>
            <div className="relative w-11 h-11 shrink-0">
              <svg viewBox="0 0 44 44" className="-rotate-90">
                <circle cx="22" cy="22" r="18" fill="none" stroke="#3f3f4650" strokeWidth="4" />
                <circle cx="22" cy="22" r="18" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray={`${(pct / 100) * 113} 113`} strokeLinecap="round" style={{ transition: "stroke-dasharray 0.6s ease-out" }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-emerald-400">{pct}%</div>
            </div>
            <div className="flex-1">
              <div className="text-[13px] font-bold text-zinc-200">שלמות הפרופיל</div>
              <div className="text-[11px] text-zinc-500">{filledCount}/{fields.length} שדות מולאו</div>
            </div>
          </div>
        );
      })()}
      <div className="flex gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        {[["personal-section", "פרטים", User], ["level-section", "כושר", GaugeIcon], ["gibush-section", "גיבוש", Clock]].map(([id, label, Icon]) => (
          <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" })} className="shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold bg-zinc-900 border border-zinc-800 text-zinc-400">
            <Icon size={12} /> {label}
          </button>
        ))}
      </div>
      {(() => {
        const badges = [
          { id: "b1", label: "צעד ראשון", icon: Footprints, unlocked: Boolean(profile.fullName) },
          { id: "b2", label: "נתונים מלאים", icon: ClipboardCheck, unlocked: Boolean(profile.age && profile.height && profile.weight) },
          { id: "b3", label: "יעד נבחר", icon: Target, unlocked: Boolean(profile.targetUnit) },
          { id: "b4", label: "גיבוש נקבע", icon: CalendarDays, unlocked: Boolean(profile.gibushDate) },
          { id: "b5", label: "רצף 7 ימים", icon: Flame, unlocked: (profile.streakValue || 0) >= 50 },
        ];
        return (
          <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
            {badges.map((b) => (
              <div key={b.id} className="shrink-0 flex flex-col items-center gap-1 w-16">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center relative overflow-hidden"
                  style={b.unlocked ? { background: `linear-gradient(135deg, ${heroHex}, ${heroHex}90)`, boxShadow: `0 0 14px 1px ${heroHex}60` } : { backgroundColor: "#18181b", border: "1.5px dashed #3f3f46" }}
                >
                  {b.unlocked && (
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)", animation: "loginShimmer 3s ease-in-out infinite" }} />
                    </div>
                  )}
                  <b.icon size={18} className={b.unlocked ? "text-black relative" : "text-zinc-700"} />
                </div>
                <span className={`text-[9px] font-bold text-center leading-tight ${b.unlocked ? "text-zinc-300" : "text-zinc-700"}`}>{b.label}</span>
              </div>
            ))}
          </div>
        );
      })()}

      <Card className="p-4" id="personal-section">
        <SectionTitle icon={User}>נתונים אישיים</SectionTitle>
        <div className="mb-3">
          <label className="text-[12px] text-zinc-500 font-semibold">שם מלא</label>
          <input value={profile.fullName || ""} onChange={(e) => updateProfile({ fullName: e.target.value })} className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-base text-zinc-100 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[["גיל", "age", ""], ["גובה", "height", "ס״מ"], ["משקל", "weight", 'ק"ג']].map(([label, key, unit]) => (
            <div key={key}>
              <label className="text-[12px] text-zinc-500 font-semibold">{label}</label>
              <input type="number" value={profile[key] || 0} onChange={(e) => updateProfile({ [key]: Number(e.target.value) })} className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-2 py-1.5 text-base text-zinc-100 mt-1 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all duration-300" />
              {unit && <div className="text-[11px] text-zinc-600 mt-0.5">{unit}</div>}
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <SectionTitle icon={HeartPulse} tone="red">בדיקה רפואית</SectionTitle>
        <div className="flex gap-2">
          <button onClick={() => updateProfile({ healthy: true })} className={`flex-1 rounded-xl py-2.5 text-base font-bold border ${profile.healthy ? "bg-emerald-500/15 border-emerald-500 text-emerald-400" : "bg-zinc-900 border-zinc-800 text-zinc-500"}`}>בריא/ה</button>
          <button onClick={() => updateProfile({ healthy: false })} className={`flex-1 rounded-xl py-2.5 text-base font-bold border ${!profile.healthy ? "bg-red-500/15 border-red-500 text-red-400" : "bg-zinc-900 border-zinc-800 text-zinc-500"}`}>לא בריא/ה</button>
        </div>
        {!profile.healthy && (
          <div className="mt-2.5">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {HEALTH_OPTIONS.map((opt) => (
                <button key={opt} onClick={() => toggleIssue(opt)} className={`rounded-full px-3 py-1.5 text-sm font-bold border ${(profile.healthIssues || []).includes(opt) ? "bg-red-500/15 border-red-500 text-red-400" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}>
                  {opt}
                </button>
              ))}
            </div>
            {(profile.healthIssues || []).includes("אחר") && (
              <textarea value={profile.healthOtherNote || ""} onChange={(e) => updateProfile({ healthOtherNote: e.target.value })} placeholder="פרט/י..." rows={2} className="w-full bg-zinc-950 border border-red-500/30 rounded-lg px-3 py-2 text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500/40 resize-none" />
            )}
          </div>
        )}
      </Card>

      <Card className="p-4">
        <SectionTitle icon={Target} tone="amber">יעד קרבי</SectionTitle>
        {targetUnitObj && (
          <div className={`rounded-2xl px-4 py-4 bg-zinc-950 border-2 ${targetUnitObj.border} flex items-center justify-between`}>
            <div>
              <div className={`text-base font-black ${targetUnitObj.text}`}>{targetUnitObj.name}</div>
              <div className="text-[13px] text-zinc-500">{targetUnitObj.tagline}</div>
            </div>
            <Lock size={16} className="text-zinc-600" />
          </div>
        )}
        <div className="text-[12px] text-zinc-600 mt-2">היעד נקבע בהרשמה ואינו ניתן לשינוי עצמי</div>
      </Card>

      <style>{`
        @keyframes profFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes profDust { 0%, 100% { transform: translate(0,0); opacity: 0.2; } 50% { transform: translate(5px,-9px); opacity: 0.6; } }
        @keyframes profShimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(250%) skewX(-15deg); } }
      `}</style>

      <div id="level-section" className="relative rounded-2xl overflow-hidden p-4 tech-grid tech-corners" style={{ background: "linear-gradient(150deg, #f59e0b16, transparent 65%), var(--card-base)", boxShadow: "0 0 0 1.5px #f59e0b40 inset, 0 8px 20px -8px #f59e0b30", animation: "profFadeUp 0.35s ease-out 0s both" }}>
        <style>{`
          @keyframes profBorderSweep { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes profIconRing { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes profTextGlow { 0%, 100% { text-shadow: 0 0 6px currentColor; } 50% { text-shadow: 0 0 12px currentColor; } }
          @keyframes profLineSweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(400%); } }
        `}</style>
        <div className="absolute -right-6 -top-8 w-28 h-28 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: "#f59e0b" }} />
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="absolute rounded-full bg-amber-300 pointer-events-none" style={{ width: 2, height: 2, right: `${10 + i * 22}%`, top: `${15 + (i % 2) * 40}%`, opacity: 0.4, animation: `profDust ${4 + i}s ease-in-out ${i * 0.4}s infinite` }} />
        ))}
        <div className="absolute top-0 right-0 w-0 h-0 pointer-events-none" style={{ borderStyle: "solid", borderWidth: "0 26px 26px 0", borderColor: "transparent #f59e0b transparent transparent", opacity: 0.35 }} />
        <span className="absolute top-1.5 left-3 text-[9px] font-mono font-black text-amber-500/40">01</span>
        <div className="relative flex items-center gap-2.5 mb-3">
          <div className="relative w-9 h-9 shrink-0">
            <svg viewBox="0 0 36 36" className="absolute inset-0" style={{ animation: "profIconRing 6s linear infinite" }}>
              <circle cx="18" cy="18" r="16" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="10 90" strokeLinecap="round" opacity="0.6" />
            </svg>
            <div className="absolute inset-[3px] rounded-xl bg-amber-500/15 border border-amber-500/50 flex items-center justify-center">
              <GaugeIcon size={16} className="text-amber-400" />
            </div>
          </div>
          <div className="flex-1">
            <div className="text-[14px] font-black text-zinc-100" style={profile.level ? { color: "#fbbf24", animation: "profTextGlow 2.5s ease-in-out infinite" } : undefined}>רמת כושר</div>
            <div className="text-[11px] text-amber-500/70">{profile.level ? `נבחר: ${profile.level}` : "טרם נבחר"}</div>
          </div>
          {profile.level && <Check size={16} className="text-amber-400 shrink-0" />}
        </div>
        <div className="relative flex flex-wrap gap-1.5">
          {TIERS.map((t, i) => (
            <button key={t} onClick={() => updateProfile({ level: t })} className="relative rounded-full px-3 py-1.5 text-[13px] font-bold border transition-all duration-300 overflow-hidden" style={profile.level === t ? { backgroundColor: "#f59e0b22", borderColor: "#f59e0b", color: "#fbbf24", boxShadow: "0 0 10px 0 #f59e0b50", transform: "scale(1.05)" } : { backgroundColor: "#18181b", borderColor: "#3f3f46", color: "#a1a1aa" }}>
              {profile.level === t && <Check size={10} className="inline ml-1" />}
              {t}
            </button>
          ))}
        </div>
        <div className="relative h-px mt-3 overflow-hidden bg-amber-500/10 rounded-full">
          <div className="absolute inset-y-0 w-1/3" style={{ background: "linear-gradient(90deg, transparent, #f59e0b, transparent)", animation: "profLineSweep 3s ease-in-out infinite" }} />
        </div>
      </div>

      {allowedGibushTypes(profile).length > 0 && (() => {
        const gc = GIBUSH_TYPE_COLORS[profile.gibushType] || {};
        const ghex = gc.hex || "#f59e0b";
        const daysLeft = profile.gibushDate ? Math.ceil((new Date(`${profile.gibushDate}T00:00:00`) - new Date()) / 86400000) : null;
        return (
      <div id="gibush-section" className="relative rounded-2xl overflow-hidden p-4 tech-grid tech-corners" style={{ background: `linear-gradient(150deg, ${ghex}18, transparent 65%), var(--card-base)`, boxShadow: `0 0 0 1.5px ${ghex}45 inset, 0 8px 20px -8px ${ghex}30`, animation: "profFadeUp 0.35s ease-out 0.12s both" }}>
        <div className="absolute -right-6 -top-8 w-28 h-28 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: ghex, animation: "heroPulse 4s ease-in-out infinite" }} />
        <div className="absolute top-0 right-0 w-0 h-0 pointer-events-none" style={{ borderStyle: "solid", borderWidth: "0 26px 26px 0", borderColor: `transparent ${ghex} transparent transparent`, opacity: 0.35 }} />
        <span className="absolute top-1.5 left-3 text-[9px] font-mono font-black" style={{ color: `${ghex}70` }}>03</span>
        <div className="relative flex items-center gap-2.5 mb-3">
          <div className="relative w-9 h-9 shrink-0">
            <svg viewBox="0 0 36 36" className="absolute inset-0" style={{ animation: "profIconRing 6s linear infinite" }}>
              <circle cx="18" cy="18" r="16" fill="none" stroke={ghex} strokeWidth="1.5" strokeDasharray="10 90" strokeLinecap="round" opacity="0.6" />
            </svg>
            <div className="absolute inset-[3px] rounded-xl flex items-center justify-center border" style={{ backgroundColor: `${ghex}20`, borderColor: `${ghex}70` }}>
              <Clock size={16} style={{ color: ghex }} />
            </div>
          </div>
          <div className="flex-1">
            <div className="text-[14px] font-black" style={{ color: ghex, animation: "profTextGlow 2.5s ease-in-out infinite" }}>מועד גיבוש</div>
            <div className="text-[11px]" style={{ color: `${ghex}c0` }}>{profile.gibushDate ? "מוגדר" : "טרם נקבע"}</div>
          </div>
          {daysLeft !== null && daysLeft >= 0 && (
            <span className="rounded-full text-[11px] font-black px-2.5 py-1 shrink-0" style={{ backgroundColor: `${ghex}22`, color: ghex }}>{daysLeft} ימים</span>
          )}
        </div>
        {profile.gibushDate && !editingGibush ? (
          <button
            onClick={() => { setGibushDraftDate(profile.gibushDate); setGibushDraftType(profile.gibushType); setEditingGibush(true); }}
            className="relative w-full rounded-xl px-4 py-4 bg-black border-2 flex items-center justify-between active:scale-[0.98] transition overflow-hidden"
            style={{ borderColor: ghex, boxShadow: `0 0 14px 0 ${ghex}30` }}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute inset-y-0 w-1/4" style={{ background: `linear-gradient(90deg, transparent, ${ghex}18, transparent)`, animation: "profShimmer 3.5s ease-in-out 0.5s infinite" }} />
            </div>
            <div className="relative text-right">
              <div className="text-base font-black" style={{ color: ghex }}>{profile.gibushType}</div>
              <div className="text-[13px] text-zinc-500">{new Date(`${profile.gibushDate}T00:00:00`).toLocaleDateString("he-IL")}</div>
            </div>
            <div className="relative text-[12px] text-zinc-600">לחץ/י לשינוי</div>
          </button>
        ) : (
          <>
            <label className="text-[12px] text-zinc-500 font-semibold mb-1.5 block">לאיזה גיבוש?</label>
            <div className="grid grid-cols-2 gap-1.5 mb-3">
              {allowedGibushTypes(profile).map((t) => {
                const c = GIBUSH_TYPE_COLORS[t] || {};
                const sel = gibushDraftType === t;
                return (
                  <button
                    key={t}
                    onClick={() => setGibushDraftType(t)}
                    className={`rounded-lg py-2 text-[13px] font-bold border-2 transition ${sel ? "bg-black" : "bg-zinc-900 border-zinc-800 text-zinc-400"}`}
                    style={sel ? { borderColor: c.hex, color: c.hex, boxShadow: `0 0 8px 0 ${c.hex}40` } : undefined}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
            <label className="text-[12px] text-zinc-500 font-semibold mb-1.5 block">תאריך</label>
            <input type="date" value={gibushDraftDate} onChange={(e) => setGibushDraftDate(e.target.value)} className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 text-base text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500/60 transition-all duration-300" />
            <div className="flex gap-2 mt-3">
              {profile.gibushDate && (
                <GlowButton tone="ghost" className="flex-1" onClick={() => setEditingGibush(false)}>ביטול</GlowButton>
              )}
              <GlowButton tone="amber" className="flex-1" disabled={!gibushDraftDate || !gibushDraftType} onClick={() => { updateProfile({ gibushDate: gibushDraftDate, gibushType: gibushDraftType }); setEditingGibush(false); }}>
                שמור
              </GlowButton>
            </div>
          </>
        )}
      </div>
        );
      })()}
      </>
      )}

      {profileView === "settings" && (
      <>
      <Card className="p-4 relative overflow-hidden" style={profile.warMode ? { background: "linear-gradient(160deg, #dc262615, transparent 60%), var(--card-base)", boxShadow: "0 0 0 1.5px #dc262635 inset" } : undefined}>
        {profile.warMode && <div className="absolute -left-6 -top-6 w-32 h-32 rounded-full blur-3xl opacity-25 bg-red-500" style={{ animation: "heroPulse 4s ease-in-out infinite" }} />}
        <SectionTitle icon={GaugeIcon}>הגדרות</SectionTitle>
        <div className="relative space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${profile.warMode ? "bg-red-500/20" : "bg-zinc-800"}`}>
                <Siren size={15} className={profile.warMode ? "text-red-400" : "text-zinc-500"} />
              </div>
              <div>
                <div className="text-base font-bold text-zinc-200">מצב מלחמה</div>
                <div className="text-[12px] text-zinc-600 mt-0.5">כשמופעל, דף הבית מוצג מלא בתוכנית החירום</div>
              </div>
            </div>
            <button
              onClick={() => (profile.warMode ? updateProfile({ warMode: false }) : setWarConfirmOpen(true))}
              className={`w-12 h-7 rounded-full relative transition-colors shrink-0 ${profile.warMode ? "bg-red-600" : "bg-zinc-700"}`}
              style={profile.warMode ? { boxShadow: "0 0 10px 1px rgba(220,38,38,0.6)" } : undefined}
            >
              <span className={`absolute top-0.5 w-6 h-6 rounded-full bg-white transition-all ${profile.warMode ? "right-0.5" : "right-5.5"}`} style={{ right: profile.warMode ? 2 : 22 }} />
            </button>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
            <div className="flex items-center gap-2.5">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-500 ${profile.lightMode ? "bg-amber-500/20" : "bg-zinc-800"}`} style={{ transform: profile.lightMode ? "rotate(0deg)" : "rotate(180deg)" }}>
                {profile.lightMode ? <Sun size={15} className="text-amber-400" /> : <Moon size={15} className="text-zinc-500" />}
              </div>
              <div>
                <div className="text-base font-bold text-zinc-200">מצב תצוגה</div>
                <div className="text-[12px] text-zinc-600 mt-0.5">{profile.lightMode ? "בהיר" : "כהה"}</div>
              </div>
            </div>
            <button
              onClick={() => updateProfile({ lightMode: !profile.lightMode })}
              className={`w-12 h-7 rounded-full relative transition-colors shrink-0 ${profile.lightMode ? "bg-amber-500" : "bg-zinc-700"}`}
              style={profile.lightMode ? { boxShadow: "0 0 10px 1px rgba(245,158,11,0.5)" } : undefined}
            >
              <span className="absolute top-0.5 w-6 h-6 rounded-full bg-white transition-all" style={{ right: profile.lightMode ? 2 : 22 }} />
            </button>
          </div>

          <div className="pt-3 border-t border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${profile.customBgEnabled ? "bg-emerald-500/20" : "bg-zinc-800"}`}>
                  <ImageIcon size={15} className={profile.customBgEnabled ? "text-emerald-400" : "text-zinc-500"} />
                </div>
                <div>
                  <div className="text-base font-bold text-zinc-200">רקע אישי</div>
                  <div className="text-[12px] text-zinc-600 mt-0.5">תמונה משלכם כרקע לכל המסכים</div>
                </div>
              </div>
              <button
                onClick={() => updateProfile({ customBgEnabled: !profile.customBgEnabled })}
                className={`w-12 h-7 rounded-full relative transition-colors shrink-0 ${profile.customBgEnabled ? "bg-emerald-500" : "bg-zinc-700"}`}
                style={profile.customBgEnabled ? { boxShadow: "0 0 10px 1px rgba(16,185,129,0.5)" } : undefined}
              >
                <span className="absolute top-0.5 w-6 h-6 rounded-full bg-white transition-all" style={{ right: profile.customBgEnabled ? 2 : 22 }} />
              </button>
            </div>
            {profile.customBgEnabled && (
              <div>
                {profile.customBgUrl && (
                  <div className="rounded-lg overflow-hidden mb-2" style={{ boxShadow: "0 0 0 2px #10b98150" }}>
                    <img src={profile.customBgUrl} alt="" className="w-full h-24 object-cover" />
                  </div>
                )}
                <label className={`flex items-center justify-center gap-2 w-full border-2 border-dashed rounded-lg py-3 cursor-pointer transition ${uploadingBg ? "border-zinc-700 text-zinc-600" : "border-zinc-700 text-zinc-400 hover:border-emerald-500/50 hover:text-emerald-400"}`}>
                  {uploadingBg ? <Loader2 size={16} className="animate-spin" /> : <Camera size={16} />}
                  <span className="text-sm font-bold">{uploadingBg ? "מעלה..." : profile.customBgUrl ? "החליפו תמונה" : "העלו או צלמו תמונה"}</span>
                  <input type="file" accept="image/*" capture="environment" className="hidden" disabled={uploadingBg} onChange={(e) => handleBgFile(e.target.files?.[0])} />
                </label>
              </div>
            )}
          </div>
        </div>
      </Card>
      </>
      )}

      {profileView === "about" && (
        <div className="space-y-4">
          <div className="relative rounded-3xl overflow-hidden p-6 tech-grid" style={{ background: "linear-gradient(160deg, #10b98122, transparent 55%), var(--card-base)", boxShadow: "0 0 0 1px #10b98135 inset" }}>
            <div className="absolute -left-8 -top-8 w-40 h-40 rounded-full blur-3xl opacity-30 bg-emerald-500" />
            <div className="relative">
              <div className="text-2xl font-black text-zinc-50 mb-1.5">על המערכת</div>
              <div className="text-[13px] text-emerald-400 font-bold leading-relaxed">מערכת חדשנית וטכנולוגית שנבנתה במטרה להעניק לכל מתאמן בכושר קרבי את הכלים המתקדמים ביותר</div>
            </div>
          </div>

          {[
            { icon: Bot, hex: "#10b981", title: "AI מתקדם שמכיר אותך", text: "מנגנון בינה מלאכותית ייעודי המתמחה בכושר וההכנה הצבאית, מנתח את הנתונים, רמת הכושר והיעדים שלך, ומתאים את האימון הנכון ביותר - כוח, ריצה, סיבולת, הכנה לגיבושים. מבוסס על מחקרים ותובנות ממוסדות מחקר מובילים בישראל ובעולם." },
            { icon: BarChart3, hex: "#38bdf8", title: "לוח זמנים ומאגר מקצועי", text: "כל משתמש מקבל את לוח הזמנים השבועי שנבנה עבורו על ידי המאמן, לצד אפשרות להוסיף אימונים נוספים ממאגר עצום שנוצר במיוחד עבור עולם הכושר הקרבי - הכל במקום אחד, מסודר וברור." },
            { icon: Newspaper, hex: "#f59e0b", title: "תוכן שנכתב על ידי מי שהיה שם", text: "אחת לכמה ימים עולים תכנים חדשים - טיפים ותובנות שנכתבו על ידי מלש\"בים שעברו את הדרך והתקבלו ליחידות מיוחדות, לצד תוכן ערכי שעוזר להכיר לעומק את היחידות והגיבושים." },
            { icon: TrendingUp, hex: "#ef4444", title: "מעקב התקדמות אמיתי", text: "מדידות כוח, תוצאות ריצה ומבחני יכולת נשמרים ומוצגים בגרפים ברורים. מד העומס השבועי מנתח את רמת העומס המצטברת, ומד הרצף עוקב אחר ההתמדה - כמה אימונים בוצעו וכמה הגעה נשמרה." },
            { icon: Shield, hex: "#a78bfa", title: "המאמן רואה את התמונה המלאה", text: "בסוף כל חודש המאמן רואה את רמת ההשקעה של כל מתאמן, אחוזי הנוכחות והמחויבות שהוצגה - כי הצלחה בגיבושים לא נבנית ביום אחד, אלא מהרגלים קטנים והתמדה לאורך זמן." },
          ].map((box) => (
            <div key={box.title} className="rounded-2xl p-5" style={{ background: `linear-gradient(135deg, ${box.hex}15, transparent 60%), var(--card-base-alt)`, boxShadow: `0 0 0 1px ${box.hex}30 inset` }}>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${box.hex}20` }}>
                  <box.icon size={17} style={{ color: box.hex }} />
                </div>
                <div className="text-base font-black text-zinc-100">{box.title}</div>
              </div>
              <div className="text-[13px] text-zinc-400 leading-relaxed">{box.text}</div>
            </div>
          ))}

          <div className="rounded-2xl p-5 text-center" style={{ background: "linear-gradient(135deg, #10b98118, transparent 60%), var(--card-base-alt)", boxShadow: "0 0 0 1px #10b98130 inset" }}>
            <div className="text-[14px] text-zinc-300 leading-relaxed font-semibold">המטרה שלנו: לא רק להכין מתאמנים חזקים יותר פיזית, אלא לבנות אנשים מוכנים יותר - עם ידע, משמעת, וחוסן מנטלי.</div>
          </div>
        </div>
      )}

      <GlowButton tone="ghost" icon={LogOut} className="w-full" onClick={() => setLogoutConfirmOpen(true)}>
        התנתקות
      </GlowButton>

      {logoutConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm" dir="rtl" onClick={() => setLogoutConfirmOpen(false)}>
          <div className="w-full sm:max-w-xs bg-zinc-950 border border-zinc-800 rounded-t-3xl sm:rounded-3xl p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col items-center text-center mb-4">
              <LogOut size={28} className="text-zinc-400 mb-2" />
              <div className="text-base font-black text-zinc-100">האם אתה בטוח שאתה רוצה לצאת מהמערכת?</div>
            </div>
            <div className="flex gap-2">
              <GlowButton tone="ghost" className="flex-1" onClick={() => setLogoutConfirmOpen(false)}>לא</GlowButton>
              <GlowButton tone="red" icon={LogOut} className="flex-1" onClick={onLogout}>כן</GlowButton>
            </div>
          </div>
        </div>
      )}

      {warConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm" dir="rtl" onClick={() => setWarConfirmOpen(false)}>
          <div className="w-full sm:max-w-xs bg-zinc-950 border border-red-600/40 rounded-t-3xl sm:rounded-3xl p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col items-center text-center mb-4">
              <Siren size={28} className="text-red-400 mb-2" />
              <div className="text-base font-black text-zinc-100">להפעיל מצב מלחמה?</div>
              <div className="text-sm text-zinc-500 mt-1.5">דף הבית שלך יוצג מלא בתוכנית חירום של 6 שבועות. אפשר לכבות בחזרה בכל רגע מכאן.</div>
            </div>
            <div className="flex gap-2">
              <GlowButton tone="ghost" className="flex-1" onClick={() => setWarConfirmOpen(false)}>ביטול</GlowButton>
              <GlowButton tone="red" icon={Siren} className="flex-1" onClick={() => { updateProfile({ warMode: true }); setWarConfirmOpen(false); }}>כן, בטוח/ה</GlowButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================== ATTENDANCE TAB (TEAM LEADER) ============================== */


/* ============================== MANAGEMENT TAB (ADMIN) ============================== */

const UNIT_INFO_SUBCATS = [["ערכים", "ערכים"]];

/* ============================== COACH HOME (teams, members, push training, appoint leaders) ============================== */


/* ============================== COACH CALENDARS (trainee monitoring by team) ============================== */


/* ============================== COACH FEEDBACK (attendance %, end-of-training feedback, monthly leaderboard) ============================== */


/* ============================== COACH CONTENT (publishing - articles, training bank, unit info, values) ============================== */


/* ============================== TRAINING FEEDBACK PAGE ============================== */


/* ============================== ROOT APP ============================== */

export default function CombatFitApp() {
  const [authState, setAuthState] = useState(() => {
    // Skips the intro screen entirely for anyone who's already seen it on this
    // device/browser before - localStorage persists across visits, which is what
    // actually achieves "remember this computer already came here" (a literal IP
    // address isn't something a website can reliably read or store client-side).
    try {
      return localStorage.getItem("sayert_intro_seen") ? "auth" : "intro";
    } catch (e) {
      return "intro";
    }
  }); // 'intro' | 'auth' | 'onboarding' | 'app'
  const [currentUser, setCurrentUser] = useState(null);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState("home");
  // Single source of truth for premium status - reuses the payment infrastructure:
  // not required to pay at all (free network) counts as premium; required but not
  // yet confirmed by an admin means still on the free tier.
  const isPremium = true; // no premium tier: everyone gets everything
  const [tabResetSignal, setTabResetSignal] = useState(0);
  const mainScrollRef = useRef(null);
  const scrollContentToTop = () => mainScrollRef.current?.scrollTo({ top: 0, behavior: "instant" });

  const [personalLogs, setPersonalLogs] = useState([]);
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [trainingContent, setTrainingContent] = useState([]);

  function showToast(msg, tone = "info") { setToast({ msg, tone }); }
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (authState !== "app" || !currentUser) return;
    let cancelled = false;
    (async () => {
      const [arts, logs, tb] = await Promise.all([
        loadArticlesRemote(),
        loadPersonalLogsRemote(currentUser.id),
        loadContentRemote("training_pool"),
      ]);
      if (cancelled) return;
      setArticles(arts);
      setPersonalLogs(logs);
      setTrainingContent(tb);
    })();
    return () => { cancelled = true; };
  }, [authState, currentUser?.id]);

  function handleAuthed(user) {
    setCurrentUser(user);
    setAuthState(user.onboarded ? "app" : "onboarding");
  }
  const [restoringSession, setRestoringSession] = useState(() => useSupabase());
  useEffect(() => {
    if (currentUser || !useSupabase()) return; // already logged in, or running in local-demo mode - nothing to restore
    (async () => {
      const authData = await restorePersistedSession();
      if (!authData) { setRestoringSession(false); return; }
      try {
        const appUser = await fetchOwnProfile(authData.user?.id);
        if (appUser) { handleAuthed(appUser); } else { clearPersistedSession(); }
      } catch (e) {
        clearPersistedSession();
      } finally {
        setRestoringSession(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!currentUser) return;
    touchSessionActivity();
    const id = setInterval(touchSessionActivity, 5 * 60 * 1000); // keep the 7-day window alive while actively using the app
    return () => clearInterval(id);
  }, [currentUser]);
  function handleOnboardingDone(user) {
    setCurrentUser(user);
    setAuthState("app");
  }
  function handleLogout() {
    clearPersistedSession();
    setCurrentUser(null);
    setAuthState("auth");
    setActiveTab("home");
  }

  async function addPersonalLog(entry) {
    const saved = await addPersonalLogRemote(currentUser.id, entry);
    setPersonalLogs((prev) => [saved, ...prev]);
  }
  async function updatePersonalLog(id, patch) {
    setPersonalLogs((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    await updatePersonalLogRemote(currentUser.id, id, patch);
  }
  async function removePersonalLog(id) {
    await removePersonalLogRemote(currentUser.id, id);
    setPersonalLogs((prev) => prev.filter((l) => l.id !== id));
  }
  async function updateProfile(patch) {
    const newUser = { ...currentUser, profile: { ...currentUser.profile, ...patch } };
    setCurrentUser(newUser);
    try {
      await saveUserProfile(newUser);
    } catch (e) {
      showToast("שגיאה בשמירה", "error");
    }
  }
  async function setGibushDate(dateStr, gibushType) {
    const newUser = { ...currentUser, profile: { ...currentUser.profile, gibushDate: dateStr, gibushType: gibushType || currentUser.profile?.gibushType || "" } };
    setCurrentUser(newUser);
    try {
      await saveUserProfile(newUser);
    } catch (e) {
      showToast("שגיאה בשמירת מועד הגיבוש", "error");
    }
  }


  const individualTabs = [
    { id: "home", label: "בית", icon: Home },
    { id: "values", label: "עבודה ערכית", icon: Heart },
    { id: "path", label: "המסלול שלי", icon: Crosshair },
    { id: "hub", label: "מאגר", icon: BookOpen },
    { id: "profile", label: "פרופיל", icon: User },
  ];
  const tabs = individualTabs;
  const isLight = Boolean(currentUser?.profile?.lightMode);
  const customBg = currentUser?.profile?.customBgEnabled ? currentUser?.profile?.customBgUrl : null;

  return (
    <ErrorBoundary>
    <style>{`
      /* The app is designed for phone width only. Every place that needs the shell width
         (the shell itself, ambient layers, the top progress bar) reads this one variable. */
      :root { --app-max-width: 448px; }

      /* Touch + keyboard quality for every screen */
      html { -webkit-tap-highlight-color: transparent; }
      button, [role="button"], a, input, select, textarea { touch-action: manipulation; }
      button:focus-visible, [role="button"]:focus-visible, a:focus-visible { outline: 2px solid #22d3ee; outline-offset: 2px; }
      /* small icon buttons (20-32px) get an invisible 44px-ish hit area so they are easy to tap */
      button[class~="w-5"]:not(.absolute):not(.fixed):not(.sticky), button[class~="w-6"]:not(.absolute):not(.fixed):not(.sticky),
      button[class~="w-7"]:not(.absolute):not(.fixed):not(.sticky), button[class~="w-8"]:not(.absolute):not(.fixed):not(.sticky) { position: relative; }
      button[class~="w-5"]::after, button[class~="w-6"]::after, button[class~="w-7"]::after, button[class~="w-8"]::after { content: ""; position: absolute; inset: -7px; }
      @media (prefers-reduced-motion: reduce) { *:not(.animate-spin), *:not(.animate-spin)::before, *:not(.animate-spin)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }

      /* Print mode: strip every decorative/interactive layer (ambient backgrounds, glow,
         tilt, frames, scroll bars, nav, buttons) down to plain readable black-on-white
         content. Scoped under body.print-mode so it only applies when the person actually
         asks to print a specific screen, not globally on every real print accidentally. */
      @media print {
        body.print-mode .fx-ambience, body.print-mode .hm-ambience, body.print-mode [class*="FxScrollBar"],
        body.print-mode button, body.print-mode .no-print { display: none !important; }
        body.print-mode, body.print-mode * { background: #fff !important; color: #000 !important; box-shadow: none !important; animation: none !important; transform: none !important; }
        body.print-mode .print-show { display: block !important; }
      }
    `}</style>
    <div dir="rtl" className="w-full min-h-screen bg-black flex justify-center" style={{ fontFamily: "'Heebo', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif" }}>
      <div
        className={`w-full min-h-screen border-x flex flex-col h-screen relative ${isLight ? "light-theme border-zinc-200" : "border-zinc-900"}`}
        style={{
          maxWidth: "var(--app-max-width)",
          background: customBg
            ? `linear-gradient(${isLight ? "rgba(248,250,252,0.88)" : "rgba(0,0,0,0.82)"}, ${isLight ? "rgba(248,250,252,0.88)" : "rgba(0,0,0,0.82)"}), url(${customBg})`
            : isLight
            ? "radial-gradient(ellipse 100% 40% at 50% 0%, rgba(16,185,129,0.08), transparent 70%), #f8fafc"
            : "radial-gradient(ellipse 100% 40% at 50% 0%, rgba(16,185,129,0.06), transparent 70%), #000",
          backgroundSize: customBg ? "cover" : undefined,
          backgroundPosition: customBg ? "center" : undefined,
          backgroundAttachment: customBg ? "fixed" : undefined,
        }}
      >
        <InstallGate />
        <OfflineBanner />
        {!isLight && !customBg && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
            <div className="absolute w-72 h-72 rounded-full blur-3xl opacity-[0.12] bg-emerald-500" style={{ top: "-5%", right: "-15%", animation: "floatBlob1 18s ease-in-out infinite" }} />
            <div className="absolute w-64 h-64 rounded-full blur-3xl opacity-[0.10] bg-sky-500" style={{ top: "35%", left: "-20%", animation: "floatBlob2 22s ease-in-out infinite" }} />
            <div className="absolute w-56 h-56 rounded-full blur-3xl opacity-[0.09] bg-amber-500" style={{ bottom: "5%", right: "-10%", animation: "floatBlob3 26s ease-in-out infinite" }} />
            <div className="absolute inset-0 tech-grid opacity-[0.35]" />
          </div>
        )}
        <style>{`
          /* Heebo font is loaded via <link> in index.html, not @import, for performance */
          @keyframes floatBlob1 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50%      { transform: translate(-30px, 40px) scale(1.15); }
          }
          @keyframes floatBlob2 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50%      { transform: translate(25px, -35px) scale(1.1); }
          }
          @keyframes floatBlob3 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50%      { transform: translate(-20px, -25px) scale(1.2); }
          }
          @keyframes glowPulse {
            0%, 100% { box-shadow: 0 0 6px 1px var(--glow-strong), 0 0 18px 4px var(--glow-soft); }
            50%      { box-shadow: 0 0 14px 3px var(--glow-strong), 0 0 34px 8px var(--glow-soft); }
          }
          .glow-btn {
            background-color: #000;
            animation: glowPulse 2.2s ease-in-out infinite;
          }
          .glow-pulse {
            animation: glowPulse 2.2s ease-in-out infinite;
          }
          .tech-grid {
            background-image: linear-gradient(rgba(16,185,129,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.06) 1px, transparent 1px);
            background-size: 18px 18px;
          }
          .tech-corners {
            position: relative;
          }
          .tech-corners::before, .tech-corners::after {
            content: '';
            position: absolute;
            width: 10px;
            height: 10px;
            border-color: inherit;
            pointer-events: none;
          }
          .tech-corners::before {
            top: -1px; right: -1px;
            border-top: 2px solid; border-right: 2px solid;
          }
          .tech-corners::after {
            bottom: -1px; left: -1px;
            border-bottom: 2px solid; border-left: 2px solid;
          }
          @keyframes tabFadeIn {
            from { opacity: 0; }
            to   { opacity: 1; }
          }
          .tab-fade {
            animation: tabFadeIn 0.2s ease-out;
          }

          /* ===== Light theme overrides (freshly re-scanned against every class in the file) ===== */
          .light-theme [class~="bg-black"] { background-color: #ffffff !important; }
          .light-theme [class~="bg-black/30"] { background-color: rgba(0,0,0,0.12) !important; }
          .light-theme [class~="bg-black/60"] { background-color: rgba(255,255,255,0.9) !important; }
          .light-theme [class~="bg-black/70"] { background-color: rgba(255,255,255,0.92) !important; }
          .light-theme [class~="bg-black/80"] { background-color: rgba(255,255,255,0.94) !important; }
          .light-theme [class~="bg-black/90"] { background-color: rgba(255,255,255,0.96) !important; }
          .light-theme [class~="bg-zinc-700"] { background-color: #cbd5e1 !important; }
          .light-theme [class~="bg-zinc-800"] { background-color: #e2e8f0 !important; }
          .light-theme [class~="bg-zinc-900"] { background-color: #ffffff !important; }
          .light-theme [class~="bg-zinc-900/40"] { background-color: rgba(241,245,249,0.75) !important; }
          .light-theme [class~="bg-zinc-900/60"] { background-color: rgba(248,250,252,0.9) !important; }
          .light-theme [class~="bg-zinc-900/70"] { background-color: rgba(255,255,255,0.92) !important; }
          .light-theme [class~="bg-zinc-900/80"] { background-color: rgba(255,255,255,0.95) !important; }
          .light-theme [class~="bg-zinc-950"] { background-color: #f1f5f9 !important; }
          .light-theme [class~="border-zinc-600"] { border-color: #cbd5e1 !important; }
          .light-theme [class~="border-zinc-700"] { border-color: #cbd5e1 !important; }
          .light-theme [class~="border-zinc-800"] { border-color: #e2e8f0 !important; }
          .light-theme [class~="border-zinc-800/60"] { border-color: rgba(226,232,240,0.8) !important; }
          .light-theme [class~="border-zinc-800/80"] { border-color: rgba(226,232,240,0.9) !important; }
          .light-theme [class~="border-zinc-900"] { border-color: #e2e8f0 !important; }
          .light-theme [class~="text-zinc-50"] { color: #000000 !important; }
          .light-theme [class~="text-zinc-100"] { color: #000000 !important; }
          .light-theme [class~="text-zinc-200"] { color: #111111 !important; }
          .light-theme [class~="text-zinc-300"] { color: #1f1f1f !important; }
          .light-theme [class~="text-zinc-400"] { color: #3f3f46 !important; }
          .light-theme [class~="text-zinc-500"] { color: #52525b !important; }
          .light-theme [class~="text-zinc-600"] { color: #71717a !important; }
          .light-theme [class~="text-zinc-700"] { color: #a1a1aa !important; }
          .light-theme [class~="placeholder-zinc-600"]::placeholder { color: #a1a1aa !important; }
          .light-theme [class~="shadow-black"] { --tw-shadow-color: rgba(0,0,0,0.08) !important; }
          :root { --card-base: #0a0a0a; --card-base-alt: #111113; --card-base-2: #000; }
          .light-theme { --card-base: #ffffff; --card-base-alt: #f8fafc; --card-base-2: #ffffff; }
          .light-theme [class~="shadow-black/50"] { --tw-shadow-color: rgba(0,0,0,0.08) !important; }
        `}</style>
        {restoringSession ? (
          <div className="flex-1 flex items-center justify-center min-h-screen">
            <Loader2 size={24} className="animate-spin text-emerald-500" />
          </div>
        ) : (
          <>
            {authState === "intro" && <IntroCarousel onDone={() => setAuthState("auth")} />}
            {authState === "auth" && <AuthScreen onAuthed={handleAuthed} showToast={showToast} />}
          </>
        )}
        {authState === "onboarding" && currentUser && <OnboardingFlow user={currentUser} onDone={handleOnboardingDone} showToast={showToast} />}
        {authState === "app" && currentUser && (
          <>
            <AppHeader user={currentUser} />
            <div key={activeTab} ref={mainScrollRef} className="flex-1 overflow-y-auto tab-fade">
              <ErrorBoundary key={activeTab}>
              {activeTab === "home" && (
                <HomeTab
                  warMode={Boolean(currentUser.profile?.warMode)}
                  goToWarChat={() => setActiveTab("chat")}
                  personalLogs={personalLogs}
                  goToHub={() => setActiveTab("hub")}
                  goToFitness={() => setActiveTab("fitness")}
                  goToPath={() => setActiveTab("path")}
                  goToProfile={() => setActiveTab("profile")}
                  isIndividual
                  trainingContent={trainingContent}
                  articles={articles}
                  profile={currentUser.profile}
                  showToast={showToast}
                  userId={currentUser.id}
                  requiresPayment={currentUser.requiresPayment}
                  isPremium={isPremium}
                  paymentStatus={currentUser.paymentStatus}
                  removePersonalLog={removePersonalLog}
                  updateProfile={updateProfile}
                  resetSignal={tabResetSignal}
                  scrollToTop={scrollContentToTop}
                />
              )}
              {activeTab === "values" && <ValuesWorkTab userId={currentUser.id} profile={currentUser.profile} showToast={showToast} />}
              {activeTab === "chat" && <ChatTab warMode={Boolean(currentUser.profile?.warMode)} showToast={showToast} profile={currentUser.profile} userId={currentUser.id} isPremium={isPremium} />}
              {activeTab === "path" && (isPremium ? (
                <PathTab profile={currentUser.profile} userId={currentUser.id} showToast={showToast} trainingContent={trainingContent} addPersonalLog={addPersonalLog} personalLogs={personalLogs} removePersonalLog={removePersonalLog} isPremium={isPremium} onSetGibushDate={setGibushDate} />
              ) : (
                <PremiumLock icon={Crosshair} title="המסלול שלי - פיצ׳ר פרימיום" description="בניית תוכנית אימונים אישית ב-AI, מותאמת ליעד ולגיבוש שלך, זמינה רק במנוי הפרימיום." goToUpgrade={() => setActiveTab("home")} />
              ))}
              {activeTab === "hub" && <HubTab articles={articles} profile={currentUser.profile} resetSignal={tabResetSignal} scrollToTop={scrollContentToTop} userId={currentUser.id} showToast={showToast} isPremium={isPremium} />}
              {activeTab === "fitness" && <FitnessTab userId={currentUser.id} showToast={showToast} goToHome={() => setActiveTab("home")} />}
              {activeTab === "profile" && <ProfileTab user={currentUser} setCurrentUser={setCurrentUser} showToast={showToast} onLogout={handleLogout} goBack={() => setActiveTab("home")} />}
              </ErrorBoundary>
            </div>
            {<BottomNav tabs={tabs} active={activeTab} setActive={setActiveTab} onSameTabClick={() => setTabResetSignal((n) => n + 1)} />}
          </>
        )}
        <Toast toast={toast} />
      </div>
    </div>
    </ErrorBoundary>
  );
}
