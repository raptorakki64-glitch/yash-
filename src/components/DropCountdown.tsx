import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Timer, Flame, CheckCircle, Smartphone } from "lucide-react";

export const DropCountdown: React.FC = () => {
  // Let's create a real ticking countdown timer that resets to 23h 59m 59s to keep it always active and ticking!
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 18,
    millis: 99
  });
  
  const [signedUp, setSignedUp] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [activeSize, setActiveSize] = useState("L");
  const [quantityReserved, setQuantityReserved] = useState(132);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let nMillis = prev.millis - 4;
        let nSeconds = prev.seconds;
        let nMinutes = prev.minutes;
        let nHours = prev.hours;

        if (nMillis < 0) {
          nMillis = 99;
          nSeconds -= 1;
        }
        if (nSeconds < 0) {
          nSeconds = 59;
          nMinutes -= 1;
        }
        if (nMinutes < 0) {
          nMinutes = 59;
          nHours -= 1;
        }
        if (nHours < 0) {
          // Reset to infinite ticking loop for the demo preview
          nHours = 23;
          nMinutes = 59;
          nSeconds = 59;
        }

        // Randomly increment reserved quantity to simulate live peer-activity
        if (Math.random() < 0.04) {
          setQuantityReserved((prevQ) => Math.min(prevQ + 1, 250));
        }

        return { hours: nHours, minutes: nMinutes, seconds: nSeconds, millis: nMillis };
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.trim().length >= 10) {
      setSignedUp(true);
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-[#2D1810] to-[#111111] p-6 sm:p-10 border border-[#B76E4A]/30 shadow-[0_20px_50px_rgba(20,10,5,0.4)] street-grid-dark film-grain">
      {/* Absolute high contrast badge */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-1.5 bg-[#B76E4A] text-[#F4EDE4] text-[9px] font-mono tracking-[0.2em] font-bold px-2 py-0.5 rounded">
        <Flame size={10} className="animate-bounce" />
        <span>LIMITED RUN</span>
      </div>

      <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left column: Campaign Details */}
        <div className="space-y-4 text-left w-full md:w-1/2">
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#C9A46A] uppercase font-bold block">
            NEXT DROP PROJECT // SERIES 02
          </span>
          <h3 className="text-3xl sm:text-4xl font-display font-black uppercase text-[#F4EDE4] tracking-tight leading-none">
            MUMBAI OVERPASS <br />
            <span className="text-[#B76E4A]">CARPENTER BLACKS</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#F4EDE4]/75 font-sans leading-relaxed">
            Engineered with 420 GSM rigid canvas duck, featuring tactical metal loop chains, offset utility carpenter pocket-grids, and direct laser-burnt distressing. Only 250 units globally.
          </p>

          {/* Size Selectors specs */}
          <div className="pt-2">
            <span className="text-[10px] font-mono text-[#F4EDE4]/40 tracking-wider block uppercase mb-1.5">
              CONFIRM SIZE TO SECURE EXCLUSIVE TICKET:
            </span>
            <div className="flex gap-2">
              {["S", "M", "L", "XL", "XXL"].map((sz) => (
                <button
                  key={sz}
                  onClick={() => setActiveSize(sz)}
                  className={`w-9 h-9 rounded text-xs font-mono font-bold border transition-all ${
                    activeSize === sz
                      ? "bg-[#C9A46A] text-[#111111] border-[#C9A46A]"
                      : "bg-[#111111]/60 text-[#F4EDE4]/65 border-[#F4EDE4]/10 hover:border-[#F4EDE4]/30"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Stock reservation indicator */}
          <div className="space-y-1 pt-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#F4EDE4]/55">
              <span>PRE-ALIGNED TICKETS</span>
              <span className="text-[#C9A46A] font-bold">{quantityReserved} / 250 TAKEN</span>
            </div>
            <div className="w-full h-1.5 bg-[#111111] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#B76E4A] to-[#C9A46A] rounded-full"
                initial={{ width: "30%" }}
                animate={{ width: `${(quantityReserved / 250) * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </div>

        {/* Right column: Ticking timer and Notification */}
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center bg-[#111111]/70 p-5 sm:p-7 rounded-lg border border-[#F4EDE4]/10">
          <div className="flex items-center gap-2 mb-3 text-[#F4EDE4]/65 font-mono text-xs uppercase tracking-widest">
            <Timer size={14} className="text-[#C9A46A]" />
            <span>DROP REVEAL LIFELINE</span>
          </div>

          {/* Heavy Ticking Count Panel */}
          <div className="flex items-center gap-1.5 font-mono select-none mb-6">
            <div className="text-center">
              <span className="block text-3xl sm:text-4xl font-extrabold text-[#F4EDE4] tracking-tight bg-[#2C1810] px-2.5 py-2 rounded border border-[#B76E4A]/25">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-[#F4EDE4]/40 uppercase tracking-widest mt-1 block">HRS</span>
            </div>
            <span className="text-2xl text-[#C9A46A] font-bold pb-4">:</span>
            
            <div className="text-center">
              <span className="block text-3xl sm:text-4xl font-extrabold text-[#F4EDE4] tracking-tight bg-[#2C1810] px-2.5 py-2 rounded border border-[#B76E4A]/25">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-[#F4EDE4]/40 uppercase tracking-widest mt-1 block">MIN</span>
            </div>
            <span className="text-2xl text-[#C9A46A] font-bold pb-4">:</span>

            <div className="text-center">
              <span className="block text-3xl sm:text-4xl font-extrabold text-[#F4EDE4] tracking-tight bg-[#2C1810] px-2.5 py-2 rounded border border-[#B76E4A]/25">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-[#F4EDE4]/40 uppercase tracking-widest mt-1 block">SEC</span>
            </div>
            <span className="text-xl text-[#B76E4A] font-light pb-4 opacity-70">.</span>

            <div className="text-center">
              <span className="block text-xl sm:text-2xl font-bold text-[#C9A46A] tracking-tight bg-[#111111] px-2 py-2 rounded border border-[#F4EDE4]/10 min-w-[42px]">
                {String(timeLeft.millis).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-[#F4EDE4]/40 uppercase tracking-widest mt-1 block">MS</span>
            </div>
          </div>

          {/* Notification form */}
          <div className="w-full">
            {!signedUp ? (
              <form onSubmit={handleNotifySubmit} className="space-y-2">
                <p className="text-[10px] font-mono text-center text-[#F4EDE4]/55 tracking-wider uppercase mb-2">
                  SECURE EARLY SPEC AND PRIVATE CART ACCESS:
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-grow">
                    <Smartphone size={14} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-[#F4EDE4]/40" />
                    <input
                      type="tel"
                      required
                      placeholder="Enter 10-digit Phone No."
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="w-full bg-[#111111] text-xs px-10 py-3.5 rounded border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-mono tracking-widest placeholder:text-[#F4EDE4]/25"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#C9A46A] hover:bg-[#B76E4A] text-[#111111] hover:text-[#F4EDE4] px-4 py-3.5 rounded font-sans font-bold text-xs uppercase tracking-widest transition-all shadow-md active:scale-95"
                  >
                    VIP TICKET
                  </button>
                </div>
                <p className="text-[9px] font-mono text-center text-[#F4EDE4]/30 tracking-widest">
                  NO ADVERTISING SLOP. SINGLE PRIVATE WHATSAPP RELEASE LINK ONLY.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-4 text-center space-y-1.5"
              >
                <CheckCircle size={28} className="text-[#C9A46A]" />
                <h4 className="text-sm font-bold uppercase text-[#F4EDE4] font-sans tracking-wide">
                  VIP REGISTRATION CONFIRMED
                </h4>
                <p className="text-[11px] font-mono text-[#C9A46A] tracking-wider">
                  LINE RESERVED ON SIZE: {activeSize}
                </p>
                <p className="text-[10px] text-[#F4EDE4]/50 leading-tight">
                  We've earmarked ticket #{Math.floor(Math.random() * 500) + 120} for {phoneNumber}. Private link is dispatched precisely 15 minutes before global drop.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
