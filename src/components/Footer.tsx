import React from "react";
import { Coffee, ArrowUp, Instagram, Github, ArrowUpRight, Compass } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#111111] text-[#F4EDE4] border-t border-[#F4EDE4]/10 pt-16 pb-8 px-6 md:px-12 street-grid-dark film-grain text-left overflow-hidden">
      
      {/* Absolute floating technical glow sphere */}
      <div className="absolute bottom-[-150px] left-1/2 transform -translate-x-1/2 w-[400px] h-[300px] bg-[#B76E4A]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Upper footer split layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Main wordmark copy block */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-display font-black text-2xl tracking-normal text-[#F4EDE4] uppercase leading-none">
              BRWN TOWN <br />
              <span className="text-[#C9A46A] text-xl">STREETWEAR CO.</span>
            </h3>
            <p className="text-xs text-[#F4EDE4]/75 font-sans leading-relaxed max-w-sm">
              Rooted in Indian urban architecture, state confidence, and brown identity. We reject cheap disposable fashion trends in favor of ultraheavy GSM textiles and cultural self-expression.
            </p>
            <div className="flex gap-4 pt-1 text-[#C9A46A] text-xs font-mono items-center">
              <span className="flex items-center gap-1.5 bg-[#2C1810] px-2.5 py-1 rounded border border-[#B76E4A]/20">
                <Compass size={11} className="animate-spin" />
                <span>NATIVE CHAPTERS: IN-96</span>
              </span>
              <span className="opacity-40">●</span>
              <span>ESTD. 2026 // DELHI CO.</span>
            </div>
          </div>

          {/* Quick links list */}
          <div className="space-y-3">
            <h4 className="font-mono text-[10px] text-[#C9A46A] tracking-[0.22em] uppercase font-bold">
              WEBSITE SECTIONS
            </h4>
            <div className="flex flex-col gap-2.5 font-sans text-xs text-[#F4EDE4]/80">
              <a href="#new-drop" className="hover:text-[#C9A46A] transition-colors uppercase tracking-wider flex items-center gap-1">
                <span>NEW ARRIVAL DROPS</span> <ArrowUpRight size={10} className="text-[#B76E4A]" />
              </a>
              <a href="#categories" className="hover:text-[#C9A46A] transition-colors uppercase tracking-wider flex items-center gap-1">
                <span>HEAVYWEIGHT TILES</span> <ArrowUpRight size={10} className="text-[#B76E4A]" />
              </a>
              <a href="#stories" className="hover:text-[#C9A46A] transition-colors uppercase tracking-wider">
                STREET STORIES
              </a>
              <a href="#fits" className="hover:text-[#C9A46A] transition-colors uppercase tracking-wider">
                COMMUNITY REELS
              </a>
            </div>
          </div>

          {/* Core coordinate tokens & socials */}
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] text-[#C9A46A] tracking-[0.22em] uppercase font-bold">
              COORD DATA LOG
            </h4>
            <div className="space-y-2 font-mono text-[9px] text-[#F4EDE4]/50 leading-relaxed uppercase">
              <p>DELHI: 28.6139° N, 77.2090° E (CP Underpasses)</p>
              <p>MUMBAI: 19.0760° N, 72.8777° E (Rooftops)</p>
              <p>HYDERABAD: 17.3850° N, 78.4867° E (Old Stalls)</p>
              <p>BENGALURU: 12.9716° N, 77.5946° E (Metro Skate)</p>
            </div>
          </div>

        </div>

        {/* Heavy graphic logo watermark across footer */}
        <div className="font-display font-black text-[65px] sm:text-[110px] lg:text-[185px] leading-none text-[#F4EDE4]/5 select-none text-center tracking-[-0.07em] pointer-events-none uppercase border-t border-b border-[#F4EDE4]/5 py-4">
          BRWNTOWN
        </div>

        {/* Lower footer copyright line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F4EDE4]/10 pt-8 text-[11px] font-mono text-[#F4EDE4]/40">
          <div className="flex items-center gap-2">
            <span>© 2026 BRWN TOWN STREET CO. ALL RIGHTS RESERVED.</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1 text-[#C9A46A]">
              <span>CHAI POWERED</span>
              <Coffee size={10} />
            </span>
          </div>

          {/* Scroll to Top Trigger button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 bg-[#2C1810] hover:bg-[#B76E4A] hover:text-[#111111] px-3.5 py-1.5 rounded text-[10px] font-mono text-[#F4EDE4] border border-[#B76E4A]/25 transition-all uppercase"
          >
            <span>BACK TO OVERPASS</span>
            <ArrowUp size={10} className="text-[#C9A46A]" />
          </button>
        </div>

      </div>
    </footer>
  );
};
