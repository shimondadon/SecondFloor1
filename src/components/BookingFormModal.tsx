import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Users, MessageSquare, AlertCircle } from "lucide-react";
import { Apartment } from "../types";
import { calculateStayPrice } from "../utils/priceCalculator";

interface BookingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedApartment: Apartment | null;
  apartments: Apartment[];
  whatsappNumber: string;
}

export default function BookingFormModal({
  isOpen,
  onClose,
  selectedApartment,
  apartments,
  whatsappNumber,
}: BookingFormModalProps) {
  const [apartment, setApartment] = useState<Apartment | null>(selectedApartment);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  // Set default dates on load
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 2); // default 2 nights stay

    const formatDate = (date: Date) => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, "0");
      const dd = String(date.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    };

    setStartDate(formatDate(today));
    setEndDate(formatDate(tomorrow));
  }, []);

  // Update selected apartment if prop changes
  useEffect(() => {
    if (selectedApartment) {
      setApartment(selectedApartment);
    }
  }, [selectedApartment]);

  if (!isOpen || !apartment) return null;

  // Format dates for display
  const formatDateHe = (dateString: string) => {
    if (!dateString) return "";
    const parts = dateString.split("-");
    if (parts.length !== 3) return dateString;
    return `${parts[2]}/${parts[1]}`;
  };

  // Generate WhatsApp text
  const getWhatsAppMessage = () => {
    const startFormatted = formatDateHe(startDate);
    const endFormatted = formatDateHe(endDate);
    
    // Calculate nights
    let nightsText = "";
    let priceText = "";
    if (startDate && endDate) {
      const calcPrice = calculateStayPrice(apartment, startDate, endDate);
      if (calcPrice.numberOfNights > 0) {
        nightsText = ` ל-${calcPrice.numberOfNights} לילות`;
        priceText = `\n\n*סה"כ עלות משוערת:* ₪${calcPrice.totalPrice} (לפי ₪${calcPrice.averagePricePerNight} בממוצע ללילה)`;
      }
    }

    return `היי Second Floor!

ראיתי את דירת *${apartment.nameHe}* וממש עשיתם לי חשק להתארח אצלכם!

*פרטי השהות המבוקשים${nightsText}:*
מתאריך: *${startFormatted}* עד תאריך: *${endFormatted}*${priceText}

*הרכב האורחים:*
מבוגרים: *${adults}*
ילדים: *${children}*

אשמח מאוד שתחזרו אליי עם מידע על זמינות בתאריכים האלו ומחיר סופי. תודה רבה!`;
  };

  const getWhatsAppUrl = () => {
    const cleanNumber = whatsappNumber.replace(/[+\s-]/g, "");
    const message = getWhatsAppMessage();
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  const isDateRangeInvalid = () => {
    if (!startDate || !endDate) return true;
    return new Date(startDate) >= new Date(endDate);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 s:p-4 bg-slate-950/80 backdrop-blur-md rtl">
      <AnimatePresence>
        <motion.div
          id="booking-modal-card"
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-md max-h-[90vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl overflow-hidden"
        >
          {/* Top Gold Bar */}
          <div className="h-1.5 bg-gradient-to-r from-[#d4af37] to-[#f3e5ab] w-full shrink-0" />

          {/* Close Button Button */}
          <button
            id="close-booking-modal"
            onClick={onClose}
            className="absolute top-3 left-3 p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer z-15"
          >
            <X size={18} />
          </button>

          {/* Modal Content - Scrollable Form wrapper with tight spacing */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
            
            <div className="pr-4 space-y-1">
              <h3 id="booking-modal-title" className="text-xl font-display font-semibold text-slate-900 dark:text-white tracking-tight">
                בואו נשריין לכם חופשה 🌟
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                פרטי ההזמנה שלכם יועברו לוואצאפ ישירות עם תמחור שקוף ומלא, ללא שום עמלת תיווך.
              </p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              
              {/* Luxe Select Dropdown instead of bulky grid button list */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">בחירת סוויטה מועדפת:</label>
                <select
                  value={apartment.id}
                  onChange={(e) => {
                    const found = apartments.find(a => a.id === e.target.value);
                    if (found) setApartment(found);
                  }}
                  className="w-full p-2.5 text-xs font-bold text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-750 bg-white dark:bg-slate-950 text-right focus:outline-none focus:ring-1 focus:ring-[#d4af37] rounded-xl"
                >
                  {apartments.map((apt) => (
                    <option key={apt.id} value={apt.id} className="dark:bg-slate-900 dark:text-white">
                      {apt.nameHe} (₪{apt.pricePerNight} לורה)
                    </option>
                  ))}
                </select>
              </div>

              {/* Checkin / Checkout Dates */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 flex items-center gap-1">
                    <Calendar size={13} className="text-amber-500" />
                    תאריך כניסה
                  </label>
                  <input
                    type="date"
                    id="booking-start-date"
                    min={new Date().toISOString().split("T")[0]}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full p-2 text-xs font-bold text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-750 rounded-xl bg-slate-50 dark:bg-slate-950 text-right focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 flex items-center gap-1">
                    <Calendar size={13} className="text-[#d4af37]" />
                    תאריך יציאה
                  </label>
                  <input
                    type="date"
                    id="booking-end-date"
                    min={startDate || new Date().toISOString().split("T")[0]}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full p-2 text-xs font-bold text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-750 rounded-xl bg-slate-50 dark:bg-slate-950 text-right focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
                  />
                </div>
              </div>

              {isDateRangeInvalid() && startDate && endDate && (
                <div className="flex items-center gap-2 p-2 bg-red-50 dark:bg-red-950/20 text-red-750 dark:text-red-400 rounded-lg border border-red-200/50">
                  <AlertCircle size={14} className="shrink-0" />
                  <span className="text-[10px] font-bold">תאריך היציאה חייב להיות אחרי תאריך הכניסה!</span>
                </div>
              )}

              {/* Guest Count Layout */}
              <div className="p-3 border border-slate-200 dark:border-slate-800/80 rounded-xl bg-slate-50 dark:bg-slate-950/20 space-y-2.5">
                <span className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 flex items-center gap-1">
                  <Users size={12} />
                  מניין האורחים
                </span>

                {/* Adults Counter */}
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="block font-bold text-slate-800 dark:text-slate-200">מבוגרים (מעל 12)</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white dark:bg-slate-850 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      id="dec-adults"
                      disabled={adults <= 1}
                      onClick={() => setAdults(adults - 1)}
                      className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 hover:bg-[#d4af37] hover:text-slate-950 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-black">{adults}</span>
                    <button
                      type="button"
                      id="inc-adults"
                      disabled={adults >= apartment.maxGuests}
                      onClick={() => setAdults(adults + 1)}
                      className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 hover:bg-[#d4af37] hover:text-slate-950 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children Counter */}
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="block font-bold text-slate-800 dark:text-slate-200">ילדים (גיל 2-12)</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white dark:bg-slate-850 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      id="dec-children"
                      disabled={children <= 0}
                      onClick={() => setChildren(children - 1)}
                      className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 hover:bg-[#d4af37] hover:text-slate-950 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-black">{children}</span>
                    <button
                      type="button"
                      id="inc-children"
                      disabled={children >= apartment.maxChildren}
                      onClick={() => setChildren(children + 1)}
                      className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-800 dark:text-slate-200 hover:bg-[#d4af37] hover:text-slate-950 disabled:opacity-40 transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Price Calculation Bubble */}
              {(() => {
                const stayCalc = calculateStayPrice(apartment, startDate, endDate);
                const hasOverride = stayCalc.breakdown.some(b => b.type === "override");

                return (
                  <div className="space-y-1.5">
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100/55 dark:border-emerald-900/50 text-emerald-950 dark:text-emerald-200 rounded-xl flex items-center justify-between">
                      <div className="space-y-0.5 text-right">
                        <span className="block text-[10px] font-bold text-emerald-800 dark:text-emerald-400">
                          {stayCalc.numberOfNights > 0 
                            ? `מחושב עבור ${stayCalc.numberOfNights} לילות:` 
                            : "תמחור אומדן חופשה:"}
                        </span>
                        <div className="text-[10px] text-emerald-700 dark:text-emerald-300 font-normal leading-tight">
                          <span>אמצע שבוע: ₪{apartment.priceMidweek || apartment.pricePerNight}</span>
                          <span className="mx-1">•</span>
                          <span>סוף שבוע: ₪{apartment.priceWeekend || apartment.pricePerNight}</span>
                          {hasOverride && <p className="text-amber-600 dark:text-[#d4af37] font-black text-[9px] mt-0.5">★ תאריכים מבוקשים בעונה!</p>}
                        </div>
                      </div>
                      <div className="text-left shrink-0">
                        <span className="text-2xl font-luxury font-black text-emerald-800 dark:text-emerald-350">
                          ₪{stayCalc.totalPrice > 0 ? stayCalc.totalPrice : apartment.priceMidweek || apartment.pricePerNight}
                        </span>
                        <span className="text-[8px] block font-bold text-emerald-600 dark:text-emerald-400">
                          ללא עמלות תיווך נוספות
                        </span>
                      </div>
                    </div>

                    {/* Breakdown list if nights > 0 */}
                    {stayCalc.numberOfNights > 0 && (
                      <div className="p-2 bg-slate-50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800/80 rounded-xl max-h-20 overflow-y-auto space-y-0.5 text-[9px]">
                        {stayCalc.breakdown.map((n, i) => (
                          <div key={i} className="flex justify-between items-center text-slate-500 dark:text-slate-400">
                            <span>
                              יום {n.dayNameHe} ({n.date.split("-")[2]}/{n.date.split("-")[1]}) - 
                              <span className="mr-1 text-[8px] opacity-80">{n.labelHe || "רגיל"}</span>
                            </span>
                            <span className="font-bold text-slate-800 dark:text-white">₪{n.price}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Submit to WhatsApp Button */}
              <a
                href={isDateRangeInvalid() ? "#" : getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                id="submit-booking-to-whatsapp"
                onClick={(e) => {
                  if (isDateRangeInvalid()) {
                    e.preventDefault();
                  } else {
                    onClose();
                  }
                }}
                className={`w-full py-3 px-4 rounded-xl font-bold text-xs text-center flex items-center justify-center gap-2 transition-all ${
                  isDateRangeInvalid()
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-450 cursor-not-allowed"
                    : "bg-emerald-600 hover:bg-emerald-700 text-white active:scale-[0.98] shadow-md hover:shadow"
                }`}
              >
                <MessageSquare size={16} className="shrink-0" />
                <span>שילחו פנייה מידית לוואצאפ! 🚀</span>
              </a>
            </form>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
