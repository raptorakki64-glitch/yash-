import React from "react";
import { motion } from "motion/react";
import { CATEGORIES, Category } from "../data/streetwearData";
import { Layers, ArrowRight } from "lucide-react";

interface CategoryGridProps {
  onSelectCategory: (categoryId: string | null) => void;
  activeCategory: string | null;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  onSelectCategory,
  activeCategory,
}) => {
  return (
    <div className="space-y-6">
      {/* Short Filter Toggle Headers */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Layers className="text-[#B76E4A]" size={16} />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F4EDE4]/60">
            STREET ARCHIVE SECTIONS
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onSelectCategory(null)}
            className={`px-4 py-1.5 rounded text-xs font-mono tracking-wider uppercase transition-all ${
              activeCategory === null
                ? "bg-[#C9A46A] text-[#111111] font-bold"
                : "bg-[#2C1810] text-[#F4EDE4]/70 border border-[#B76E4A]/20 hover:border-[#F4EDE4]/30"
            }`}
          >
            ALL CODES
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-1.5 rounded text-xs font-mono tracking-wider uppercase transition-all ${
                activeCategory === cat.id
                  ? "bg-[#C9A46A] text-[#111111] font-bold"
                  : "bg-[#2C1810] text-[#F4EDE4]/70 border border-[#B76E4A]/20 hover:border-[#F4EDE4]/30"
              }`}
            >
              {cat.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Editorial Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {CATEGORIES.map((cat, idx) => {
          const isActive = activeCategory === cat.id;

          return (
            <motion.div
              layoutId={`cat-tile-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              key={cat.id}
              whileHover={{ y: -6 }}
              className={`relative h-60 rounded-lg overflow-hidden border cursor-pointer flex flex-col justify-between p-5 transition-all duration-300 ${
                isActive
                  ? "bg-[#111111] text-[#F4EDE4] border-[#C9A46A] ring-1 ring-[#C9A46A]/30 shadow-[0_12px_24px_rgba(201,164,106,0.15)]"
                  : "bg-[#2C1810] text-[#F4EDE4]/90 border-[#B76E4A]/20"
              }`}
            >
              {/* Abstract streetwear back-lit glowing gradient panel */}
              <div
                className="absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity pointer-events-none"
                style={{ background: cat.imageAccent }}
              />

              {/* Concrete street grid accent inside */}
              <div className="absolute inset-0 street-grid-dark opacity-10 pointer-events-none" />

              {/* Number tag top */}
              <div className="flex items-center justify-between relative z-10">
                <span className="font-mono text-[9px] text-[#C9A46A] tracking-wider block font-bold">
                  SEC-0{idx + 1} // CODE
                </span>
                <span className="text-[9px] font-mono opacity-50 bg-[#111111]/40 px-1.5 py-0.5 rounded">
                  {cat.itemsCount} ITEMS
                </span>
              </div>

              {/* Central Abstract Apparel Mock Indicator */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-25 w-24 h-24 select-none filter blur-[1px]">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" stroke={cat.imageAccent.includes("#F4EDE4") ? "#111" : "#C9A46A"} strokeWidth="1.5">
                  <path d="M20,30 L40,15 L60,15 L80,30 L70,85 L30,85 Z" />
                  <line x1="50" y1="15" x2="50" y2="85" strokeDasharray="2,2" />
                </svg>
              </div>

              {/* Description & Branding */}
              <div className="space-y-1 text-left relative z-10 pt-10">
                <h4 className="text-lg font-display font-black tracking-tight uppercase leading-none">
                  {cat.name}
                </h4>
                <p className="text-[10px] text-[#F4EDE4]/65 font-sans leading-tight line-clamp-2">
                  {cat.tagline}
                </p>

                <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#C9A46A] font-bold pt-1 uppercase">
                  <span>EXPLORE RELEASE</span>
                  <ArrowRight size={10} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
