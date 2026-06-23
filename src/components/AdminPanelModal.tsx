import React, { useState } from "react";
import { motion } from "motion/react";
import { X, Key, Plus, Trash2, Edit, Save, PlusCircle, CheckCircle, Smartphone, CalendarRange } from "lucide-react";
import { Apartment, DatePriceOverride } from "../types";

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  apartments: Apartment[];
  onUpdateApartments: (updated: Apartment[]) => void;
  whatsappNumber: string;
  onUpdateWhatsappNumber: (num: string) => void;
  isDarkMode?: boolean;
}

export default function AdminPanelModal({
  isOpen,
  onClose,
  apartments,
  onUpdateApartments,
  whatsappNumber,
  onUpdateWhatsappNumber,
  isDarkMode = false,
}: AdminPanelModalProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Managing selected apartment to edit, or "new" creator
  const [editingApartmentId, setEditingApartmentId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [slogan, setSlogan] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(500);
  const [priceMidweek, setPriceMidweek] = useState(500);
  const [priceWeekend, setPriceWeekend] = useState(650);
  const [priceOverrides, setPriceOverrides] = useState<DatePriceOverride[]>([]);
  const [imageUrl, setImageUrl] = useState("");
  const [maxGuests, setMaxGuests] = useState(4);
  const [maxChildren, setMaxChildren] = useState(2);
  const [address, setAddress] = useState("");
  const [parkingInfo, setParkingInfo] = useState("");
  const [phoneState, setPhoneState] = useState(whatsappNumber);

  // Overrides helper subform states
  const [newOverStart, setNewOverStart] = useState("");
  const [newOverEnd, setNewOverEnd] = useState("");
  const [newOverPrice, setNewOverPrice] = useState(700);
  const [newOverLabel, setNewOverLabel] = useState("");

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "1234") {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("סיסמה שגויה! (רמז: הסיסמה היא 1234)");
    }
  };

  const startEditing = (apt: Apartment) => {
    setEditingApartmentId(apt.id);
    setIsCreatingNew(false);
    setName(apt.nameHe);
    setSlogan(apt.sloganHe);
    setDescription(apt.descriptionHe);
    setPrice(apt.pricePerNight);
    setPriceMidweek(apt.priceMidweek || apt.pricePerNight);
    setPriceWeekend(apt.priceWeekend || apt.pricePerNight);
    setPriceOverrides(apt.priceOverrides || []);
    setImageUrl(apt.images[0] || "");
    setMaxGuests(apt.maxGuests);
    setMaxChildren(apt.maxChildren || 0);
    setAddress(apt.addressHe);
    setParkingInfo(apt.parkingInfoHe || "");
  };

  const startCreating = () => {
    setIsCreatingNew(true);
    setEditingApartmentId(null);
    setName("");
    setSlogan("");
    setDescription("");
    setPrice(500);
    setPriceMidweek(500);
    setPriceWeekend(650);
    setPriceOverrides([]);
    setImageUrl("https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1200");
    setMaxGuests(4);
    setMaxChildren(2);
    setAddress("הרמב\"ם 12, קומה 2");
    setParkingInfo("חניה פרטית צמודה מסומנת.");
  };

  const cancelEdit = () => {
    setEditingApartmentId(null);
    setIsCreatingNew(false);
  };

  const saveApartment = () => {
    if (!name || !description || !price) {
      alert("נא למלא את כל שדות החובה!");
      return;
    }

    if (isCreatingNew) {
      const newApt: Apartment = {
        id: `apt-${Date.now()}`,
        name: name,
        nameHe: name,
        sloganHe: slogan || "דירת סטודיו מרהיבה",
        descriptionHe: description,
        pricePerNight: Number(price),
        priceMidweek: Number(priceMidweek),
        priceWeekend: Number(priceWeekend),
        priceOverrides: priceOverrides,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        images: [imageUrl],
        amenities: [
          { id: "parking", labelHe: "חניה פרטית צמודה", icon: "Car" },
          { id: "wifi", labelHe: "WIFI מהיר במיוחד (300Mb)", icon: "Wifi" },
          { id: "coffee", labelHe: "מכונת אספרסו מפנקת", icon: "Coffee" },
          { id: "tv", labelHe: "Smart TV (עם נטפליקס)", icon: "Tv" }
        ],
        maxGuests: Number(maxGuests),
        maxChildren: Number(maxChildren),
        cityHe: "תל אביב",
        addressHe: address,
        parkingInfoHe: parkingInfo
      };
      onUpdateApartments([...apartments, newApt]);
    } else if (editingApartmentId) {
      const updatedList = apartments.map((apt) => {
        if (apt.id === editingApartmentId) {
          return {
            ...apt,
            nameHe: name,
            sloganHe: slogan,
            descriptionHe: description,
            pricePerNight: Number(price),
            priceMidweek: Number(priceMidweek),
            priceWeekend: Number(priceWeekend),
            priceOverrides: priceOverrides,
            images: [imageUrl, ...(apt.images.slice(1))],
            maxGuests: Number(maxGuests),
            maxChildren: Number(maxChildren),
            addressHe: address,
            parkingInfoHe: parkingInfo
          };
        }
        return apt;
      });
      onUpdateApartments(updatedList);
    }

    setEditingApartmentId(null);
    setIsCreatingNew(false);
  };

  const deleteApartment = (id: string) => {
    if (confirm("האם אתה בטוח שברצונך למחוק את הדירה הזו מהרשימה?")) {
      const filtered = apartments.filter((apt) => apt.id !== id);
      onUpdateApartments(filtered);
    }
  };

  const handleSavePhone = () => {
    onUpdateWhatsappNumber(phoneState);
    alert("מספר הוואצאפ עודכן בהצלחה במערכת!");
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-1 sm:p-4 bg-slate-950/80 backdrop-blur-sm rtl ${isDarkMode ? "dark" : ""}`}>
      <motion.div
        id="admin-panel-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-3xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl text-slate-800 dark:text-slate-100 transition-colors duration-200"
      >
        {/* Top Banner Accent */}
        <div className="h-1.5 bg-gradient-to-r from-amber-500 to-amber-600 w-full sticky top-0 z-20" />

        {/* Header Section */}
        <div className="p-3.5 xs:p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center sticky top-[6px] bg-white/95 dark:bg-slate-900/95 backdrop-blur z-10">
          <div>
            <h3 className="text-base xs:text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              ⚙️ מרכז ניהול - Second Floor
            </h3>
            <p className="text-[9px] xs:text-[10px] sm:text-xs text-slate-400 dark:text-slate-400 mt-1">כל השינויים נשמרים מקומית במכשיר שלך בדפדפן (LocalStorage).</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 xs:p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Authentication Gate */}
        {!isAuthenticated ? (
          <div className="p-8 max-w-md mx-auto text-center space-y-6 my-10 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950 shadow-sm animate-fade-in">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400">
              <Key size={24} />
            </div>
            <div>
              <h4 className="text-lg font-black text-slate-900 dark:text-white">יש להזין סיסמת מתכנת</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">כדי למנוע מאורחים גישה למסכי הניהול של הדירות</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                placeholder="הקלד סיסמה פה..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full p-3 font-mono text-center border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:text-slate-900 dark:focus:text-white placeholder-slate-400"
                autoFocus
              />
              {authError && <p className="text-xs text-red-600 font-bold">{authError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-sm hover:shadow transition-all cursor-pointer"
              >
                התחבר למסך הניהול 🔓
              </button>
            </form>
          </div>
        ) : (
          <div className="p-3 xs:p-5 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
            {/* 1. Global Route Number Setting */}
            <div className="bg-emerald-50 dark:bg-emerald-950/20 border-2 sm:border-[3px] border-slate-900 dark:border-slate-700 rounded-xl p-3.5 xs:p-5 shadow-[3px_3px_0px_0px_#0f172a] dark:shadow-[3px_3px_0px_0px_#000]">
              <h4 className="font-extrabold text-slate-900 dark:text-emerald-350 text-xs sm:text-sm md:text-base mb-2 flex items-center gap-2">
                <Smartphone className="text-emerald-600 dark:text-emerald-450 shrink-0" size={18} />
                הגדרת מספר וואצאפ להזמנות
              </h4>
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                זהו המספר אליו ישלחו כל הודעות ההזמנה של האורחים מהטופס. הקלד מספר מלא עם קידומת בינלאומית ללא רווחים (לדוגמה: 972545551234).
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  placeholder="לדוגמה: 972545551234"
                  value={phoneState}
                  onChange={(e) => setPhoneState(e.target.value)}
                  className="w-full sm:flex-1 p-2.5 font-semibold text-xs sm:text-sm text-slate-800 dark:text-white border-2 border-slate-950 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none rounded-lg text-right"
                />
                <button
                  onClick={handleSavePhone}
                  className="w-full sm:w-auto px-4 py-2.5 bg-[#10b981] hover:bg-[#059669] text-white border-2 border-slate-950 dark:border-slate-700 font-extrabold text-xs sm:text-sm rounded-xl shadow-[1.5px_1.5px_0px_0px_#000] flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Save size={16} />
                  <span>שמור מספר</span>
                </button>
              </div>
            </div>

            {/* 2. Apartment List and Creator */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-lg font-black text-slate-900 dark:text-white">📋 מלאי דירות האירוח ({apartments.length})</h4>
                {!isCreatingNew && !editingApartmentId && (
                  <button
                    onClick={startCreating}
                    className="py-2 px-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Plus size={18} />
                    הוסף דירה חדשה
                  </button>
                )}
              </div>

              {/* Dynamic Editor form */}
              {(isCreatingNew || editingApartmentId) ? (
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 bg-slate-50/50 dark:bg-slate-950/40 space-y-4 shadow-sm">
                  <h5 className="font-extrabold text-slate-900 dark:text-white text-base">
                    {isCreatingNew ? "➕ הוספת דירה חדשה" : "📝 עריכת דירה קיימת"}
                  </h5>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">שם הדירה (באנגלית): *</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="לדוגמה: The Pop-Art Pad"
                        className="w-full p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">סלוגן קצר (בעברית):</label>
                      <input
                        type="text"
                        value={slogan}
                        onChange={(e) => setSlogan(e.target.value)}
                        placeholder="כיצד לתאר את הדירה בשורה אחת"
                        className="w-full p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                       <label className="text-xs font-bold text-slate-700 dark:text-slate-300">תיאור שיווקי מפתה (בעברית): *</label>
                      <textarea
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="רשום מלים שמדגישות את הסטייל והנוחות..."
                        className="w-full p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 text-sm focus:outline-none focus:border-amber-500"
                        required
                      />
                    </div>

                    {/* Basic rate / Weekday / Weekend rates */}
                    <div className="space-y-1.5 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">מחיר ברירת מחדל (ש"ח): *</label>
                        <input
                          type="number"
                          value={price}
                          onChange={(e) => setPrice(Number(e.target.value))}
                          className="w-full p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">מחיר אמצע שבוע (ש"ח): *</label>
                        <input
                          type="number"
                          value={priceMidweek}
                          onChange={(e) => setPriceMidweek(Number(e.target.value))}
                          className="w-full p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">מחיר סוף שבוע (ש"ח): *</label>
                        <input
                          type="number"
                          value={priceWeekend}
                          onChange={(e) => setPriceWeekend(Number(e.target.value))}
                          className="w-full p-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                          required
                        />
                      </div>
                    </div>

                    {/* Custom Special Dates Pricing Override Section */}
                    <div className="p-4 bg-purple-50 dark:bg-purple-950/20 border-2 border-purple-900 dark:border-purple-800 rounded-xl md:col-span-2 space-y-4 shadow-[3px_3px_0px_0px_#581c87] dark:shadow-[3px_3px_0px_0px_#000]">
                      <h4 className="font-extrabold text-sm text-purple-950 dark:text-purple-300 flex items-center gap-1.5">
                        <CalendarRange size={16} />
                        תעריפים מיוחדים לפי תאריכים מראש
                      </h4>
                      <p className="text-[11px] text-purple-700 dark:text-purple-400">
                        תוכלו לקבוע מחיר קבוע מראש לטווח תאריכים עתידי (למשל חגים, עונת שיא או חופשות מסוימות). מחיר זה יחול על כל לילה בטווח שנקבע.
                      </p>

                      {/* Overrides Table / List */}
                      {priceOverrides.length === 0 ? (
                        <p className="text-xs text-purple-500 dark:text-purple-400 italic bg-white/70 dark:bg-slate-900/40 p-3 rounded-lg text-center border-2 border-purple-100 dark:border-purple-900/30">
                          טרם נקבעו תעריפי תאריכים מיוחדים עבור דירה זו.
                        </p>
                      ) : (
                        <div className="space-y-1 max-h-40 overflow-y-auto">
                          {priceOverrides.map((over) => (
                            <div key={over.id} className="flex justify-between items-center bg-white dark:bg-slate-900 p-2.5 border-2 border-purple-300 dark:border-purple-800 rounded-lg text-xs">
                              <div>
                                <span className="font-black text-purple-950 dark:text-purple-300">{over.labelHe}</span>{" "}
                                <span className="text-slate-500 dark:text-slate-400">({over.startDate.split("-").reverse().slice(0,2).join("/")} עד {over.endDate.split("-").reverse().slice(0,2).join("/")})</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="font-black text-purple-900 dark:text-purple-400 text-sm">₪{over.price} ללילה</span>
                                <button
                                  type="button"
                                  onClick={() => setPriceOverrides(prev => prev.filter(p => p.id !== over.id))}
                                  className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/40 p-1 rounded-md transition-colors"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add New Override sub-component form */}
                      <div className="p-3 bg-white dark:bg-slate-900 border-2 border-purple-950 dark:border-purple-800 rounded-xl space-y-3">
                        <span className="block text-[11px] font-black text-purple-950 dark:text-purple-300">הוספת תעריף תאריך מיוחד:</span>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">שם האירוע / הסבר:</label>
                            <input
                              type="text"
                              value={newOverLabel}
                              onChange={(e) => setNewOverLabel(e.target.value)}
                              placeholder="לדוגמה: ראש השנה"
                              className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded text-xs bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">תאריך התחלה:</label>
                            <input
                              type="date"
                              value={newOverStart}
                              onChange={(e) => setNewOverStart(e.target.value)}
                              className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded text-xs text-right bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">תאריך סיום:</label>
                            <input
                              type="date"
                              value={newOverEnd}
                              onChange={(e) => setNewOverEnd(e.target.value)}
                              className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded text-xs text-right bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">מחיר מיוחד:</label>
                            <input
                              type="number"
                              value={newOverPrice}
                              onChange={(e) => setNewOverPrice(Number(e.target.value))}
                              className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded text-xs inline-block bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-purple-500"
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (!newOverStart || !newOverEnd || !newOverPrice) {
                              alert("נא למלא תאריכים ומחיר!");
                              return;
                            }
                            if (new Date(newOverStart) > new Date(newOverEnd)) {
                              alert("תאריך התחלה חייב להיות לפני תאריך סיום!");
                              return;
                            }
                            const newOverride: DatePriceOverride = {
                              id: `over-${Date.now()}`,
                              startDate: newOverStart,
                              endDate: newOverEnd,
                              price: Number(newOverPrice),
                              labelHe: newOverLabel || "תעריף מיוחד",
                            };
                            setPriceOverrides((prev) => [...prev, newOverride]);
                            setNewOverLabel("");
                            setNewOverStart("");
                            setNewOverEnd("");
                            setNewOverPrice(700);
                          }}
                          className="w-full py-2 bg-purple-600 hover:bg-purple-750 dark:bg-purple-700 dark:hover:bg-purple-600 text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <PlusCircle size={14} />
                          הוסף תעריף מיוחד לרשימה
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5 font-bold text-slate-800 dark:text-slate-300">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">קישור תמונה (Unsplash / Picsum):</label>
                      <input
                        type="text"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 dark:border-slate-755 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">מקסימום מבוגרים:</label>
                      <input
                        type="number"
                        value={maxGuests}
                        onChange={(e) => setMaxGuests(Number(e.target.value))}
                        className="w-full p-2.5 border border-slate-200 dark:border-slate-755 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">מקסימום ילדים:</label>
                      <input
                        type="number"
                        value={maxChildren}
                        onChange={(e) => setMaxChildren(Number(e.target.value))}
                        className="w-full p-2.5 border border-slate-200 dark:border-slate-755 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">כתובת הדירה:</label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 dark:border-slate-755 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300">הנחיות חניה:</label>
                      <input
                        type="text"
                        value={parkingInfo}
                        onChange={(e) => setParkingInfo(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 dark:border-slate-755 rounded-lg text-slate-800 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-3 border-t border-slate-200 dark:border-slate-800">
                    <button
                      onClick={cancelEdit}
                      className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-755 dark:text-slate-300 font-bold rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 bg-white dark:bg-slate-900 transition-all cursor-pointer"
                    >
                      ביטול
                    </button>
                    <button
                      onClick={saveApartment}
                      className="px-5 py-2 bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600 text-white font-bold rounded-lg shadow-sm transition-all cursor-pointer"
                    >
                      שמור שינויים 💾
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {apartments.map((apt) => (
                    <div
                      key={apt.id}
                      className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow transition-shadow"
                    >
                      <div className="h-32 bg-slate-100 dark:bg-slate-900 relative">
                        <img
                          src={apt.images[0]}
                          alt={apt.nameHe}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 px-2.5 py-1 bg-amber-500 text-white text-xs font-bold rounded-lg shadow-sm">
                          ₪{apt.pricePerNight} / לילה
                        </div>
                      </div>
                      <div className="p-4 bg-white dark:bg-slate-900">
                        <h5 className="font-extrabold text-slate-950 dark:text-white text-base">{apt.nameHe}</h5>
                        <p className="text-xs text-slate-400 dark:text-slate-400 mt-0.5">{apt.sloganHe}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-2 leading-relaxed">{apt.descriptionHe}</p>

                        <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                          <button
                            onClick={() => startEditing(apt)}
                            className="text-xs font-bold text-sky-700 hover:text-sky-900 dark:text-sky-400 dark:hover:text-sky-300 flex items-center gap-1"
                          >
                            <Edit size={14} />
                            עריכת דירה
                          </button>
                          <button
                            onClick={() => deleteApartment(apt.id)}
                            className="text-xs font-bold text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 flex items-center gap-1"
                          >
                            <Trash2 size={14} />
                            מחיקה
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
