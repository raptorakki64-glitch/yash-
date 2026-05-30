import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { STREET_STORIES, COMMUNITY_FITS } from "../data/streetwearData";
import { Heart, Send, Upload, MapPin, Camera, CheckCircle } from "lucide-react";

export const CommunityFits: React.FC = () => {
  const [fits, setFits] = useState(COMMUNITY_FITS);
  const [likesState, setLikesState] = useState<Record<string, number>>({});
  const [likedList, setLikedList] = useState<string[]>([]);
  
  // Custom upload state
  const [handleInput, setHandleInput] = useState("");
  const [uploadedOutfit, setUploadedOutfit] = useState("");
  const [selectedCity, setSelectedCity] = useState("Delhi");
  const [uploadedSuccess, setUploadedSuccess] = useState(false);

  const handleLike = (id: string) => {
    if (likedList.includes(id)) {
      // Unlike
      setLikedList(likedList.filter((item) => item !== id));
      setLikesState((prev) => ({ ...prev, [id]: (prev[id] || 0) - 1 }));
    } else {
      // Like
      setLikedList([...likedList, id]);
      setLikesState((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    }
  };

  const handlePostFitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleInput.trim() || !uploadedOutfit.trim()) return;

    const newFit = {
      id: `fit-custom-${Date.now()}`,
      username: handleInput.startsWith("@") ? handleInput.trim() : `@${handleInput.trim()}`,
      city: selectedCity,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80", // standard street style
      outfit: uploadedOutfit,
      likes: 1,
    };

    setFits([newFit, ...fits]);
    setUploadedSuccess(true);
    setHandleInput("");
    setUploadedOutfit("");
    setTimeout(() => setUploadedSuccess(false), 4000);
  };

  return (
    <div className="space-y-12">
      
      {/* 1. STREET STORIES SECTION (Editorial columns) */}
      <div id="stories" className="space-y-6 text-left">
        <div className="border-b border-[#F4EDE4]/10 pb-4">
          <span className="font-mono text-[#C9A46A] text-xs tracking-[0.25em] font-bold block uppercase">
            STREET STORIES SERIES // SECTION 06
          </span>
          <h3 className="font-display text-3xl font-black uppercase text-[#F4EDE4]">
            OUR SHADE. THEIR WORDS.
          </h3>
          <p className="text-xs text-[#F4EDE4]/55 font-mono">
            FIELD DIARIES FROM CREATORS IN DELHI, MUMBAI, AND HYDERABAD OLD TOWNS
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STREET_STORIES.map((story) => (
            <div
              key={story.id}
              className="p-6 rounded-lg bg-[#2C1810] border border-[#B76E4A]/15 flex flex-col justify-between space-y-4 shadow-lg hover:border-[#C9A46A] transition-all duration-300"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-1 bg-[#111111] w-max px-2.5 py-1 rounded border border-[#B76E4A]/20">
                  <MapPin size={11} className="text-[#C9A46A]" />
                  <span className="font-mono text-[9px] text-[#F4EDE4] tracking-widest uppercase font-bold">
                    {story.location}
                  </span>
                </div>
                <h4 className="font-sans font-extrabold text-md text-[#F4EDE4] uppercase tracking-wide leading-tight pt-1">
                  {story.title}
                </h4>
                <p className="font-serif italic text-xs text-[#F4EDE4]/80 leading-relaxed pt-1.5 border-t border-[#F4EDE4]/10">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {story.tags.map((tg) => (
                    <span key={tg} className="text-[8px] font-mono tracking-wider text-[#C9A46A]/80 uppercase">
                      #{tg.replace(/\s+/g, "")}
                    </span>
                  ))}
                </div>
                <div className="text-[10px] font-mono text-[#C9A46A] font-medium border-t border-dashed border-[#F4EDE4]/10 pt-2 text-right">
                  — {story.author}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. COMMUNITY FITS SECTION (Crowdsourced visual feed) */}
      <div id="fits" className="space-y-6 text-left">
        <div className="border-b border-[#F4EDE4]/10 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[#C9A46A] text-xs tracking-[0.25em] font-bold block uppercase">
              COMMUNITY FIT REEL // SECTION 07
            </span>
            <h3 className="font-display text-3xl font-black uppercase text-[#F4EDE4]">
              STREETWEAR IN THE WILD
            </h3>
            <p className="text-xs text-[#F4EDE4]/55 font-mono">
              TAG @BRWNTOWN #OWNYOURSHADE TO GET CO-SIGNED IN OUR HISTORIC BLUEPRINT REEL
            </p>
          </div>
        </div>

        {/* Layout split: upload panel + feed grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Join Community Feed Upload Box */}
          <div className="lg:col-span-1 p-5 rounded-lg bg-gradient-to-b from-[#2D1810] to-[#111111] border border-[#B76E4A]/25 flex flex-col justify-between space-y-4 h-max">
            <div className="space-y-1.5 text-left">
              <div className="flex items-center gap-2 text-[#C9A46A] font-mono text-xs font-bold uppercase tracking-wider">
                <Camera size={14} />
                <span>POST YOUR FIT</span>
              </div>
              <p className="text-[11px] text-[#F4EDE4]/65 font-sans leading-relaxed">
                Style your heavy BRWN TOWN classics, add your Instagram/X handle, and align your neighborhood location right here instantly.
              </p>
            </div>

            <form onSubmit={handlePostFitSubmit} className="space-y-3 pt-1">
              {/* Instagram handle input */}
              <div className="space-y-1">
                <label className="block text-[8px] font-mono text-[#F4EDE4]/50 uppercase tracking-widest">
                  CREATOR HANDLE:
                </label>
                <input
                  type="text"
                  required
                  placeholder="@armaan.town"
                  value={handleInput}
                  onChange={(e) => setHandleInput(e.target.value)}
                  className="w-full bg-[#111111] text-xs px-3 py-2 rounded.5 border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-mono"
                />
              </div>

              {/* Styled pieces input */}
              <div className="space-y-1">
                <label className="block text-[8px] font-mono text-[#F4EDE4]/50 uppercase tracking-widest">
                  OUTFIT BREAKDOWN:
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Oversized CP Tee in Sand + Carpenter Cargos"
                  value={uploadedOutfit}
                  onChange={(e) => setUploadedOutfit(e.target.value)}
                  className="w-full bg-[#111111] text-xs px-3 py-2 rounded.5 border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-sans placeholder:text-[#F4EDE4]/35"
                />
              </div>

              {/* Location selection */}
              <div className="space-y-1">
                <label className="block text-[8px] font-mono text-[#F4EDE4]/50 uppercase tracking-widest">
                  REP YOUR NEIGHBORHOOD CITY:
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-[#111111] text-xs px-3 py-2 rounded.5 border border-[#F4EDE4]/15 focus:border-[#C9A46A] outline-none text-[#F4EDE4] font-mono"
                >
                  <option value="New Delhi">Delhi CP</option>
                  <option value="Mumbai">Mumbai Rooftops</option>
                  <option value="Hyderabad">Hyderabad Old City</option>
                  <option value="Bengaluru">Bengaluru Skate</option>
                  <option value="Kolkata">Kolkata Metro</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#C9A46A] hover:bg-[#B76E4A] hover:text-[#F4EDE4] text-[#111111] py-2.5 rounded font-sans font-bold text-[10px] tracking-widest uppercase flex items-center justify-center gap-1.5 transition-colors mt-2"
              >
                <Upload size={12} />
                <span>PUBLISH FIT</span>
              </button>
            </form>

            <AnimatePresence>
              {uploadedSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-2.5 bg-[#F4EDE4] text-[#111111] rounded text-[10px] flex items-center gap-2 font-mono"
                >
                  <CheckCircle size={14} className="text-[#B76E4A] flex-shrink-0" />
                  <span>FIT PINNED ON ACTIVE FEED SECURELY!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Crowd Feed Content Cards */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-4 gap-4">
            {fits.map((fit) => {
              const isLiked = likedList.includes(fit.id);
              const customLikesOffset = likesState[fit.id] || 0;
              const totalLikes = fit.likes + customLikesOffset;

              return (
                <motion.div
                  key={fit.id}
                  whileHover={{ y: -4 }}
                  className="rounded bg-[#2C1810]/30 border border-[#B76E4A]/10 overflow-hidden flex flex-col justify-between"
                >
                  {/* Image stage */}
                  <div className="relative h-48 bg-[#111111]/30 overflow-hidden select-none">
                    <img
                      src={fit.image}
                      alt={fit.username}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                    
                    {/* Location overlay label */}
                    <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-1.5 py-0.5 rounded text-[8px] text-[#F4EDE4] font-mono">
                      <MapPin size={8} className="text-[#C9A46A]" />
                      <span>{fit.city.toUpperCase()}</span>
                    </div>

                    {/* Likes Floating Heart Button */}
                    <button
                      onClick={() => handleLike(fit.id)}
                      className={`absolute top-2.5 right-2.5 p-1.5 rounded-full backdrop-blur-sm transition-all shadow ${
                        isLiked ? "bg-[#B76E4A] text-[#F4EDE4]" : "bg-black/40 text-[#F4EDE4]/80 hover:text-white"
                      }`}
                      aria-label="Like this community fit"
                    >
                      <Heart size={11} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                  </div>

                  {/* Creator details bar */}
                  <div className="p-3 bg-[#111111]/40 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-bold text-[#F4EDE4] hover:text-[#C9A46A] cursor-pointer">
                        {fit.username}
                      </span>
                      <span className="font-mono text-[9px] text-[#C9A46A] flex items-center gap-1">
                        <Heart size={9} fill="currentColor" /> {totalLikes}
                      </span>
                    </div>
                    <p className="text-[9.5px] leading-tight text-[#F4EDE4]/65 line-clamp-2 italic font-sans text-left">
                      &ldquo;{fit.outfit}&rdquo;
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>

    </div>
  );
};
