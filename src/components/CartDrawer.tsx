import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, Tag, ShoppingBag, ArrowRight, ShieldCheck, Ticket, Check } from "lucide-react";
import { Product } from "../data/streetwearData";

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  onRemoveItem: (productId: string, color: string, size: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoSuccess, setPromoSuccess] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [shippingDetails, setShippingDetails] = useState({
    name: "",
    address: "",
    phone: "",
    city: "New Delhi"
  });

  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  const getDiscountAmount = () => {
    return Math.floor((getSubtotal() * discountPercent) / 100);
  };

  const getGrandTotal = () => {
    return getSubtotal() - getDiscountAmount();
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.toUpperCase().trim();
    if (code === "BRWNTOWN96" || code === "OWNYOURSHADE" || code === "DELHI_CP") {
      setDiscountPercent(15); // 15% discount
      setPromoSuccess(true);
    } else {
      alert("PROMO INVALID. TRY CODES: BRWNTOWN96 OR OWNYOURSHADE");
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingDetails.name || !shippingDetails.address || !shippingDetails.phone) {
      alert("FILL ALL MANDATORY DATA FIRST!");
      return;
    }
    setCheckoutComplete(true);
  };

  const handleResetCheckout = () => {
    onClearCart();
    setCheckoutComplete(false);
    setShippingDetails({ name: "", address: "", phone: "", city: "New Delhi" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs select-none">
      
      {/* Background click cover */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      {/* Slide-out Drawer element */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.35 }}
        className="relative w-full max-w-md h-full bg-[#111111] text-[#F4EDE4] border-l border-[#B76E4A]/30 p-6 flex flex-col justify-between z-10 street-grid-dark film-grain shadow-[-20px_0_50px_rgba(0,0,0,0.6)]"
      >
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#F4EDE4]/10 pb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-[#C9A46A]" />
            <h3 className="font-display font-black text-xl uppercase tracking-tight">
              STREET BAG ({cartItems.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#F4EDE4]/70 hover:text-white"
            aria-label="Close Shopping bag"
          >
            <X size={18} />
          </button>
        </div>

        {/* Drawer Body Container */}
        <div className="flex-grow overflow-y-auto py-4 no-scrollbar space-y-5">
          {checkoutComplete ? (
            /* Checkout Success screen */
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center text-center py-10 space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-[#C9A46A] flex items-center justify-center border border-[#111111] shadow-xl text-[#111111] animate-bounce">
                <Check size={36} strokeWidth={3} />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-[#C9A46A] tracking-[0.22em] font-bold block uppercase">
                  ORDER BOOKED SECURELY
                </span>
                <h4 className="font-display font-black text-2xl uppercase tracking-tight">
                  TICKET DISPATCHED!
                </h4>
                <p className="text-xs text-[#F4EDE4]/70 leading-relaxed font-sans max-w-xs">
                  A verification ticket has been reserved under your credentials. We've dispatched a direct shipping tracker to <span className="font-mono text-[#C9A46A]">{shippingDetails.phone}</span>.
                </p>
              </div>

              {/* Order bill overview */}
              <div className="w-full bg-[#2C1810] p-4 rounded border border-[#B76E4A]/20 space-y-2 text-xs font-mono text-left">
                <p className="text-[#C9A46A] border-b border-[#F4EDE4]/10 pb-1 font-bold">SPEC SUMMARY:</p>
                <p>CUSTOMER: {shippingDetails.name.toUpperCase()}</p>
                <p>SHIPPED CITY: {shippingDetails.city.toUpperCase()}</p>
                <p className="border-t border-[#F4EDE4]/10 pt-1 text-[#C9A46A] font-bold">NET PRICE PAID: ₹{getGrandTotal()}</p>
                <p className="text-[9px] text-[#F4EDE4]/40 mt-1 uppercase">REUSABLE CORRUGATED ZIP BOX • INCLUDED</p>
              </div>

              <button
                onClick={handleResetCheckout}
                className="w-full bg-[#F4EDE4] text-[#111111] hover:bg-[#C9A46A] py-3.5 rounded font-sans font-bold text-xs uppercase tracking-widest transition-colors"
              >
                SECURE NEW DROPS
              </button>
            </motion.div>
          ) : cartItems.length === 0 ? (
            /* Empty Cart screen */
            <div className="flex flex-col items-center justify-center text-center py-20 space-y-3">
              <ShoppingBag size={48} className="text-[#F4EDE4]/10" strokeWidth={1} />
              <p className="font-mono text-xs uppercase tracking-widest text-[#F4EDE4]/40">
                BAG IS COMPLETELY EMPTY
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded bg-[#2C1810] text-[#C9A46A] border border-[#B76E4A]/20 text-xs font-mono tracking-widest uppercase hover:bg-transparent hover:text-[#F4EDE4] hover:border-[#F4EDE4] transition-all"
              >
                EXPLORE APPARELS
              </button>
            </div>
          ) : (
            /* Added Items list */
            <div className="space-y-4">
              {cartItems.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                  className="p-3 bg-[#2C1810]/40 rounded border border-[#B76E4A]/15 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-2.5 flex-grow min-w-0">
                    {/* Small preview color token */}
                    <div
                      className="w-8 h-8 rounded border border-[#F4EDE4]/15 flex-shrink-0 flex items-center justify-center relative overflow-hidden"
                      style={{ backgroundColor: item.selectedColor }}
                    >
                      <div className="absolute inset-0 street-grid opacity-10" />
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-display font-medium text-sm uppercase tracking-tight text-[#F4EDE4] truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] font-mono text-[#C9A46A] flex items-center gap-2">
                        <span>SIZE: {item.selectedSize}</span>
                        <span>•</span>
                        <span>SHADE: {item.selectedColor}</span>
                      </p>
                      <p className="font-mono text-[10px] text-[#F4EDE4]/55 pt-0.5 font-bold">
                        {item.quantity} x ₹{item.product.price}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Change quantity buttons */}
                    <div className="flex items-center border border-[#F4EDE4]/15 rounded bg-[#111111]">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs hover:text-[#C9A46A] font-mono font-bold"
                      >
                        -
                      </button>
                      <span className="px-1.5 text-xs font-mono font-bold">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs hover:text-[#C9A46A] font-mono font-bold"
                      >
                        +
                      </button>
                    </div>

                    {/* Delete item */}
                    <button
                      onClick={() => onRemoveItem(item.product.id, item.selectedColor, item.selectedSize)}
                      className="p-1 px-1.5 bg-[#111111] hover:bg-[#B76E4A]/15 text-[#F4EDE4]/40 hover:text-[#B76E4A] rounded border border-[#F4EDE4]/10"
                      title="Delete Piece"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
              
              {/* Promo code inputs */}
              <form onSubmit={handleApplyPromo} className="border-t border-[#F4EDE4]/10 pt-3 space-y-1.5 text-left">
                <label className="block text-[8px] font-mono text-[#F4EDE4]/40 uppercase tracking-widest">
                  APPLY DESIGNER PROMO LOG / GIFT TICKET:
                </label>
                <div className="flex gap-1.5 h-10">
                  <input
                    type="text"
                    placeholder="e.g. BRWNTOWN96"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-grow bg-[#111111] text-xs px-3 rounded border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-mono tracking-widest placeholder:text-zinc-600"
                  />
                  <button
                    type="submit"
                    className="px-3.5 bg-[#2C1810] hover:bg-[#B76E4A] hover:text-[#111111] text-[#C9A46A] border border-[#B76E4A]/20 font-mono text-[9px] uppercase tracking-wider font-bold rounded"
                  >
                    CO-SIGN
                  </button>
                </div>
                {promoSuccess && (
                  <p className="text-[10px] font-mono text-[#C9A46A] flex items-center gap-1.5">
                    <span>CO-SIGN SECURED: 15% DISCOUNT GRANTED!</span>
                  </p>
                )}
              </form>

              {/* Shipping credentials Form */}
              <form onSubmit={handleCheckoutSubmit} className="border-t border-[#F4EDE4]/10 pt-3 space-y-2 text-left">
                <span className="block text-[8px] font-mono text-[#F4EDE4]/40 uppercase tracking-widest">
                  SHIPPING CREDENTIALS (MANDATORY):
                </span>
                
                <div className="space-y-1">
                  <input
                    type="text"
                    required
                    placeholder="ENTER FULL NAME"
                    value={shippingDetails.name}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, name: e.target.value })}
                    className="w-full bg-[#111111] text-[9.5px] px-3 py-2 rounded.5 border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-mono uppercase tracking-widest placeholder:text-zinc-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="text"
                    required
                    placeholder="DELIVERY PHONE (10-DIGIT)"
                    value={shippingDetails.phone}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                    className="w-full bg-[#111111] text-[9.5px] px-3 py-2 rounded.5 border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-mono tracking-widest placeholder:text-zinc-600"
                  />
                  <select
                    value={shippingDetails.city}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                    className="w-full bg-[#111111] text-[9.5px] px-3 py-2 rounded.5 border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-mono"
                  >
                    <option value="New Delhi">DELHI</option>
                    <option value="Mumbai">MUMBAI</option>
                    <option value="Hyderabad">HYDERABAD</option>
                    <option value="Bengaluru">BENGALURU</option>
                    <option value="Kolkata">KOLKATA</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <textarea
                    required
                    rows={2}
                    placeholder="STREET ADDRESS, FLAT, APARTMENT DETAILS"
                    value={shippingDetails.address}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, address: e.target.value })}
                    className="w-full bg-[#111111] text-[9.5px] px-3 py-2 rounded.5 border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-mono uppercase tracking-widest placeholder:text-zinc-600 resize-none h-12"
                  />
                </div>

                {/* Submit button inside list */}
                <button
                  type="submit"
                  className="w-full bg-[#C9A46A] hover:bg-[#B76E4A] text-[#111111] hover:text-[#F4EDE4] py-4 rounded font-sans font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all mt-4"
                >
                  <span>SECURE WITH COD • FINAL CHECKOUT</span>
                  <ArrowRight size={14} />
                </button>
              </form>

            </div>
          )}
        </div>

        {/* Totalizing Footer Section */}
        {!checkoutComplete && cartItems.length > 0 && (
          <div className="border-t border-[#F4EDE4]/15 pt-4 space-y-4 bg-gradient-to-t from-[#111111] to-[#111111]/80">
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex items-center justify-between text-[#F4EDE4]/65">
                <span>RETAIL SUBTOTAL</span>
                <span>₹{getSubtotal()}</span>
              </div>
              <div className="flex items-center justify-between text-[#F4EDE4]/65">
                <span>CO-SIGN DISCOUNT</span>
                <span className="text-[#B76E4A]">-₹{getDiscountAmount()}</span>
              </div>
              <div className="flex items-center justify-between text-[#F4EDE4]/65">
                <span>SHIPPING CHARGE</span>
                <span className="text-[#C9A46A] font-bold">FREE DROP</span>
              </div>
              <div className="flex items-center justify-between text-base font-extrabold border-t border-dashed border-[#F4EDE4]/10 pt-2">
                <span className="text-[#F4EDE4] font-display">NET GRAND TOTAL</span>
                <span className="text-[#C9A46A]">₹{getGrandTotal()}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1 bg-[#2C1810] border border-[#B76E4A]/25 py-2 rounded text-[10px] font-mono text-[#C9A46A]">
              <ShieldCheck size={12} />
              <span>CO-SIGNED TRANSACTION &bull; 100% ORIGINAL STREETHAND</span>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
};
