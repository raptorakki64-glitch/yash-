import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  COLOR_DESCRIPTIONS, 
  RECOMMENDED_TAGLINES, 
  CATEGORIES, 
  BRAND_COLORS 
} from "../data/streetwearData";
import { 
  Palette, 
  Type, 
  Compass, 
  Quote, 
  Check, 
  Clipboard, 
  BookOpen, 
  Code,
  LayoutGrid
} from "lucide-react";

export const SpecsPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"colors" | "typography" | "topography" | "taglines" | "manifesto">("colors");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const cssColorsSnippet = `/* BRWN TOWN Visual System Variable Tokens */
:root {
  --espresso-brown: #2C1810; /* Heritage Clay */
  --mocha-brown: #5C4033;    /* Tea Stall Dust */
  --sand-beige: #F4EDE4;    /* Concrete Canvas */
  --burnt-copper: #B76E4A;  /* Golden Sunset */
  --street-black: #111111;  /* Asphalt Shadow */
  --gold-bronze: #C9A46A;   /* Limited Ticket Highlight */
}`;

  const cssBackgroundsSnippet = `/* Primary Sand Beige Canvas */
background: radial-gradient(circle at 20% 20%, rgba(183,110,74,0.12), transparent 30%),
            linear-gradient(180deg, #F4EDE4 0%, #E8D8C8 100%);

/* Dark Overlay Sections */
background: radial-gradient(circle at 80% 20%, rgba(201,164,106,0.12), transparent 28%),
            linear-gradient(135deg, #2C1810 0%, #111111 100%);`;

  return (
    <div className="relative rounded-xl overflow-hidden bg-[#111111] text-[#F4EDE4] border border-[#C9A46A]/30 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] street-grid-dark film-grain">
      
      {/* Decorative Technical Spec Borders */}
      <div className="absolute top-0 left-0 w-20 h-[1px] bg-[#C9A46A]" />
      <div className="absolute top-0 left-0 w-[1px] h-20 bg-[#C9A46A]" />
      <div className="absolute bottom-0 right-0 w-20 h-[1px] bg-[#C9A46A]" />
      <div className="absolute bottom-0 right-0 w-[1px] h-20 bg-[#C9A46A]" />

      <div className="space-y-6">
        {/* Header containing meta indicators */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F4EDE4]/10 pb-5">
          <div className="text-left space-y-1">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C9A46A] font-bold block">
              INTELLECTUAL SPECIFICATION FRAME
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-black uppercase text-[#F4EDE4] tracking-tight leading-none">
              BRWN TOWN BRAND ARCHITECTURE
            </h2>
            <p className="text-xs text-[#F4EDE4]/55 font-mono">
              CONFIDENTIAL INTEL • SERVYING SYSTEM DESIGN FOR HIGH-GSM INDIAN STREETWEAR
            </p>
          </div>
          
          {/* Tagline snippet */}
          <div className="text-right p-3 rounded bg-[#2C1810] border border-[#B76E4A]/25 md:block hidden">
            <p className="font-mono text-[9px] text-[#C9A46A] tracking-wider uppercase font-bold">CORE MANTRA</p>
            <p className="font-display font-black text-[#F4EDE4] tracking-tight">OWN YOUR SHADE. OWN THE STREET.</p>
          </div>
        </div>

        {/* Tab Navigation pills */}
        <div className="flex flex-wrap gap-2 border-b border-[#F4EDE4]/10 pb-4">
          {[
            { id: "colors", label: "01. Color Palette", icon: Palette },
            { id: "typography", label: "02. Typography", icon: Type },
            { id: "topography", label: "03. Topography & Photo", icon: Compass },
            { id: "taglines", label: "04. Taglines & Copy", icon: Quote },
            { id: "manifesto", label: "05. CSS & Presets", icon: Code },
          ].map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded font-mono text-xs tracking-wider uppercase transition-all ${
                  isActive
                    ? "bg-[#C9A46A] text-[#111111] font-bold shadow-md"
                    : "bg-[#2C1810] text-[#F4EDE4]/70 border border-[#B76E4A]/10 hover:border-[#F4EDE4]/20 hover:text-white"
                }`}
              >
                <IconComponent size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ACTIVE TAB SECTION DISPLAY */}
        <div className="min-h-[300px]">
          {activeTab === "colors" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Palette className="text-[#C9A46A]" size={18} />
                  <h3 className="font-display text-xl font-black uppercase tracking-tight">
                    Street Authentic Color Grading
                  </h3>
                </div>
                <p className="text-xs text-[#F4EDE4]/75 leading-relaxed font-sans">
                  The BRWN TOWN visual theme completely shuns the artificial pure-whites and vibrant neon slops of cheap mall retail. It is built strictly of heritage-clay earth tones, warm asphalt concrete, and copper sodium sunset glows. It is designed to look exceptionally flattering on Indian skin tones and mirror actual city lanes.
                </p>

                {/* BACKGROUND CSS GEMS */}
                <div className="space-y-2 bg-[#111111] p-4 rounded border border-[#F4EDE4]/10">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#C9A46A]">
                    <span>CSS RECIPE // BEIGE CANVAS background</span>
                    <button
                      onClick={() => handleCopy(cssBackgroundsSnippet)}
                      className="flex items-center gap-1 hover:text-[#F4EDE4]"
                    >
                      {copiedText === cssBackgroundsSnippet ? <Check size={10} /> : <Clipboard size={10} />}
                      <span>{copiedText === cssBackgroundsSnippet ? "COPIED" : "COPY CODE"}</span>
                    </button>
                  </div>
                  <pre className="text-[10px] font-mono leading-relaxed text-[#F4EDE4]/55 bg-black/40 p-2.5 rounded overflow-x-auto text-left whitespace-pre-wrap">
                    {cssBackgroundsSnippet}
                  </pre>
                </div>
              </div>

              {/* Color Visual Cards List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {Object.entries(COLOR_DESCRIPTIONS).map(([key, item]) => (
                  <div
                    key={key}
                    className="p-3.5 rounded bg-[#2C1810]/40 border border-[#B76E4A]/15 flex items-start gap-3.5"
                  >
                    <div
                      className="w-12 h-12 rounded border border-[#F4EDE4]/20 flex-shrink-0 shadow-lg relative overflow-hidden"
                      style={{ backgroundColor: item.hex }}
                    >
                      <div className="absolute inset-0 street-grid opacity-20" />
                    </div>
                    <div className="space-y-0.5 text-xs text-left">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-black text-sm uppercase tracking-tight text-[#F4EDE4]">
                          {item.name}
                        </span>
                        <button
                          onClick={() => handleCopy(item.hex)}
                          className="hover:text-[#C9A46A] p-0.5 text-[#F4EDE4]/40"
                          title="Copy Hex Code"
                        >
                          <Clipboard size={10} />
                        </button>
                      </div>
                      <span className="font-mono text-[10px] text-[#C9A46A] tracking-[0.08em] block">
                        {item.hex}
                      </span>
                      <p className="text-[10.5px] text-[#F4EDE4]/60 font-sans leading-tight pt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "typography" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Type className="text-[#C9A46A]" size={18} />
                  <h3 className="font-display text-xl font-black uppercase tracking-tight">
                    Structured Architecture Typography
                  </h3>
                </div>
                <p className="text-xs text-[#F4EDE4]/75 leading-relaxed font-sans">
                  Streetwear style thrives on strong vertical hierarchy, condensed kerning, and raw industrial labels. We utilize bold displays coupled with high computer letter-spaced label grids to give an authoritative tone.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <span className="bg-[#B76E4A] text-[#111111] text-[9px] font-mono tracking-widest font-bold px-2 py-0.5 rounded">
                      DISPLAY FONTS
                    </span>
                    <span className="text-xs font-mono text-[#F4EDE4]/65">Bebas Neue / Archivo Black</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-[#2C1810] text-[#C9A46A] text-[9px] font-mono tracking-widest font-bold px-2 py-0.5 rounded border border-[#B76E4A]/20">
                      BODY SAN-SERIF
                    </span>
                    <span className="text-xs font-mono text-[#F4EDE4]/65">Space Grotesk / Inter</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-[#111111] text-zinc-400 text-[9px] font-mono tracking-widest font-bold px-2 py-0.5 rounded border border-[#F4EDE4]/10">
                      DATA & LABELS
                    </span>
                    <span className="text-xs font-mono text-[#F4EDE4]/65">JetBrains Mono (High contrast technical)</span>
                  </div>
                </div>
              </div>

              {/* Real typography live samples */}
              <div className="space-y-5 bg-[#111111]/60 p-5 rounded border border-[#F4EDE4]/10 select-none">
                <div className="border-b border-dashed border-[#F4EDE4]/10 pb-4">
                  <span className="font-mono text-[9px] text-[#C9A46A] uppercase block mb-1">
                    H1 DISPLAY (clamp font-size: 56px to 140px, kerning: -0.06em)
                  </span>
                  <h1 className="font-display text-4xl sm:text-6xl font-black tracking-[-0.05em] uppercase text-[#F4EDE4] leading-none">
                    BUILT FOR STREETS.
                  </h1>
                </div>

                <div className="border-b border-dashed border-[#F4EDE4]/10 pb-4">
                  <span className="font-mono text-[9px] text-[#C9A46A] uppercase block mb-1">
                    H2 CARD HEADER (weight: 800, kerning: -0.04em)
                  </span>
                  <h2 className="font-sans font-extrabold text-2xl uppercase tracking-tight text-[#F4EDE4] leading-tight">
                    ACID WASH OVERSIZED
                  </h2>
                </div>

                <div>
                  <span className="font-mono text-[9px] text-[#C9A46A] uppercase block mb-1">
                    METADATA TECHNICAL LABEL (letter-spacing: 0.22em, uppercase mono)
                  </span>
                  <p className="font-mono text-xs text-[#F4EDE4] tracking-[0.22em] uppercase font-bold">
                    SERIES 01 // 420 GSM FLEECE
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "topography" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Compass className="text-[#C9A46A]" size={18} />
                  <h3 className="font-display text-xl font-black uppercase tracking-tight">
                    Urban Indian Terrain Photoshoot Directives
                  </h3>
                </div>
                <p className="text-xs text-[#F4EDE4]/85 leading-relaxed font-sans">
                  The brand topography represents authentic Indian neighborhoods. Visual stylists, photographers, and videographers should shoot fits in textured locations rather than sterile, overexposed studios.
                </p>

                <div className="p-4 rounded bg-[#2C1810]/40 border border-[#B76E4A]/15 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#C9A46A] font-bold block">
                    TOPOGRAPHY ENVIRONMENT checklist
                  </span>
                  <ul className="text-xs space-y-1.5 list-disc pl-4 text-[#F4EDE4]/75">
                    <li>Connaught Place metro stairgates underpasses (Raw painted yellow walls)</li>
                    <li>Hyderabad old city lanes after rain (Charminar stones reflections)</li>
                    <li>Mumbai rooftop terrace railings overlooking coastal horizons</li>
                    <li>Bengaluru under-construction metro pillar concrete skate parks</li>
                    <li>Urban Chai stalls, rust-locked steel shutter grids, local sodium streetlights</li>
                  </ul>
                </div>
              </div>

              {/* Photo styling requirements */}
              <div className="space-y-4 p-5 rounded bg-[#111111]/70 border border-[#F4EDE4]/10 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#C9A46A] tracking-wider uppercase font-bold">
                    MANDATORY AMBIENT LIGHT GRADES
                  </span>
                  <span className="text-[#B76E4A] font-semibold text-[9px] font-mono">18:00 GOLDEN HOUR</span>
                </div>
                
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 bg-zinc-900 rounded border border-[#F4EDE4]/5 space-y-1">
                    <p className="font-bold text-[#F4EDE4] uppercase tracking-wide text-[10px]">APPROVED STYLING</p>
                    <p className="text-[9.5px] text-[#F4EDE4]/55 leading-snug">Warm golden sunset hours, film noise, copper cast overlays, skin grain, concrete depth contrast.</p>
                  </div>
                  <div className="p-3 bg-zinc-900 rounded border border-[#B76E4A]/25 space-y-1">
                    <p className="font-bold text-[#C9A46A] uppercase tracking-wide text-[10px]">STRIDDEN FORBIDDEN</p>
                    <p className="text-[9.5px] text-[#F4EDE4]/40 leading-snug">Cheap neon graphics, blinding white flash studios, plastic luxury stock photos, cartoonish fake vectors.</p>
                  </div>
                </div>

                <div className="p-3 bg-[#2C1810] text-[#C9A46A] border border-[#B76E4A]/25 rounded text-[10px] font-mono">
                  “We capture the real grit of the city street. The streetlights after sunset are our highlight spotlights. Own the authentic shade.”
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "taglines" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5 text-left"
            >
              <div className="flex items-center gap-2">
                <Quote className="text-[#C9A46A]" size={18} />
                <h3 className="font-display text-xl font-black uppercase tracking-tight">
                  Recommended Campaign taglines & Tone-of-Voice
                </h3>
              </div>

              {/* Grid of copywriting components */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {RECOMMENDED_TAGLINES.map((tag, i) => (
                  <div
                    key={i}
                    onClick={() => handleCopy(tag.text)}
                    className="p-4 rounded bg-[#2C1810] border border-[#B76E4A]/20 hover:border-[#C9A46A] cursor-pointer transition-colors space-y-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-[#C9A46A] font-bold uppercase tracking-wider bg-[#111111] px-2 py-0.5 rounded">
                        {tag.type}
                      </span>
                      <Clipboard size={11} className="text-[#F4EDE4]/30 group-hover:text-[#F4EDE4] transition-colors" />
                    </div>
                    <p className="font-display font-black text-lg text-[#F4EDE4] leading-tight uppercase group-hover:text-[#C9A46A]">
                      &ldquo;{tag.text}&rdquo;
                    </p>
                    <p className="text-[10px] text-[#F4EDE4]/55 font-sans leading-snug pt-1">
                      {tag.context}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "manifesto" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Code className="text-[#C9A46A]" size={18} />
                  <h3 className="font-display text-xl font-black uppercase tracking-tight">
                    CSS Variables & Apparel Mockup Preset Engine
                  </h3>
                </div>
                <p className="text-xs text-[#F4EDE4]/75 leading-relaxed font-sans">
                  Developers can immediately deploy these exact design system tokens in Tailwind config or traditional CSS layers. Tap the clipboard triggers to download raw snippets cleanly.
                </p>

                {/* Categories specs summary info */}
                <div className="p-3.5 rounded bg-zinc-900 border border-[#F4EDE4]/10 space-y-2">
                  <span className="text-[10px] font-mono text-[#C9A46A] font-bold block uppercase">
                    ACTIVE COLLECTION CODE TILES
                  </span>
                  <div className="grid grid-cols-5 gap-1.5 font-mono text-[9px] text-center">
                    {CATEGORIES.map((c) => (
                      <div key={c.id} className="p-1 px-1.5 bg-[#111111] rounded border border-[#B76E4A]/15 uppercase">
                        <div>{c.id.slice(0, 3)}</div>
                        <div className="text-[7.5px] opacity-40">0{c.itemsCount}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Code Sandbox Panel */}
              <div className="space-y-3">
                <div className="bg-zinc-950 p-4 rounded border border-[#B76E4A]/20">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#C9A46A] mb-2">
                    <span>TAILWIND / TW-v4 @theme VARIABLES</span>
                    <button
                      onClick={() => handleCopy(cssColorsSnippet)}
                      className="flex items-center gap-1 hover:text-[#F4EDE4]"
                    >
                      {copiedText === cssColorsSnippet ? <Check size={10} /> : <Clipboard size={10} />}
                      <span>{copiedText === cssColorsSnippet ? "COPIED" : "COPY CODE"}</span>
                    </button>
                  </div>
                  <pre className="text-[9.5px] font-mono leading-relaxed text-[#F4EDE4]/60 bg-black/40 p-2.5 rounded overflow-x-auto text-left whitespace-pre">
                    {cssColorsSnippet}
                  </pre>
                </div>
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </div>
  );
};
