import React, { useState } from "react";
import { motion } from "motion/react";
import { Plus, Check, Eye, MapPin, Tag } from "lucide-react";
import { Product, BRAND_COLORS } from "../data/streetwearData";
import { ApparelMockup } from "./ApparelMockup";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, selectedColor: string, selectedSize: string) => void;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onViewDetails,
}) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState("L"); // Stand Out streetwear L is standard
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);

  // Match the visual backdrop to represent street concrete or premium beige boards
  const bgCard = product.category === "oversized" || product.category === "accessories" 
    ? "bg-[#F4EDE4] text-[#111111]" 
    : "bg-[#2C1810] text-[#F4EDE4]";

  const textMuted = product.category === "oversized" || product.category === "accessories"
    ? "text-[#111111]/60"
    : "text-[#F4EDE4]/65";

  const borderColor = product.category === "oversized" || product.category === "accessories"
    ? "border-[#111111]/10"
    : "border-[#F4EDE4]/10";

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedColor, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      layoutId={`card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative rounded-xl overflow-hidden border ${borderColor} ${bgCard} flex flex-col justify-between h-[510px] shadow-[0_4px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(20,10,5,0.22)] transition-all duration-300 transform hover:-translate-y-2`}
    >
      {/* City Inspiration Banner / Badge */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-1 pointer-events-none">
        {product.isNewArrival && (
          <span className="w-max bg-[#B76E4A] text-[#F4EDE4] text-[8px] font-mono tracking-widest font-bold px-2 py-0.5 rounded uppercase mb-1">
            NEW ARRIVAL
          </span>
        )}
        <div className="flex items-center gap-1 bg-[#111111]/75 backdrop-blur shadow text-[#F4EDE4] text-[8.5px] font-mono px-2 py-0.5 rounded">
          <MapPin size={9} className="text-[#C9A46A]" />
          <span className="uppercase tracking-wider">{product.cityInspiration?.split(",")[0]}</span>
        </div>
      </div>

      {/* GSM and Fit metadata side stamp */}
      {product.gsm && (
        <div className="absolute top-4 right-4 z-20 pointer-events-none text-right">
          <div className="bg-[#111111] text-[#C9A46A] border border-[#C9A46A]/20 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full shadow">
            {product.gsm}
          </div>
        </div>
      )}

      {/* Product Image Stage (Featuring vector ApparelMockup) */}
      <div
        onClick={() => onViewDetails(product)}
        className="relative h-[290px] w-full bg-[#111111]/5 flex items-center justify-center cursor-pointer overflow-hidden p-4 group-hover:bg-[#111111]/10 transition-colors duration-300"
      >
        {/* Street culture grid lines inside stage */}
        <div className="absolute inset-0 street-grid pointer-events-none opacity-30" />
        <div className="absolute bottom-3 left-4 text-[9px] font-mono opacity-30 select-none">
          MOC-ST: {product.id}
        </div>

        {/* Dynamic Vector Artwork Representation that responds to color swap */}
        <motion.div
          animate={{
            scale: isHovered ? 1.06 : 1,
            rotate: isHovered ? 1.5 : 0,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full max-w-[230px]"
        >
          <ApparelMockup
            type={product.image}
            color={selectedColor}
            accentColor={BRAND_COLORS.copper}
            showBack={isHovered && product.category === "oversized" || isHovered && product.category === "tops" || isHovered && product.category === "outerwear"}
          />
        </motion.div>

        {/* Quick specs pill overlay */}
        <div className="absolute bottom-3 right-4 bg-[#111111]/85 backdrop-blur text-[#F4EDE4] text-[8.5px] font-mono px-2 py-0.5 rounded uppercase tracking-wider font-semibold pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {product.fit}
        </div>
      </div>

      {/* Info & controls Area */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        
        <div className="space-y-1.5" onClick={() => onViewDetails(product)}>
          {/* Category word */}
          <div className="flex items-center justify-between cursor-pointer">
            <span className={`text-[10px] font-mono tracking-[0.2em] uppercase ${textMuted}`}>
              {product.subCategory}
            </span>
            <span className="text-[10px] font-mono text-[#B76E4A] font-bold">
              {product.fit?.split(",")[0]}
            </span>
          </div>

          {/* Title - Bold Uppercase Street style */}
          <h4 className="font-display font-black text-lg md:text-xl leading-none uppercase tracking-tight line-clamp-2 cursor-pointer group-hover:text-[#B76E4A] transition-colors">
            {product.name}
          </h4>

          {/* Description Snippet */}
          <p className={`text-xs ml-0.5 line-clamp-2 ${textMuted} font-sans leading-relaxed`}>
            {product.description}
          </p>
        </div>

        {/* Color variants and Size selection triggers */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-dashed border-[#111111]/10 pt-3 opacity-90">
          {/* Color circular pills */}
          <div className="space-y-1">
            <span className={`text-[8px] font-mono tracking-widest uppercase block ${textMuted}`}>
              SHADE:
            </span>
            <div className="flex items-center gap-1.5">
              {product.colors.map((colorHex) => (
                <button
                  key={colorHex}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(colorHex);
                  }}
                  className={`w-4 h-4 rounded-full border transition-transform ${
                    selectedColor === colorHex 
                    ? "scale-125 border-[#B76E4A] ring-1 ring-[#B76E4A]/30" 
                    : "border-black/15"
                  }`}
                  style={{ backgroundColor: colorHex }}
                  title={`Select shade ${colorHex}`}
                />
              ))}
            </div>
          </div>

          {/* Street Sizes selection buttons */}
          <div className="space-y-1">
            <span className={`text-[8px] font-mono tracking-widest uppercase block ${textMuted}`}>
              FIT SIZE:
            </span>
            <div className="flex items-center gap-1 h-6">
              {["M", "L", "XL"].map((sz) => (
                <button
                  key={sz}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(sz);
                  }}
                  className={`px-1.5 py-0.5 text-[9px] font-mono rounded font-bold border transition-colors ${
                    selectedSize === sz
                      ? "bg-[#111111] text-[#F4EDE4] border-[#111111]"
                      : "bg-transparent text-current border-current/20 hover:border-current/60"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price & Quick Add Button */}
        <div className="mt-4 flex items-center justify-between border-t border-[#111111]/10 uppercase pt-3.5">
          <div className="space-y-0.5 text-left">
            <span className={`text-[8px] font-mono tracking-widest ${textMuted}`}>RETAIL SPEC</span>
            <p className="font-mono text-lg font-extrabold text-[#B76E4A]">
              {product.priceFormatted}
            </p>
          </div>

          <div className="flex gap-1.5">
            <button
              onClick={() => onViewDetails(product)}
              className="p-2 bg-transparent hover:bg-black/5 text-current rounded border border-current/25 hover:border-current transition-all"
              title="Inspect Piece Details"
            >
              <Eye size={14} />
            </button>
            <button
              onClick={handleQuickAdd}
              disabled={added}
              className={`px-3.5 py-2 rounded font-sans font-bold text-[10px] tracking-widest flex items-center gap-1.5 transition-all ${
                added
                  ? "bg-[#C9A46A] text-[#111111]"
                  : "bg-[#111111] text-[#F4EDE4] hover:bg-[#B76E4A] active:scale-95 text-white"
              }`}
            >
              {added ? (
                <>
                  <Check size={12} />
                  <span>ADDED</span>
                </>
              ) : (
                <>
                  <Plus size={12} />
                  <span>QUICK ADD</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </motion.div>
  );
};
