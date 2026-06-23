import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Car,
  Wifi,
  Coffee,
  CheckCircle,
  ChevronDown,
  MessageCircle,
  Settings,
  Star,
  MapPin,
  Calendar,
  Users,
  Compass,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Heart,
  HelpCircle,
  Infinity,
  Sun,
  Moon
} from "lucide-react";
import { Apartment, Testimonial, FAQ } from "./types";
import {
  INITIAL_APARTMENTS,
  INITIAL_TESTIMONIALS,
  INITIAL_FAQS,
  DEFAULT_WHATSAPP_NUMBER,
  DEFAULT_BRAND_NAME,
  DEFAULT_BRAND_SLOGAN
} from "./data/initialData";
import ApartmentCard from "./components/ApartmentCard";
import BookingFormModal from "./components/BookingFormModal";
import AdminPanelModal from "./components/AdminPanelModal";
import { calculateStayPrice } from "./utils/priceCalculator";

export default function App() {
  // 1. Core Config States loaded from LocalStorage
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [whatsappNumber, setWhatsappNumber] = useState(DEFAULT_WHATSAPP_NUMBER);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [faqs, setFaqs] = useState<FAQ[]>(INITIAL_FAQS);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedVibe, setSelectedVibe] = useState<string>("all");

  // 2. Booking Widget Inline check properties
  const [quickAptId, setQuickAptId] = useState("");
  const [quickCheckIn, setQuickCheckIn] = useState("");
  const [quickCheckOut, setQuickCheckOut] = useState("");
  const [quickAdults, setQuickAdults] = useState(2);
  const [quickChildren, setQuickChildren] = useState(0);

  // 3. UI/Modal States
  const [selectedAptForBooking, setSelectedAptForBooking] = useState<Apartment | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Load state from localStorage on mount
  useEffect(() => {
    const storedApts = localStorage.getItem("second_floor_apartments");
    if (storedApts) {
      try {
        setApartments(JSON.parse(storedApts));
      } catch (e) {
        setApartments(INITIAL_APARTMENTS);
      }
    } else {
      setApartments(INITIAL_APARTMENTS);
      localStorage.setItem("second_floor_apartments", JSON.stringify(INITIAL_APARTMENTS));
    }

    const storedPhone = localStorage.getItem("second_floor_whatsapp");
    if (storedPhone) {
      setWhatsappNumber(storedPhone);
    } else {
      setWhatsappNumber(DEFAULT_WHATSAPP_NUMBER);
      localStorage.setItem("second_floor_whatsapp", DEFAULT_WHATSAPP_NUMBER);
    }

    // Default dates for the Quick Widget
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 2);

    const formatDate = (date: Date) => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, "0");
      const dd = String(date.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    };

    setQuickCheckIn(formatDate(today));
    setQuickCheckOut(formatDate(tomorrow));

    // Load dark mode option
    const storedDarkMode = localStorage.getItem("second_floor_dark_mode");
    if (storedDarkMode === "true") {
      setIsDarkMode(true);
    }
  }, []);

  // Sync state helpers
  const handleUpdateApartments = (updatedList: Apartment[]) => {
    setApartments(updatedList);
    localStorage.setItem("second_floor_apartments", JSON.stringify(updatedList));
  };

  const handleUpdateWhatsappNumber = (newNum: string) => {
    setWhatsappNumber(newNum);
    localStorage.setItem("second_floor_whatsapp", newNum);
  };

  // Launch modal for specific apartment
  const handleOpenBookingForApt = (apt: Apartment) => {
    setSelectedAptForBooking(apt);
    setIsBookingOpen(true);
  };

  // Triggers inline reservation text building
  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenApt = apartments.find((a) => a.id === quickAptId) || apartments[0];
    if (!chosenApt) return;

    const startParts = quickCheckIn.split("-");
    const endParts = quickCheckOut.split("-");
    const startFormatted = startParts.length === 3 ? `${startParts[2]}/${startParts[1]}` : quickCheckIn;
    const endFormatted = endParts.length === 3 ? `${endParts[2]}/${endParts[1]}` : quickCheckOut;

    // Calculate stay duration
    let stayDurationText = "";
    let priceText = "";
    if (quickCheckIn && quickCheckOut) {
      const calcPrice = calculateStayPrice(chosenApt, quickCheckIn, quickCheckOut);
      if (calcPrice.numberOfNights > 0) {
        stayDurationText = ` ל-${calcPrice.numberOfNights} לילות`;
        priceText = `\n\n*סה"כ עלות משוערת:* ₪${calcPrice.totalPrice} (לפי ₪${calcPrice.averagePricePerNight} בממוצע ללילה)`;
      }
    }

    const message = `היי Second Floor!

ראיתי את דירת *${chosenApt.nameHe}* וממש עשיתם לי חשק להתארח אצלכם!

*פרטי השהות המבוקשים${stayDurationText}:*
מתאריך: *${startFormatted}* עד תאריך: *${endFormatted}*${priceText}

*הרכב האורחים:*
מבוגרים: *${quickAdults}*
ילדים: *${quickChildren}*

אשמח מאוד שתחזרו אליי עם מידע על זמינות בתאריכים האלו ומחיר סופי. תודה רבה!`;
    const cleanNumber = whatsappNumber.replace(/[+\s-]/g, "");
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // Initialize quick pick to first apartment
  useEffect(() => {
    if (apartments.length > 0 && !quickAptId) {
      setQuickAptId(apartments[0].id);
    }
  }, [apartments]);

  const activeHeroApt = apartments.find((a) => a.id === quickAptId) || apartments[0];
  const heroBgImage = activeHeroApt?.images?.[0] || "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1600";

  return (
    <div className={`min-h-screen font-sans rtl overflow-x-hidden pb-12 selection:bg-amber-100 selection:text-amber-950 transition-colors duration-300 noise-bg ${
      isDarkMode ? "dark bg-[#0a0f1d] text-white" : "bg-[#ece8df] text-slate-900"
    }`}>
      {/* Scroll Progress Indicator Bar */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-l from-amber-500 via-[#d1ac36] to-yellow-400 z-[100] transition-all duration-75 origin-right pointer-events-none shadow-[0_1px_8px_rgba(212,175,55,0.3)]"
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* 1. Luxurious Floating Glass Navigation */}
      <div className="w-full px-4 pt-4 sticky top-0 z-50">
        <nav id="app-nav" className={`max-w-7xl mx-auto rounded-2xl border px-5 py-3.5 transition-all duration-300 glass-panel shadow-lg ${
          isDarkMode ? "border-slate-800/80 text-white" : "border-slate-250 text-slate-900"
        }`}>
          <div className="flex justify-between items-center">
            
            {/* Logo Brand Title with Serif Flair */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4af37] to-[#b5922e] flex items-center justify-center font-luxury font-black text-lg text-slate-950 shadow-md transform hover:rotate-6 transition-transform">
                <span>2F</span>
              </div>
              <div>
                <span className="block font-display font-medium text-lg tracking-tight uppercase">
                  {DEFAULT_BRAND_NAME}
                </span>
                <span className="block text-[9px] font-control font-black tracking-widest -mt-1 uppercase text-[#d4af37]">
                  Boutique Suites
                </span>
              </div>
            </div>

            {/* Premium Navigation Action Links */}
            <div className="flex items-center gap-2 sm:gap-4 font-control text-xs font-semibold">
              <a
                href="#apartments-section"
                className={`px-3 py-2 rounded-xl hidden sm:inline-block transition-all hover:bg-[#d4af37]/10 hover:text-[#d4af37] ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                הדירות שלנו 🚪
              </a>
              <a
                href="#value-points"
                className={`px-3 py-2 rounded-xl hidden md:inline-block transition-all hover:bg-[#d4af37]/10 hover:text-[#d4af37] ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                למה אנחנו? ✧
              </a>
              <a
                href="#vibe-curator"
                className={`px-3 py-2 rounded-xl hidden lg:inline-block transition-all hover:bg-[#d4af37]/10 hover:text-[#d4af37] ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                התאמת וייב 🎨
              </a>
              
              <a
                href={`https://wa.me/${whatsappNumber.replace(/[+\s-]/g, "")}?text=${encodeURIComponent("היי! אשמח לשאול לגבי דירות האירוח שלכם")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white transition-all shadow-sm"
              >
                <MessageCircle size={14} className="fill-current" />
                <span className="hidden xs:inline">דברו איתנו</span>
              </a>

              {/* Day/Night Transition trigger with micro-physics scale */}
              <button
                onClick={() => {
                  const newVal = !isDarkMode;
                  setIsDarkMode(newVal);
                  localStorage.setItem("second_floor_dark_mode", String(newVal));
                }}
                className={`p-2 rounded-xl transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center ${
                  isDarkMode 
                    ? "text-yellow-400 bg-slate-800/80 border border-slate-700/50" 
                    : "text-slate-500 bg-slate-100 border border-slate-200"
                }`}
                title={isDarkMode ? "למצב בהיר" : "למצב כהה"}
              >
                {isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              {/* Exclusive Manager button */}
              <button
                id="admin-panel-trigger"
                onClick={() => setIsAdminOpen(true)}
                title="מרכז ניהול"
                className={`p-2 rounded-xl cursor-pointer transition-all hover:scale-105 active:scale-95 border ${
                  isDarkMode 
                    ? "text-slate-400 border-slate-800 hover:text-[#d4af37] hover:bg-slate-800" 
                    : "text-slate-400 border-slate-200 hover:text-[#d4af37] hover:bg-slate-50"
                }`}
              >
                <Settings size={15} />
              </button>
            </div>

          </div>
        </nav>
      </div>

      {/* 2. Cinematic Editorial Hero Section */}
      <section id="hero-banner" className="relative min-h-[640px] lg:min-h-[700px] flex items-center pt-6 pb-20 px-4 md:px-8 overflow-hidden">
        
        {/* Background Apartment Creative Image Cover */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            key={heroBgImage}
            src={heroBgImage}
            alt={activeHeroApt?.nameHe || "Second Floor Luxury Suite"}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ 
              opacity: isDarkMode ? 0.45 : 0.78,
              scale: 1
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full h-full object-cover select-none pointer-events-none object-center lg:object-left"
            referrerPolicy="no-referrer"
          />
          {/* Gradients that secure contrast for any light or dark backgrounds */}
          <div className={`absolute inset-0 transition-colors duration-1000 ${
            isDarkMode 
              ? "bg-gradient-to-l from-[#0a0f1d] via-[#0a0f1d]/85 to-transparent" 
              : "bg-gradient-to-l from-[#ece8df] via-[#ece8df]/75 to-transparent"
          }`} />
          {/* Symmetric overlay for small screens to guarantee 100% legibility */}
          <div className={`absolute inset-0 lg:hidden transition-colors duration-1000 ${
            isDarkMode ? "bg-[#0a0f1d]/70" : "bg-[#ece8df]/72"
          }`} />
        </div>

        {/* Glow Spheres */}
        <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-12 right-1/4 w-[500px] h-[500px] rounded-full bg-[#d4af37]/10 blur-[120px]" />
          <div className="absolute bottom-10 left-10 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 relative z-10">
          
          {/* Main Editorial Slogan Pitch */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-right">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#d4af37]/5 text-[#d4af37] text-[10px] font-black uppercase rounded-full border border-[#d4af37]/20 mb-5 self-start tracking-widest">
                <Sparkles size={11} className="fill-[#d4af37]" />
                CONCEPT LUXURY EXPERIENCE
              </span>
              <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-7xl font-display font-medium text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                לא סתם עוד לילה. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f3e5ab] relative inline-block py-1">
                  חוויה קוסמית של עיצוב.
                </span>
              </h1>
            </div>

            <p id="hero-subtitle" className={`text-base sm:text-lg leading-relaxed max-w-xl font-normal ${isDarkMode ? "text-slate-300" : "text-slate-650"}`}>
              תכירו את דירות הקונספט יוצאות הדופן של <span className="font-bold text-slate-950 dark:text-white">{DEFAULT_BRAND_NAME}</span>. החלפנו את הקירות הלבנים המשעממים בפיצוץ אומנותי של פופ-ארט, סגנון ויוקרה. ליהנות מחומרי פרימיום, חניה צמודה מובטחת חינם והזמנה ישירה ללא עמלות תיווך מיותרות.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#apartments-section"
                className="px-7 py-4 bg-slate-950 dark:bg-slate-800 hover:bg-[#d4af37] dark:hover:bg-[#d4af37] text-white hover:text-slate-950 font-black rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] border border-white/5 cursor-pointer font-control text-xs tracking-wider"
              >
                <span>הכירו את הדירות 🔑</span>
                <ArrowLeft size={16} />
              </a>
              <a
                href="#faq-section"
                className={`px-7 py-4 font-black rounded-2xl border transition-all flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer font-control text-xs ${
                  isDarkMode 
                    ? "bg-slate-900 border-slate-800 hover:bg-slate-850 text-white" 
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-900"
                }`}
              >
                <HelpCircle size={16} className="text-[#d4af37]" />
                <span>שאלות ותשובות</span>
              </a>
            </div>

            {/* High-Contrast Luxury Feature Indicators */}
            <div className={`flex flex-wrap items-center gap-6 text-xs font-bold pt-6 border-t max-w-xl ${
              isDarkMode ? "border-slate-850 text-slate-400" : "border-slate-200 text-slate-600"
            }`}>
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500">✓</span>
                <span>חניה צמודה מובטחת חינם</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500">✓</span>
                <span>סיבים אופטיים סופר מהירים</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500">✓</span>
                <span>מכונת אספרסו ופינוקים</span>
              </div>
            </div>
          </div>

          {/* Inline Quick Reservation Widget (5 cols) */}
          <div id="quick-widget-container" className="lg:col-span-5 flex items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.55 }}
              className={`w-full border rounded-3xl shadow-2xl p-6 relative overflow-hidden transition-all duration-300 ${
                isDarkMode 
                  ? "bg-slate-900/90 border-slate-800/80 text-white shadow-black/40" 
                  : "bg-white border-slate-200 shadow-slate-950/10 text-slate-900"
              }`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#d4af37]/10 to-transparent pointer-events-none" />

              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-display font-medium flex items-center gap-2 text-slate-950 dark:text-white">
                  <span>🚀 בדיקת מחיר וזמינות</span>
                </h3>
                <span className="px-2.5 py-1 rounded bg-[#d4af37]/10 text-[#d4af37] text-[10px] font-black tracking-widest uppercase">
                  DIRECT RES
                </span>
              </div>
              
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 leading-normal">
                מלאו פרטים וקבלו הצעת מחיר מותאמת ברגע. בלחיצה אחת עוברים לתיאום וואצאפ מהיר ללא עמלות תיווך!
              </p>

              {apartments.length === 0 ? (
                <div className="p-6 bg-slate-50 dark:bg-slate-950 text-center rounded-2xl text-slate-400 border border-slate-200 dark:border-slate-850">
                  מעדכן מלאי סוויטות פנויות...
                </div>
              ) : (() => {
                const currentQuickApt = apartments.find((a) => a.id === quickAptId) || apartments[0];
                const hasValidDates = quickCheckIn && quickCheckOut;
                const quickCalc = hasValidDates && currentQuickApt ? calculateStayPrice(currentQuickApt, quickCheckIn, quickCheckOut) : null;
                
                return (
                  <form onSubmit={handleQuickSubmit} className="space-y-4">
                    
                    {/* Selected Suite with Dynamic Changing Image Bubble */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">בחרו את סוויטת הבוטיק:</label>
                      <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-950/80 p-2.5 border border-slate-200 dark:border-slate-800 rounded-2xl transition-all">
                        {/* Interactive Circle Thumbnail Image from selected suite */}
                        {currentQuickApt?.images?.[0] && (
                          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#d4af37] shrink-0 shadow-sm relative">
                            <img 
                              src={currentQuickApt.images[0]} 
                              alt="Suite Thumbnail" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <select
                            value={quickAptId}
                            onChange={(e) => setQuickAptId(e.target.value)}
                            className="w-full font-bold text-xs text-slate-900 dark:text-slate-100 bg-transparent focus:outline-none border-none py-1 cursor-pointer"
                          >
                            {apartments.map((a) => (
                              <option key={a.id} value={a.id} className="dark:bg-slate-900 dark:text-white">
                                {a.nameHe} (מחיר: ₪{a.pricePerNight})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Dates input with calendar icon accents */}
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                          <Calendar size={12} className="text-[#d4af37]" />
                          תאריך כניסה
                        </label>
                        <input
                          type="date"
                          value={quickCheckIn}
                          onChange={(e) => setQuickCheckIn(e.target.value)}
                          className="w-full p-3 font-semibold text-xs text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950/80 text-right focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                          <Calendar size={12} className="text-[#d4af37]" />
                          תאריך יציאה
                        </label>
                        <input
                          type="date"
                          value={quickCheckOut}
                          onChange={(e) => setQuickCheckOut(e.target.value)}
                          className="w-full p-3 font-semibold text-xs text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950/80 text-right focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>
                    </div>

                    {/* Guest selection */}
                    <div className="p-3.5 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-950/30 space-y-3.5">
                      <div className="text-[10px] font-bold uppercase text-[#d4af37] tracking-wider">הרכב ומניין האורחים</div>
                      
                      {/* Adults */}
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-600 dark:text-slate-350">מבוגרים (מעל 12):</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setQuickAdults(Math.max(1, quickAdults - 1))}
                            className="w-7 h-7 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 hover:bg-[#d4af37] hover:text-slate-950 transition-colors text-xs cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-5 text-center font-bold text-sm">{quickAdults}</span>
                          <button
                            type="button"
                            onClick={() => setQuickAdults(Math.min(4, quickAdults + 1))}
                            className="w-7 h-7 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 hover:bg-[#d4af37] hover:text-slate-950 transition-colors text-xs cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Children */}
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-600 dark:text-slate-350">ילדים (מגיל 2 עד 12):</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setQuickChildren(Math.max(0, quickChildren - 1))}
                            className="w-7 h-7 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 hover:bg-[#d4af37] hover:text-slate-950 transition-colors text-xs cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-5 text-center font-bold text-sm">{quickChildren}</span>
                          <button
                            type="button"
                            onClick={() => setQuickChildren(Math.min(2, quickChildren + 1))}
                            className="w-7 h-7 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 hover:bg-[#d4af37] hover:text-slate-950 transition-colors text-xs cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* LIVE CALCULATION RECEIPT - Stunning Visual Feedback */}
                    <AnimatePresence>
                      {quickCalc && quickCalc.numberOfNights > 0 ? (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="p-3 border border-emerald-500/20 dark:border-emerald-500/10 rounded-2xl bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 space-y-1.5"
                        >
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span>חישוב עבור קבוצה:</span>
                            <span className="text-[10px] bg-emerald-500/10 dark:bg-emerald-500/20 px-2 py-0.5 rounded">
                              ✓ {quickCalc.numberOfNights} לילות
                            </span>
                          </div>
                          <div className="flex justify-between items-baseline">
                            <span className="text-xs">עלות משוערת לשהות:</span>
                            <div className="text-right">
                              <span className="text-lg font-luxury font-black text-emerald-600 dark:text-emerald-400">₪{quickCalc.totalPrice}</span>
                              <span className="text-[9px] block text-slate-400 -mt-1">(ממוצע ₪{quickCalc.averagePricePerNight}/לילה)</span>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>

                    {/* Magnificent Dynamic Trigger */}
                    <button
                      type="submit"
                      className="w-full py-4 bg-slate-950 hover:bg-[#d4af37] dark:bg-slate-800 dark:hover:bg-[#d4af37] text-white hover:text-slate-950 font-black rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-xs uppercase tracking-wider cursor-pointer border border-white/5"
                    >
                      <MessageCircle size={15} className="fill-current" />
                      <span>שריון מידי בוואצאפ ✦</span>
                    </button>
                  </form>
                );
              })()}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Direct Value Bento Box pitch */}
      <section id="value-points" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-[#d4af37]">OUR PROMISE ✦</span>
          <h2 className="text-3xl md:text-5xl font-display font-medium mt-2 leading-tight">
            למה לשריין ישירות דרכנו? 🚀
          </h2>
          <p className={`text-xs sm:text-sm mt-3 leading-relaxed ${isDarkMode ? "text-slate-450" : "text-slate-500"}`}>
            אורחים שמזמינים דרך האתר מקבלים חבילת הטבות אקסקלוסיביות וסגנון אירוח ייחודי, ללא עמלות תיווך מיותרות.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Free Parking */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0 }}
            className={`border p-6 rounded-3xl relative overflow-hidden transition-all duration-300 group hover:-translate-y-2 glow-card hover:glow-gold ${
              isDarkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white border-slate-200"
            }`}
          >
            {/* Elegant Background Serif Number */}
            <span className="absolute -bottom-8 -left-8 font-luxury text-9xl font-black text-slate-100/60 dark:text-slate-800/30 select-none group-hover:translate-x-3 transition-transform">01</span>
            
            <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center text-2xl mb-6 border border-[#d4af37]/20">
              🅿️
            </div>
            <h3 className="text-lg font-display font-semibold mb-2 text-slate-950 dark:text-white">חניה פרטית צמודה</h3>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 relative z-10">
              אין צורך להסתובב שעות ברחובות תל אביב או לפשוט רגל בחניונים יקרים. לכל אחת מהדירות מקום חניה אקסקלוסיבי שמור, מקורה ואישי צמוד ללובי - חינם לכל אורך השהות!
            </p>
          </motion.div>

          {/* Card 2: No Extra Booking Fees */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`border p-6 rounded-3xl relative overflow-hidden transition-all duration-300 group hover:-translate-y-2 glow-card hover:glow-gold ${
              isDarkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white border-slate-200"
            }`}
          >
            {/* Elegant Background Serif Number */}
            <span className="absolute -bottom-8 -left-8 font-luxury text-9xl font-black text-slate-100/60 dark:text-slate-800/30 select-none group-hover:translate-x-3 transition-transform">02</span>

            <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center text-2xl mb-6 border border-[#d4af37]/20">
              💰
            </div>
            <h3 className="text-lg font-display font-semibold mb-2 text-slate-950 dark:text-white">חיסכון עמלות תיווך</h3>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 relative z-10">
              הפלטפורמות השונות גובות עד 15% עמלה מנופחת. כשאתם פונים אלינו לוואצאפ ישירות, אתם מקבלים את תמחור הנופש האמיתי והשקוף ביותר של הדירה ללא שום הפתעות.
            </p>
          </motion.div>

          {/* Card 3: Nespresso Coffee Machine & Amenities */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`border p-6 rounded-3xl relative overflow-hidden transition-all duration-300 group hover:-translate-y-2 glow-card hover:glow-gold ${
              isDarkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white border-slate-200"
            }`}
          >
            {/* Elegant Background Serif Number */}
            <span className="absolute -bottom-8 -left-8 font-luxury text-9xl font-black text-slate-100/60 dark:text-slate-800/30 select-none group-hover:translate-x-3 transition-transform">03</span>

            <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center text-2xl mb-6 border border-[#d4af37]/20">
              ☕
            </div>
            <h3 className="text-lg font-display font-semibold mb-2 text-slate-950 dark:text-white">פינוקי פרימיום מלאים</h3>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 relative z-10">
              מכונת נספרסו מעולה עם שפע של קפסולות, מסכי ענק חכמים מחוברים לנטפליקס, מזרני איכות אורטופדיים לשנת לילה מלכותית ומטבח מאובזר ברמת כלי השף הגבוהה ביותר.
            </p>
          </motion.div>

          {/* Card 4: Quick friendly WhatsApp Support */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={`border p-6 rounded-3xl relative overflow-hidden transition-all duration-300 group hover:-translate-y-2 glow-card hover:glow-gold ${
              isDarkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white border-slate-200"
            }`}
          >
            {/* Elegant Background Serif Number */}
            <span className="absolute -bottom-8 -left-8 font-luxury text-9xl font-black text-slate-100/60 dark:text-slate-800/30 select-none group-hover:translate-x-3 transition-transform">04</span>

            <div className="w-12 h-12 bg-[#d4af37]/10 rounded-xl flex items-center justify-center text-2xl mb-6 border border-[#d4af37]/20">
              🚀
            </div>
            <h3 className="text-lg font-display font-semibold mb-2 text-slate-950 dark:text-white">שירות אישי וחברי</h3>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 relative z-10">
              שכחו ממערכות צ'אט מסובכות ואיטיות. אנחנו זמינים עבורכם בוואצאפ למענה תוך דקות בודדות – עם טיפים שווים למקומות הבילוי הסודיים והמסעדות הכי טובות בשכונה.
            </p>
          </motion.div>

        </div>
      </section>

      {/* 3.5. Brand New Interactive Vacation Mood Matcher Section */}
      <section id="vibe-curator" className={`py-16 border-t transition-colors ${
        isDarkMode ? "bg-slate-950/40 border-slate-850" : "bg-[#f5f4ef] border-slate-200"
      }`}>
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center space-y-8">
          <div className="space-y-2">
            <span className="text-[10px] font-black uppercase text-[#d4af37] tracking-widest bg-[#d4af37]/10 px-3 py-1 rounded-full border border-[#d4af37]/25 inline-block">
              ✦ CHOOSE YOUR VIBE
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-medium text-slate-950 dark:text-white">
              איזה סוג של חופשה מתאים לכם היום? 🔮
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              לחצו על הוייב שלכם וקבלו התאמה אישית של סוויטת האימהות המושלמת במיוחד בשבילכם.
            </p>
          </div>

          {/* Vibe Grid tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { id: "art", label: "🎨 פופ-ארט נועז", desc: "חובבי אומנות וצבע" },
              { id: "quiet", label: "🌿 רוגע ושלווה", desc: "שקט פנימי וסבבה" },
              { id: "urban", label: "🏙️ קצב אורבני", desc: "סמוך לבתי קפה ושוק" },
              { id: "romantic", label: "💑 יוקרה רומנטית", desc: "פרטיות ופינוקי זוגות" }
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVibe(v.id)}
                className={`p-4 rounded-2xl border text-center cursor-pointer transition-all duration-300 flex flex-col justify-center items-center gap-1 ${
                  selectedVibe === v.id
                    ? "bg-slate-950 text-white border-[#d4af37] dark:bg-slate-900 scale-102 shadow-lg ring-1 ring-[#d4af37]"
                    : `bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-[#d4af37]/50`
                }`}
              >
                <span className="font-bold text-xs sm:text-sm">{v.label}</span>
                <span className={`text-[9px] ${selectedVibe === v.id ? "text-[#d4af37]" : "text-slate-400"}`}>{v.desc}</span>
              </button>
            ))}
          </div>

          {/* Dynamic recommended card result with framer-motion stagger */}
          <AnimatePresence mode="wait">
            {selectedVibe !== "all" && (() => {
              // Dynamic algorithm scanning the loaded apartments or fallback
              const recommendedApt = (() => {
                if (apartments.length === 0) return null;
                if (selectedVibe === "art") {
                  return apartments.find(a => a.nameHe.includes("ארט") || a.descriptionHe.includes("ארט")) || apartments[0];
                } else if (selectedVibe === "quiet") {
                  return apartments.find(a => a.descriptionHe.includes("שקט") || a.descriptionHe.includes("רגוע") || a.nameHe.includes("קראפט")) || apartments[Math.min(1, apartments.length - 1)];
                } else if (selectedVibe === "urban") {
                  return apartments.find(a => a.descriptionHe.includes("אורבני") || a.descriptionHe.includes("מרפסת") || a.nameHe.includes("אורבן")) || apartments[Math.min(2, apartments.length - 1)];
                } else if (selectedVibe === "romantic") {
                  return apartments.find(a => a.descriptionHe.includes("זוג") || a.descriptionHe.includes("רומנטי") || a.nameHe.includes("פינק")) || apartments[Math.min(3, apartments.length - 1)];
                }
                return apartments[0];
              })();

              if (!recommendedApt) return null;

              return (
                <motion.div
                  key={selectedVibe}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className={`p-6 border rounded-3xl max-w-2xl mx-auto flex flex-col md:flex-row gap-6 text-right items-center shadow-lg ${
                    isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  {recommendedApt.images?.[0] && (
                    <div className="w-full md:w-44 h-32 md:h-44 rounded-2xl overflow-hidden shrink-0 border border-[#d4af37]/40 shadow-inner">
                      <img
                        src={recommendedApt.images[0]}
                        alt={recommendedApt.nameHe}
                        className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <div className="flex-1 space-y-3 w-full">
                    <span className="text-[9px] font-black uppercase text-[#d4af37] tracking-widest bg-[#d4af37]/5 px-2 py-0.5 rounded border border-[#d4af37]/20 inline-block">
                      ★ התאמה קוסמית מומלצת במיוחד
                    </span>
                    <h3 className="text-xl font-display font-medium text-slate-950 dark:text-white">
                      {recommendedApt.nameHe}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed font-normal">
                      {recommendedApt.sloganHe} המאמץ השקע בעיצוב ייחודי עם פינת קפה מורחבת , חבילת נטפליקס חינם ללא עמלות תיווך.
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="text-right">
                        <span className="block text-[8px] text-slate-400">מחיר אירוח מיוחד:</span>
                        <span className="font-luxury text-lg font-black text-[#d4af37]">₪{recommendedApt.pricePerNight} <span className="text-[10px] font-normal text-slate-400">/ לילה</span></span>
                      </div>
                      
                      <button
                        onClick={() => handleOpenBookingForApt(recommendedApt)}
                        className="px-5 py-2.5 bg-slate-950 text-white dark:bg-slate-800 dark:text-white hover:bg-[#d4af37] dark:hover:bg-[#d4af37] hover:text-slate-950 font-black text-[11px] font-control tracking-wider uppercase rounded-xl transition-colors duration-300 cursor-pointer text-center"
                      >
                        שריינו בוואצאפ מיד ✦
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. The Apartments Listing Grid */}
      <section id="apartments-section" className={`py-24 border-y px-4 md:px-8 transition-colors ${
        isDarkMode ? "bg-[#0b1021] border-slate-800 text-white" : "bg-white border-slate-200 text-slate-900"
      }`}>
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
            <div className="space-y-2">
              <span className={`text-xs font-black uppercase tracking-widest ${isDarkMode ? "text-[#d4af37]" : "text-amber-600"}`}>Breathtaking Concept Suites</span>
              <h2 className={`text-3xl md:text-5xl font-display font-medium mt-1 ${isDarkMode ? "text-white" : "text-slate-950"}`}>
                אוסף סוויטות קונספט יוצאות דופן ✨
              </h2>
              <p className={`text-xs sm:text-sm mt-1 max-w-xl leading-relaxed ${isDarkMode ? "text-slate-350" : "text-slate-500"}`}>
                כל סוויטה מעוצבת סביב קונספט צבעים ודמיון פנטסטי, עם שירות פרימיום מלא וחניה אישית צמודה.
              </p>
            </div>
            
            {/* Quick stats tag */}
            <div className={`mt-4 md:mt-0 text-xs py-2 px-4 border rounded-full transition-colors font-semibold ${
              isDarkMode 
                ? "bg-slate-950 text-[#d4af37] border-slate-800" 
                : "bg-[#f5f4ef] text-slate-800 border-slate-200"
            }`}>
              🔑 סך הכל: <span className="font-luxury font-black text-sm">{apartments.length} סוויטות</span> פעילות כעת
            </div>
          </div>

          {apartments.length === 0 ? (
            <div className={`p-16 text-center border rounded-3xl transition-colors ${
              isDarkMode ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"
            }`}>
              <Compass size={40} className="mx-auto text-slate-400 mb-3 animate-spin" />
              <p className="text-xs font-bold text-slate-400">מחפש סוויטות אירוח זמינות... לחצו על כפתור גלגל השיניים כדי לעדכן במרכז הניהול!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {apartments.map((apt) => (
                <ApartmentCard
                  key={apt.id}
                  apartment={apt}
                  onBook={handleOpenBookingForApt}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 5. Design Element Showers - Interactive Pop-Art banner */}
      <section className="py-24 bg-slate-950 text-white relative overflow-hidden px-4 md:px-8">
        
        {/* Glowing Gold ambient lighting sphere */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[#d4af37]/10 blur-[140px]" />

        {/* Abstract grids representing popart */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="grid grid-cols-12 h-full gap-2">
            {Array.from({ length: 48 }).map((_, idx) => (
              <div key={idx} className="border border-white/5 h-24" />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl mx-auto text-center space-y-7 relative z-10"
        >
          <div className="inline-flex w-14 h-14 rounded-full bg-[#d4af37]/10 items-center justify-center text-2xl text-[#d4af37] mb-2 border border-[#d4af37]/25">
            🛋️
          </div>
          <h3 className="text-3xl md:text-5xl font-display font-medium tracking-tight leading-snug">
            מרגישים שהגעתם למקום הנכון? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f3e5ab]">החופשה הבלתי נשכחת שלכם מתחילה כאן.</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            הסוויטות שלנו מאוכלסות בקביעות על ידי מטיילים בעלי זיקה לעיצוב, אומנים ונופשים המעריכים השקעה אסתטית, פרטיות ואיכות בלתי מתפשרת. שריינו סוויטה ישירות בוואצאפ.
          </p>

          <div className="pt-4">
            <a
              href="#apartments-section"
              className="px-7 py-4 bg-[#d4af37] hover:bg-[#b5922e] text-slate-950 font-black rounded-2xl transition-all inline-flex items-center gap-2 text-xs uppercase tracking-wider font-control shadow-lg shadow-[#d4af37]/10 active:scale-[0.98] cursor-pointer"
            >
              <Heart size={14} className="fill-current animate-pulse text-slate-950" />
              <span>מצאו את הדירה שתתאהבו בה ✦</span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* 6. Guest Testimonials Carousel Slider */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-black uppercase tracking-widest text-[#d4af37]">GUEST REVIEWS ✦</span>
          <h2 className={`text-2xl sm:text-4xl font-display font-medium mt-2 leading-tight ${isDarkMode ? "text-white" : "text-slate-900"}`}>מה האורחים שלנו מספרים? ⭐</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl glow-card overflow-hidden relative transition-colors"
        >
          
          {/* Top colored gold gradient strip */}
          <div className="h-1.5 bg-gradient-to-r from-[#d4af37] to-[#f3e5ab] w-full" />

          <div className="p-8 sm:p-12 text-right space-y-6">
            
            {/* Rating Stars - Gold Accent */}
            <div className="flex gap-1 justify-start">
              {Array.from({ length: testimonials[activeTestimonialIdx].rating }).map((_, i) => (
                <Star key={i} size={15} className="fill-[#d4af37] text-[#d4af37]" />
              ))}
            </div>

            {/* Testimonial Quote */}
            <blockquote className={`text-sm sm:text-base italic leading-relaxed font-medium ${isDarkMode ? "text-slate-200" : "text-slate-700"}`}>
              "{testimonials[activeTestimonialIdx].text}"
            </blockquote>

            {/* Guest info card */}
            <div className={`flex justify-between items-center pt-4 border-t ${isDarkMode ? "border-slate-800" : "border-slate-100"}`}>
              <div>
                <span className={`block font-bold text-sm ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                  {testimonials[activeTestimonialIdx].guestName}
                </span>
                <span className={`block text-[10px] ${isDarkMode ? "text-slate-400" : "text-slate-400"}`}>
                  התארח/ה ב-{testimonials[activeTestimonialIdx].apartmentName} • {testimonials[activeTestimonialIdx].date}
                </span>
              </div>

              {/* Slider switch buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setActiveTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                  }
                  className={`p-2 rounded-full border border-slate-200 dark:border-slate-700 cursor-pointer transition-all ${
                    isDarkMode 
                      ? "bg-slate-800 hover:bg-slate-700 text-white" 
                      : "bg-white hover:bg-slate-50 text-slate-900"
                  }`}
                  aria-label="הקודם"
                >
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={() =>
                    setActiveTestimonialIdx((prev) => (prev + 1) % testimonials.length)
                  }
                  className={`p-2 rounded-full border border-slate-200 dark:border-slate-700 cursor-pointer transition-all ${
                    isDarkMode 
                      ? "bg-slate-800 hover:bg-slate-700 text-white" 
                      : "bg-white hover:bg-slate-50 text-slate-900"
                  }`}
                  aria-label="הבא"
                >
                  <ArrowLeft size={16} />
                </button>
              </div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* 7. Accordion FAQs Section */}
      <section id="faq-section" className={`py-16 border-t px-4 md:px-8 transition-colors ${
        isDarkMode ? "bg-slate-950 border-slate-900 text-white" : "bg-slate-50 border-slate-200 text-slate-900"
      }`}>
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? "text-amber-400" : "text-amber-600"}`}>עושים סדר בפרטים</span>
            <h2 className={`text-2xl sm:text-3xl font-extrabold mt-1 ${isDarkMode ? "text-white" : "text-slate-950"}`}>יש לכם שאלות? יש לנו תשובות! 💡</h2>
            <p className={`text-xs mt-1 ${isDarkMode ? "text-slate-350" : "text-slate-500"}`}>הנה כל מה שחשוב לדעת על תהליך ההזמנה, השהות וההגעה לדירה.</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`border rounded-xl overflow-hidden transition-colors ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/85 shadow-sm"
                }`}
              >
                <button
                  onClick={() => setActiveFaqIndex(activeFaqIndex === index ? null : index)}
                  className={`w-full p-4 text-right font-bold border-none flex justify-between items-center transition-colors cursor-pointer ${
                    isDarkMode ? "bg-slate-900 text-white hover:bg-slate-800" : "bg-white text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`text-slate-500 transition-transform duration-300 ${
                      activeFaqIndex === index ? "transform rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {activeFaqIndex === index && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className={`p-4 border-t text-xs sm:text-sm leading-relaxed font-normal ${
                        isDarkMode ? "border-slate-800 bg-slate-950/60 text-slate-300" : "border-slate-100 bg-slate-50 text-slate-600"
                      }`}>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* 8. Map Location Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto text-center space-y-6">
        <div className="max-w-xl mx-auto">
          <span className={`text-xs font-bold uppercase tracking-wider ${isDarkMode ? "text-amber-400" : "text-amber-600"}`}>הסביבה והמיקום שלנו</span>
          <h2 className={`text-3xl font-extrabold mt-1 ${isDarkMode ? "text-white" : "text-slate-900"}`}>בלב הפועם של השכונה 📍</h2>
          <p className={`text-xs mt-2 ${isDarkMode ? "text-slate-350" : "text-slate-500"}`}>
            הדירות שלנו ממוקמות ברחוב הרמב"ם השקט אך המרכזי ביותר, דקות הליכה ספורות מבתי הקפה האהובים ביותר, השוק התוסס, מסעדות שף ומרכזי אומנות.
          </p>
        </div>

        {/* Beautiful Map mock with interactive details */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className={`max-w-4xl mx-auto h-72 rounded-2xl border overflow-hidden relative shadow-md transition-colors ${
            isDarkMode ? "border-slate-800" : "border-slate-200"
          }`}
        >
          {/* Subtle grid styling with overlay marker */}
          <div className={`absolute inset-x-0 inset-y-0 flex flex-col items-center justify-center pointer-events-none transition-colors ${
            isDarkMode ? "bg-slate-900" : "bg-sky-100/50"
          }`}>
            {/* Artistic stylized elements mimicking map lines */}
            <div className={`absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#475569_1px,transparent_1px)] [background-size:16px_16px] opacity-80`} />
            
            {/* Draw abstract crossroad strokes */}
            <div className={`absolute w-full h-8 top-1/3 left-0 transform -rotate-1 ${isDarkMode ? "bg-slate-800" : "bg-white"}`} />
            <div className={`absolute w-8 h-full left-1/4 top-0 transform rotate-1 ${isDarkMode ? "bg-slate-800" : "bg-white"}`} />
            <div className={`absolute w-full h-12 bottom-1/4 left-0 transform rotate-3 ${isDarkMode ? "bg-slate-800" : "bg-white"}`} />

            {/* Marker Indicator */}
            <div className="relative flex flex-col items-center z-10">
              <span className={`absolute -top-12 px-3 py-1.5 border rounded-lg text-xs font-bold shadow-md flex items-center gap-1 transition-colors ${
                isDarkMode ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-white border-slate-200 text-slate-850"
               }`}>
                <MapPin size={12} className={isDarkMode ? "fill-white text-slate-400" : "fill-slate-950 text-slate-500"} />
                רחוב הרמב"ם 12, תל אביב
              </span>
              <div className={`w-8 h-8 rounded-full bg-red-500 border-2 shadow-md animate-bounce flex items-center justify-center border-white`}>
                🚪
              </div>
            </div>
          </div>
          
          {/* Bottom details card overlay */}
          <div className={`absolute bottom-4 right-4 border py-2 px-3 rounded-lg text-xs font-bold shadow-md z-10 transition-colors ${
            isDarkMode ? "bg-slate-950 border-slate-800 text-slate-200" : "bg-white border-slate-200 text-slate-800"
          }`}>
            🏙️ הכל במרחק הליכה קצרצר!
          </div>
        </motion.div>
      </section>

      {/* Footer Branding and simple human credits */}
      <footer className={`mt-16 border-t pt-10 pb-6 text-slate-400 rtl transition-colors ${
        isDarkMode ? "bg-slate-950 border-slate-900" : "bg-slate-950 border-slate-950"
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-amber-500 flex items-center justify-center font-bold text-xs text-white shadow-sm">
              2F
            </div>
            <div>
              <span className="block font-black text-sm text-white uppercase tracking-tight">
                {DEFAULT_BRAND_NAME} BOUTIQUE
              </span>
              <span className="block text-[8px] tracking-wider text-slate-500">
                © {new Date().getFullYear()} Second Floor - Design Cozy Apartments. All rights reserved.
              </span>
            </div>
          </div>

          <div className="flex gap-4 text-xs font-bold text-slate-400">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="hover:text-yellow-400 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Settings size={14} />
              מערכת ניהול דירות
            </button>
            <span className="text-slate-800">|</span>
            <a
              href={`https://wa.me/${whatsappNumber.replace(/[+\s-]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors"
            >
              שירות לקוחות
            </a>
          </div>

        </div>
      </footer>

      {/* 9. Interactive Modals Overlays */}
      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedApartment={selectedAptForBooking}
        apartments={apartments}
        whatsappNumber={whatsappNumber}
      />

      <AdminPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        apartments={apartments}
        onUpdateApartments={handleUpdateApartments}
        whatsappNumber={whatsappNumber}
        onUpdateWhatsappNumber={handleUpdateWhatsappNumber}
        isDarkMode={isDarkMode}
      />

    </div>
  );
}
