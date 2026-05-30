import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Eye, Sliders, Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onToggleSpecs: () => void;
  showSpecs: boolean;
  cartCount: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSpecs,
  showSpecs,
  cartCount,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { name: "New Drop", href: "#new-drop" },
    { name: "Oversized", href: "#categories" },
    { name: "Bottoms", href: "#categories" },
    { name: "Accessories", href: "#categories" },
    { name: "Street Stories", href: "#stories" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#F4EDE4]/90 backdrop-blur-md border-b border-[#2C1810]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 md:px-12 flex items-center justify-between">
          
          {/* Brand Logo Wordmark */}
          <a href="#" className="flex items-center gap-2">
            <span className="font-display text-2xl tracking-normal text-[#111111] font-black md:text-3.5xl">
              BRWN TOWN
            </span>
            <span className="bg-[#B76E4A] text-[#F4EDE4] text-[8px] font-mono tracking-widest px-1.5 py-0.5 rounded uppercase font-bold">
              ORIGINALS
            </span>
          </a>

          {/* Nav Links - Center (Desktop) */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#2C1810]/70 hover:text-[#111111] tracking-[0.15em] uppercase text-xs font-semibold transition-colors duration-250"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Triggers - Right */}
          <div className="flex items-center gap-3">
            {/* Design Specs Engine Switcher */}
            <button
              onClick={onToggleSpecs}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                showSpecs
                  ? "bg-[#111111] text-[#F4EDE4] shadow-[0_4px_12px_rgba(17,17,17,0.15)]"
                  : "bg-transparent text-[#111111] border border-[#111111]/20 hover:border-[#111111]"
              }`}
              title="Inspect Design System Specs"
            >
              <Sliders size={14} className={showSpecs ? "animate-spin" : ""} />
              <span className="hidden sm:inline">
                {showSpecs ? "Hide Design Specs" : "Inspect Design System"}
              </span>
              <span className="inline sm:hidden">{showSpecs ? "SPECS" : "INSPECT"}</span>
            </button>

            {/* Shopping Bag Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full text-[#111111] hover:text-[#B76E4A] bg-transparent border border-[#111111]/15 hover:border-[#111111]/35 transition-all"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag size={18} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#B76E4A] text-[#F4EDE4] text-[10px] font-bold font-mono border border-[#F4EDE4]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 text-[#111111]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Scrolling Drop Bar Notification */}
        <div className="bg-[#111111] hover:bg-[#2C1810] text-[#F4EDE4] overflow-hidden py-1.5 border-t border-[#F4EDE4]/10 select-none cursor-pointer transition-colors">
          <div className="flex whitespace-nowrap text-[10px] font-mono uppercase tracking-[0.2em] animate-marquee">
            <span className="mx-4">🔥 MONSOON CAPITALS / DROP 2026 LIVE NOW</span>
            <span className="text-[#C9A46A] mx-4">✦</span>
            <span className="mx-4">HEAVYWEIGHT 400+ GSM CLASSICS IN STOCK</span>
            <span className="text-[#C9A46A] mx-4">✦</span>
            <span className="mx-4">DELHI CP • HYDERABAD OLD CITY • MUMBAI ROOFTOPS</span>
            <span className="text-[#C9A46A] mx-4">✦</span>
            <span className="mx-4">LIMITED EDITION PIECES — NEVER TO BE RESTOCKED</span>
            <span className="text-[#C9A46A] mx-4">✦</span>
            {/* Repeat for seamless effect */}
            <span className="mx-4">🔥 MONSOON CAPITALS / DROP 2026 LIVE NOW</span>
            <span className="text-[#C9A46A] mx-4">✦</span>
            <span className="mx-4">HEAVYWEIGHT 400+ GSM CLASSICS IN STOCK</span>
            <span className="text-[#C9A46A] mx-4">✦</span>
            <span className="mx-4">DELHI CP • HYDERABAD OLD CITY • MUMBAI ROOFTOPS</span>
            <span className="text-[#C9A46A] mx-4">✦</span>
          </div>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-28 z-40 bg-[#F4EDE4]/98 backdrop-blur-xl border-b border-[#2C1810]/15 px-6 py-8 flex flex-col md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bold font-display tracking-wider text-[#111111] flex items-center justify-between hover:text-[#B76E4A] py-1 border-b border-[#2C1810]/10"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight size={18} className="text-[#B76E4A]" />
                </a>
              ))}
              <button
                onClick={() => {
                  onToggleSpecs();
                  setMobileMenuOpen(false);
                }}
                className="w-full mt-6 flex items-center justify-center gap-3 bg-[#111111] text-[#F4EDE4] py-4 rounded font-display font-black tracking-widest text-sm uppercase shadow-xl transition-all"
              >
                <Sliders size={18} />
                <span>INSPECT DESIGN SYSTEM</span>
              </button>
            </div>

            <div className="mt-auto space-y-4 pt-12 border-t border-[#2C1810]/10">
              <p className="text-[10px] font-mono text-[#2C1810]/50 text-center tracking-widest">
                BRWN TOWN STREET CO. // INDIA © 2026
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
