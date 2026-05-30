import React from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Sparkles, MapPin } from "lucide-react";

interface HeroProps {
  onShopClick: () => void;
  onNewDropClick: () => void;
  activeTagline: { text: string; type: string };
  onSelectTagline: (index: number) => void;
  taglines: Array<{ text: string; type: string; context: string }>;
}

export const Hero: React.FC<HeroProps> = ({
  onShopClick,
  onNewDropClick,
  activeTagline,
  onSelectTagline,
  taglines,
}) => {
  return (
    <section className="relative h-screen min-h-[650px] w-full overflow-hidden bg-[#111111] text-[#F4EDE4] film-grain street-grid-dark flex flex-col justify-between pt-24">
      {/* Dynamic Ambient Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Cinematic Golden Hour Gradients */}
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] rounded-full bg-[#B76E4A]/12 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] rounded-full bg-[#C9A46A]/8 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full bg-[#5C4033]/20 blur-[130px] pointer-events-none" />

        {/* Realistic Street atmosphere backdrop image */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-45 mix-blend-luminosity scale-105"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1920&q=80')",
          }}
          initial={{ scale: 1.15, filter: "brightness(0.3) contrast(1.15)" }}
          animate={{ scale: 1.05, filter: "brightness(0.35) contrast(1.2)" }}
          transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />

        {/* Indian Streetlight light beam effect */}
        <div className="absolute top-0 right-1/4 w-32 h-[80vh] bg-gradient-to-b from-[#C9A46A]/20 via-[#B76E4A]/5 to-transparent origin-top rotate-12 opacity-80 pointer-events-none mix-blend-color-dodge" />
        {/* Sodium Streetlight glow sphere at corner */}
        <div className="absolute top-12 right-1/4 w-4 h-4 bg-[#C9A46A] blur-sm rounded-full opacity-90" />
        
        {/* Layered Street textures & typography overlay */}
        <div className="absolute bottom-1/4 right-32 z-10 hidden lg:flex flex-col gap-1 border-l border-[#C9A46A]/30 pl-5 uppercase text-right pointer-events-none select-none">
          <p className="text-[10px] font-mono tracking-[0.3em] text-[#C9A46A]">COORDINATES ENGINE</p>
          <p className="text-xl font-bold font-display text-[#F4EDE4]/65">DEL • MUM • HYD • BLR</p>
          <p className="text-[9px] font-mono text-[#F4EDE4]/30 tracking-widest mt-1">SERIES 01 // OVERSIZED DROP</p>
        </div>
      </div>

      {/* Main Copy Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex-grow flex items-center">
        <div className="max-w-4xl text-left">
          {/* Micro tag labels */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="px-2.5 py-1 text-[10px] font-mono tracking-[0.25em] bg-[#2C1810] text-[#C9A46A] rounded border border-[#B76E4A]/25 uppercase font-bold"
            >
              CITY DROP SERIES / 2026
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="text-[#F4EDE4]/55 text-xs font-semibold tracking-widest uppercase flex items-center gap-1.5"
            >
              <MapPin size={12} className="text-[#B76E4A]" />
              STREET SOURCED • HYDERABAD OLD CITY OVERPASS
            </motion.span>
          </div>

          {/* Hero Big Heading */}
          <h1 className="text-[52px] sm:text-[76px] lg:text-[115px] font-display font-black leading-[0.88] tracking-[-0.04em] uppercase text-[#F4EDE4]">
            <motion.span
              className="block opacity-90 text-[#F4EDE4]"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              BUILT FOR
            </motion.span>
            <motion.span
              className="block text-[#C9A46A] stroke-black"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              THE STREETS.
            </motion.span>
          </h1>

          {/* Subheading text */}
          <motion.p
            className="mt-6 max-w-xl text-[#F4EDE4]/85 text-base md:text-lg lg:text-xl font-sans font-medium tracking-wide leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Premium Indian streetwear inspired by raw culture, confidence, and street self-expression. Not fast fashion. Engineered for the ones who move different.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-9 flex flex-wrap gap-4 items-center"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8 }}
          >
            <button
              onClick={onShopClick}
              className="px-7 py-4 rounded bg-[#F4EDE4] text-[#111111] font-sans font-bold uppercase text-xs tracking-widest hover:bg-[#C9A46A] hover:text-[#111111] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_8px_20px_rgba(244,237,228,0.15)] flex items-center gap-2"
            >
              <span>Shop Heavy Drops</span>
              <ArrowRight size={14} />
            </button>
            <button
              onClick={onNewDropClick}
              className="px-7 py-4 rounded bg-transparent text-[#F4EDE4] border border-[#F4EDE4]/35 hover:border-[#F4EDE4] hover:bg-[#F4EDE4]/5 font-sans font-bold uppercase text-xs tracking-widest transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
            >
              <span>New Drop Countdown</span>
              <Sparkles size={14} className="text-[#C9A46A]" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Interactive Tagline Selector Overlay (Bottom Left) */}
      <div className="relative z-10 w-full bg-gradient-to-t from-[#111111] to-transparent pt-8 pb-7">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Active Tagline showcase */}
          <div className="space-y-1 border-l-2 border-[#B76E4A] pl-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C9A46A]">
              RECOMMENDED MANTRA ({activeTagline.type}):
            </span>
            <p className="text-md sm:text-lg font-bold uppercase tracking-tight text-[#F4EDE4]">
              &ldquo;{activeTagline.text}&rdquo;
            </p>
          </div>

          {/* Selector pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4EDE4]/40 mr-1 hidden sm:inline">
              TAP SAMPLES:
            </span>
            {taglines.slice(0, 4).map((tag, idx) => (
              <button
                key={tag.type}
                onClick={() => onSelectTagline(idx)}
                className={`px-3 py-1.5 rounded text-[10px] font-mono tracking-wider uppercase border transition-all ${
                  activeTagline.type === tag.type
                    ? "bg-[#C9A46A] text-[#111111] border-[#C9A46A]"
                    : "bg-transparent text-[#F4EDE4]/60 border-[#F4EDE4]/10 hover:border-[#F4EDE4]/30"
                }`}
              >
                {tag.type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Page scroll indicator */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-60 text-xs text-[#F4EDE4]/60 pointer-events-none">
        <span className="font-mono text-[9px] tracking-widest uppercase">STREET CATALOGUE</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-[#C9A46A]" />
        </motion.div>
      </div>
    </section>
  );
};
