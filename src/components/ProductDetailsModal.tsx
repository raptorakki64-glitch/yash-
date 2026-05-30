import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, MapPin, Truck, ShieldCheck, Ruler, Check } from "lucide-react";
import { Product, BRAND_COLORS } from "../data/streetwearData";
import { ApparelMockup } from "./ApparelMockup";

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedColor: string, selectedSize: string) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [activeTab, setActiveTab] = useState<"specs" | "origins" | "shipping">("specs");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState("L");
  const [added, setAdded] = useState(false);

  // Background style matches card styling
  const modalBg = "bg-[#F4EDE4] text-[#111111]";
  const textMuted = "text-[#111111]/60";

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose(); // Automatically close modal after adding for an intuitive flow!
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none">
      
      {/* Background closer click overlay */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      {/* Main modal container */}
      <motion.div
        layoutId={`modal-container-${product.id}`}
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] ${modalBg} p-5 sm:p-8 flex flex-col md:flex-row gap-8 z-10 border border-[#B76E4A]/20 film-grain`}
      >
        
        {/* Absolute Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/10 text-[#111111] transition-all z-20"
          aria-label="Close modal dialog"
        >
          <X size={20} />
        </button>

        {/* Column 1: Graphic Vector Presentation stage */}
        <div className="w-full md:w-1/2 flex flex-col justify-between bg-black/5 rounded-xl p-4 relative overflow-hidden min-h-[300px] sm:min-h-[380px]">
          <div className="absolute inset-0 street-grid opacity-35" />
          
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none">
            <span className="bg-[#2C1810] text-[#C9A46A] border border-[#B76E4A]/30 text-[8px] font-mono font-bold px-2.5 py-0.5 rounded uppercase">
              {product.gsm || "HEAVYWEIGHT"}
            </span>
            <span className="bg-[#111111] text-[#F4EDE4] text-[8px] font-mono font-bold px-2 py-0.5 rounded truncate uppercase">
              {product.fit}
            </span>
          </div>

          {/* Interactive front/back flip instruction label */}
          <span className="absolute bottom-3 left-4 text-[9px] font-mono text-[#111111]/45 tracking-widest uppercase">
            3D ARTWORK DESIGN: CH-0{product.id}
          </span>

          <div className="flex-grow flex items-center justify-center py-6">
            <div className="w-full h-full max-w-[260px] max-h-[290px] aspect-square">
              <ApparelMockup
                type={product.image}
                color={selectedColor}
                accentColor={BRAND_COLORS.copper}
                showBack={false}
              />
            </div>
          </div>
        </div>

        {/* Column 2: Spec Sheets, Description and Controls Area */}
        <div className="w-full md:w-1/2 flex flex-col justify-between text-left space-y-6">
          <div className="space-y-4">
            
            {/* Title & Badge header */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-mono text-[#B76E4A] text-xs font-bold uppercase tracking-widest">
                <MapPin size={12} />
                <span>{product.cityInspiration}</span>
              </div>
              <h3 className="font-display font-black text-2.5xl sm:text-3.5xl uppercase leading-none tracking-tight">
                {product.name}
              </h3>
              <p className="font-mono text-xs font-bold text-[#C9A46A] uppercase tracking-wide">
                RETAIL PRICING: <span className="text-[#B76E4A] text-sm">{product.priceFormatted}</span>
              </p>
            </div>

            {/* Core body description text */}
            <p className="text-xs sm:text-sm text-[#111111]/80 font-sans leading-relaxed">
              {product.description}
            </p>

            {/* Select color shade triggers */}
            <div className="space-y-1.5 border-t border-[#111111]/10 pt-3">
              <span className="text-[10px] font-mono text-[#111111]/60 tracking-widest uppercase block font-semibold">
                CHOOSE RAW SHADE:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {product.colors.map((colorHex) => (
                  <button
                    key={colorHex}
                    onClick={() => setSelectedColor(colorHex)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs border transition-all ${
                      selectedColor === colorHex
                        ? "bg-[#111111] text-[#F4EDE4] border-[#111111] shadow"
                        : "bg-transparent text-[#111111] border-[#111111]/20 hover:border-[#111111]/60"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/10 inline-block"
                      style={{ backgroundColor: colorHex }}
                    />
                    <span className="font-mono text-[9px] uppercase font-bold tracking-wider">
                      {colorHex}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Select sizing rules */}
            <div className="space-y-1.5 pb-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#111111]/60 tracking-widest uppercase block font-semibold">
                  SELECT STREET SIZE:
                </span>
                <span className="font-mono text-[9px] text-[#B76E4A] hover:underline cursor-pointer flex items-center gap-1">
                  <Ruler size={10} />
                  <span>STREET FIT GUIDE</span>
                </span>
              </div>
              <div className="flex gap-2">
                {["S", "M", "L", "XL", "XXL"].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`w-10 h-10 rounded text-xs font-mono font-bold border transition-all ${
                      selectedSize === sz
                        ? "bg-[#111111] text-[#F4EDE4] border-[#111111] shadow"
                        : "bg-transparent text-[#111111] border-[#111111]/25 hover:border-[#111111]/60"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Technical Subtabs details */}
            <div className="border-t border-[#111111]/10 pt-3">
              <div className="flex border-b border-[#111111]/10 gap-4">
                {[
                  { id: "specs", label: "01 DESIGN DETAILS" },
                  { id: "origins", label: "02 STREET ORIGINS" },
                  { id: "shipping", label: "03 ECO SHIPMENT" },
                ].map((tb) => (
                  <button
                    key={tb.id}
                    onClick={() => setActiveTab(tb.id as any)}
                    className={`pb-1 text-[9px] font-mono tracking-widest uppercase font-bold border-b-2 transition-all ${
                      activeTab === tb.id
                        ? "border-[#B76E4A] text-[#B76E4A]"
                        : "border-transparent text-[#111111]/40 hover:text-[#111111]"
                    }`}
                  >
                    {tb.label}
                  </button>
                ))}
              </div>

              <div className="py-2.5 min-h-[70px] text-[11px] text-[#111111]/75 leading-relaxed font-sans">
                {activeTab === "specs" && (
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Features double-combed heavy jersey knit structure that retains shape perfectly.</li>
                    <li>Silicone raised texture graphics, resistant to high-temperature iron heat.</li>
                    <li>Designed fully boxy and oversized. Fits true-to-street size.</li>
                  </ul>
                )}
                {activeTab === "origins" && (
                  <div className="space-y-1">
                    <p>Designed on-grid in Delhi CP, inspired by rough asphalt walls, cement underpasses, and late-night highway tea stalls across Hyderabad old lanes.</p>
                    <p className="font-mono text-[9px] text-[#B76E4A]">REP THE TRUE TOWN. OWN YOUR CODES SPECIAL.</p>
                  </div>
                )}
                {activeTab === "shipping" && (
                  <p className="flex items-start gap-1.5 pt-0.5">
                    <Truck size={14} className="text-[#B76E4A] flex-shrink-0 mt-0.5" />
                    <span>Complimentary shipment across India. Shipped in premium, reusable heavy brown ziplock canvas bags to preserve premium streetwear fibers. Delivered in 3-5 days.</span>
                  </p>
                )}
              </div>
            </div>

          </div>

          {/* Checkout/Add Trigger Actions Bar */}
          <div className="flex gap-2 border-t border-[#111111]/15 pt-4">
            <button
              onClick={handleAdd}
              disabled={added}
              className={`flex-grow h-13 rounded font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors ${
                added
                  ? "bg-[#C9A46A] text-[#111111]"
                  : "bg-[#111111] text-[#F4EDE4] hover:bg-[#B76E4A] hover:text-[#111111]"
              }`}
            >
              {added ? (
                <>
                  <Check size={14} />
                  <span>SUCCESSFULLY BOOKED</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={14} />
                  <span>ADD TO BAG • {product.priceFormatted}</span>
                </>
              )}
            </button>
          </div>

        </div>

      </motion.div>
    </div>
  );
};
