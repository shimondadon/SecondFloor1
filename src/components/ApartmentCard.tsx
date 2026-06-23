import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Icons from "lucide-react";
import { Apartment } from "../types";

interface ApartmentCardProps {
  key?: string | number;
  apartment: Apartment;
  onBook: (apartment: Apartment) => void;
}

// Dynamic icon resolver
function AmenityIcon({ name, className = "" }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name] || Icons.Sparkles;
  return <IconComponent className={className} size={15} />;
}

export default function ApartmentCard({ apartment, onBook }: ApartmentCardProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % apartment.images.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + apartment.images.length) % apartment.images.length);
  };

  return (
    <motion.div
      id={`apartment-card-${apartment.id}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      whileHover={{ y: -10 }}
      transition={{ 
        type: "spring", 
        stiffness: 80, 
        damping: 15,
        opacity: { duration: 0.5 }
      }}
      className="apartment-card-container group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl overflow-hidden glow-card hover:border-[#d4af37]/55 dark:hover:border-[#d4af37]/50 hover:shadow-xl hover:glow-gold flex flex-col h-full rtl transition-all duration-500"
    >
      {/* 1. Cinematic Carousel Header with Zoom */}
      <div className="relative h-72 sm:h-80 md:h-96 w-full overflow-hidden bg-slate-950 group">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImageIndex}
            src={apartment.images[activeImageIndex]}
            alt={`${apartment.nameHe} View`}
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            referrerPolicy="no-referrer"
            className="card-hover-image w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Thick elegant dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

        {/* Carousel controls - Premium Gold Hover */}
        {apartment.images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute top-1/2 -translate-y-1/2 right-4 p-2 rounded-full glass-panel border border-white/20 hover:border-[#d4af37] text-white hover:text-[#d4af37] hover:scale-110 active:scale-95 transition-all shadow-md z-10 cursor-pointer"
              aria-label="התמונה הקודמת"
            >
              <Icons.ChevronRight size={18} />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute top-1/2 -translate-y-1/2 left-4 p-2 rounded-full glass-panel border border-white/20 hover:border-[#d4af37] text-white hover:text-[#d4af37] hover:scale-110 active:scale-95 transition-all shadow-md z-10 cursor-pointer"
              aria-label="התמונה הבאה"
            >
              <Icons.ChevronLeft size={18} />
            </button>
          </>
        )}

        {/* Bullet indicators - Gold accented */}
        <div className="absolute bottom-4 right-1/2 translate-x-1/2 flex gap-2 z-10">
          {apartment.images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setActiveImageIndex(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeImageIndex === idx ? "w-6 bg-[#d4af37]" : "w-1.5 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>

        {/* Top-Right Premium Offer ribbon */}
        <div className="absolute top-4 right-4 px-3.5 py-1.5 bg-gradient-to-r from-[#d4af37] to-[#f3e5ab] text-slate-950 text-[10px] font-black uppercase rounded-full shadow-lg z-10 tracking-widest border border-yellow-250">
          ✦ הזמנה ישירה ללא עמלות
        </div>

        {/* Price Tag badge (Highly Stylized Serif) */}
        <div className="absolute bottom-4 left-4 px-4 py-2 bg-slate-950/80 backdrop-blur-md text-white rounded-2xl shadow-xl z-10 border border-white/10 flex items-baseline gap-1">
          <span className="font-luxury text-xl font-bold text-[#d4af37]">₪{apartment.pricePerNight}</span>
          <span className="text-[10px] font-normal opacity-70 tracking-wider">/ לילה</span>
        </div>
      </div>

      {/* 2. Content Info section */}
      <div className="p-6 flex-1 flex flex-col justify-between bg-white dark:bg-slate-900">
        <div>
          {/* Title and Slogan */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-[#d4af37] bg-amber-500/5 dark:bg-[#d4af37]/5 px-3 py-1 rounded-full border border-[#d4af37]/20 mb-2">
              <Icons.Sparkles size={10} className="fill-[#d4af37]" />
              סוויטת בוטיק • {apartment.cityHe}
            </span>
            <h4 className="text-2xl font-display font-medium text-slate-950 dark:text-white tracking-tight leading-snug mb-1">
              {apartment.nameHe}
            </h4>
            <p className="text-xs font-bold text-slate-400 dark:text-slate-450 leading-snug">
              {apartment.sloganHe}
            </p>
          </div>

          {/* Description */}
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-5 line-clamp-3">
            {apartment.descriptionHe}
          </p>

          <div className="relative mb-5">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-100 dark:border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-slate-900 px-3 text-slate-400 font-luxury text-[10px] tracking-widest">AMENITIES ✦</span>
            </div>
          </div>

          {/* Core specs: Guests & Parking */}
          <div className="grid grid-cols-2 gap-3 mb-5 text-[11px] font-bold text-slate-800 dark:text-slate-200 bg-slate-50/50 dark:bg-slate-950/45 p-3 border border-slate-100 dark:border-slate-800/60 rounded-2xl">
            <div className="flex items-center gap-2">
              <Icons.Users size={14} className="text-[#d4af37] shrink-0" />
              <span>עד {apartment.maxGuests} סה"כ אורחים</span>
            </div>
            <div className="flex items-center gap-2">
              <Icons.ShieldCheck size={14} className="text-emerald-500 shrink-0" />
              <span>חניה צמודה חינם 🅿️</span>
            </div>
          </div>

          {/* Amenities checklist */}
          <div className="space-y-2 mb-6">
            <div className="grid grid-cols-2 gap-2">
              {apartment.amenities.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50/20 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850 hover:border-[#d4af37]/35 dark:hover:border-[#d4af37]/35 transition-all duration-300"
                >
                  <span className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-750 text-slate-800 dark:text-slate-200 shrink-0">
                    <AmenityIcon name={item.icon} className="w-3.5 h-3.5 text-[#d4af37]" />
                  </span>
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 leading-tight truncate">
                    {item.labelHe}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Button Call to Action */}
        <button
          onClick={() => onBook(apartment)}
          id={`book-now-button-${apartment.id}`}
          className="w-full py-3.5 bg-slate-950 hover:bg-[#d4af37] dark:bg-slate-800 dark:hover:bg-[#d4af37] text-white hover:text-slate-950 font-black text-center rounded-2xl shadow-lg hover:shadow-[#d4af37]/25 transition-all duration-300 transform active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 border border-white/5"
        >
          <Icons.Zap size={16} className="animate-pulse" />
          <span className="font-control text-xs tracking-wider uppercase">בדיקת זמינות והזמנה בוואצאפ</span>
        </button>
      </div>
    </motion.div>
  );
}

