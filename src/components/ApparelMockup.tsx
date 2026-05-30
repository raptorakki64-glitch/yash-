import React from "react";

interface ApparelMockupProps {
  type: string; // "sand-tee" | "mocha-tee" | "espresso-hoodie" | "asphalt-cargo" | "varsity-copper" | "sand-bag" | "mocha-cap"
  color: string; // Active hex color code
  accentColor?: string; // Secondary hex accent (optional)
  showBack?: boolean;
}

export const ApparelMockup: React.FC<ApparelMockupProps> = ({
  type,
  color,
  accentColor = "#C9A46A", // Gold Bronze default accent
  showBack = false,
}) => {
  // We will draw custom professional Vector graphics for streetwear
  const renderSVG = () => {
    switch (type) {
      case "sand-tee":
      case "mocha-tee": {
        const isAcidWash = type === "mocha-tee";
        return (
          <svg viewBox="0 0 400 420" className="w-full h-full drop-shadow-[0_12px_24px_rgba(20,10,5,0.18)]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id={`${type}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor={getShade(color, -25)} />
              </linearGradient>
              <linearGradient id="fold-grad" x1="0%" y1="0%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.12" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
              </linearGradient>
              {isAcidWash && (
                <pattern id="acid-pattern" width="100" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(45 0 0)">
                  <rect width="100" height="100" fill="transparent" />
                  <circle cx="20" cy="20" r="15" fill="#ffffff" fillOpacity="0.05" />
                  <circle cx="70" cy="60" r="22" fill="#000000" fillOpacity="0.08" />
                  <circle cx="40" cy="80" r="10" fill="#ffffff" fillOpacity="0.04" />
                </pattern>
              )}
            </defs>
            {/* Shadows */}
            <path d="M70,120 L110,80 L290,80 L330,120 L310,180 L285,170 L285,385 L115,385 L115,170 L90,180 Z" fill="#1c0e0a" opacity="0.1" transform="translate(4, 12)" />

            {/* Base Tee fabric */}
            <path d="M70,120 C65,115 105,75 110,78 C120,74 150,70 200,85 C250,70 280,74 290,78 C295,75 335,115 330,120 C322,128 300,165 295,165 C290,165 285,150 285,150 L285,390 C285,395 280,400 275,400 L125,400 C120,400 115,395 115,390 L115,150 C115,150 110,165 105,165 C100,165 78,128 70,120 Z" fill={`url(#${type}-grad)`} />
            
            {/* Acid wash effect overlay if active */}
            {isAcidWash && (
              <path d="M70,120 C65,115 105,75 110,78 C120,74 150,70 200,85 C250,70 280,74 290,78 C295,75 335,115 330,120 C322,128 300,165 295,165 C290,165 285,150 285,150 L285,390 C285,395 280,400 275,400 L125,400 C120,400 115,395 115,390 L115,150 C115,150 110,165 105,165 C100,165 78,128 70,120 Z" fill="url(#acid-pattern)" />
            )}

            {/* Folds & fabric structure */}
            <path d="M70,120 C65,115 105,75 110,78 C120,74 150,70 200,85 C250,70 280,74 290,78 C295,75 335,115 330,120 C322,128 300,165 295,165 C290,165 285,150 285,150 L285,390 C285,395 280,400 275,400 L125,400 C120,400 115,395 115,390 L115,150 C115,150 110,165 105,165 C100,165 78,128 70,120 Z" fill="url(#fold-grad)" />

            {/* Flat collar sew line (Street-Authentic detail) */}
            <path d="M162,81 C162,100 238,100 238,81" stroke={getShade(color, -40)} strokeWidth="4" strokeLinecap="round" />
            <path d="M165,80 C165,97 235,97 235,80" stroke="#000000" strokeWidth="1" strokeDasharray="2,2" opacity="0.4" />
            
            {/* Sleeves hems */}
            <path d="M70,120 L95,165" stroke={getShade(color, -25)} strokeWidth="2" />
            <path d="M330,120 L305,165" stroke={getShade(color, -25)} strokeWidth="2" />
            
            {/* Hem seams */}
            <line x1="115" y1="392" x2="285" y2="392" stroke={getShade(color, -30)} strokeWidth="2" strokeDasharray="3,2" opacity="0.5" />

            {/* Graphic Print or Label */}
            {!showBack ? (
              <g transform="translate(145, 150)">
                <rect x="0" y="0" width="110" height="110" rx="4" fill="#0c0705" fillOpacity="0.15" stroke={getShade(color, 25)} strokeOpacity="0.3" strokeDasharray="4,2" />
                <text x="55" y="45" fontStyle="normal" fontWeight="800" fontSize="12" fontFamily="Archivo, Space Grotesk" fill={accentColor} textAnchor="middle" letterSpacing="0.25em">BRWN TOWN</text>
                <text x="55" y="62" fontWeight="700" fontSize="8" fontFamily="Space Grotesk" fill="#fff" opacity="0.75" textAnchor="middle" letterSpacing="0.1em">ORIGINALS</text>
                <line x1="25" y1="75" x2="85" y2="75" stroke={accentColor} strokeWidth="1.5" />
                <text x="55" y="92" fontStyle="italic" fontWeight="500" fontSize="7" fontFamily="monospace" fill="#fff" opacity="0.5" textAnchor="middle">CULTURE FIRST / 320 GSM</text>
              </g>
            ) : (
              // Big back print
              <g transform="translate(130, 110)">
                <circle cx="70" cy="100" r="50" stroke={accentColor} strokeWidth="1.5" fill="none" opacity="0.4" />
                <text x="70" y="80" fontWeight="900" fontSize="24" fontFamily="'Bebas Neue', sans-serif" fill="#fff" textAnchor="middle" letterSpacing="0.12em">BRWN TOWN</text>
                <text x="70" y="110" fontWeight="700" fontSize="58" fontFamily="'Bebas Neue', sans-serif" fill={accentColor} textAnchor="middle" letterSpacing="-0.02em">96</text>
                <text x="70" y="140" fontWeight="700" fontSize="10" fontFamily="Space Grotesk" fill="#fff" textAnchor="middle" letterSpacing="0.3em">BUILT FOR STREETS</text>
                <path d="M 30,150 Q 70,165 110,150" stroke={accentColor} strokeWidth="2" fill="none" />
              </g>
            )}
          </svg>
        );
      }

      case "espresso-hoodie": {
        return (
          <svg viewBox="0 0 400 420" className="w-full h-full drop-shadow-[0_15px_30px_rgba(10,5,3,0.3)]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hoodie-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor={getShade(color, -30)} />
              </linearGradient>
              <linearGradient id="hoodie-folds" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
                <stop offset="30%" stopColor="#000000" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            {/* Background shadow */}
            <path d="M80,140 L110,95 L290,95 L320,140 L310,380 L90,380 Z" fill="#000" opacity="0.15" transform="translate(6, 12)" />

            {/* Left and Right Sleeves */}
            <path d="M 94,142 C 60,180 50,290 62,350 C 65,360 82,360 85,348 C 96,280 115,180 115,160 Z" fill="url(#hoodie-grad)" />
            <path d="M 306,142 C 340,180 350,290 338,350 C 335,360 318,360 315,348 C 304,280 285,180 285,160 Z" fill="url(#hoodie-grad)" />

            {/* Sleeve Ribbed Cuffs */}
            <rect x="58" y="348" width="22" height="15" rx="3" fill={getShade(color, -20)} />
            <rect x="320" y="348" width="22" height="15" rx="3" fill={getShade(color, -20)} />

            {/* Main torso body */}
            <path d="M95,145 Q 200,165 305,145 L300,380 C300,385 295,390 290,390 L110,390 C105,390 100,385 100,380 Z" fill="url(#hoodie-grad)" />
            
            {/* Overlay shadows/folds */}
            <path d="M95,145 Q 200,165 305,145 L300,380 C300,385 295,390 290,390 L110,390 C105,390 100,385 100,380 Z" fill="url(#hoodie-folds)" />

            {/* Ribbed bottom band */}
            <rect x="98" y="385" width="204" height="20" rx="3" fill={getShade(color, -15)} />

            {/* Kangaroo raw pocket */}
            <path d="M140,280 L260,280 L275,345 C275,350 270,355 265,355 L135,355 C130,355 125,350 125,345 Z" fill={getShade(color, -8)} stroke={getShade(color, -25)} strokeWidth="1.5" />
            <path d="M125,345 L150,305 M275,345 L250,305" stroke={getShade(color, -20)} strokeWidth="2.5" />

            {/* Heavy high structured double hood */}
            <path d="M130,135 C110,130 110,65 160,50 C200,38 200,42 240,50 C290,65 290,130 270,135 C230,150 170,150 130,135 Z" fill={getShade(color, 12)} stroke={getShade(color, -10)} strokeWidth="1" />
            
            {/* Hood inner fold shadows */}
            <path d="M 148,131 C 148,131 165,100 200,100 C 235,100 252,131 252,131 C 252,131 230,145 200,145 C 170,145 148,131 148,131 Z" fill={getShade(color, -25)} />
            
            {/* Seamless mock cross overlap neck */}
            <path d="M 180,118 L 220,118 L 200,138 Z" fill={getShade(color, -20)} />

            {/* Premium details - small orange embroidered tag on hem */}
            <rect x="105" y="392" width="12" height="14" fill={accentColor} rx="1" />
            <rect x="109" y="392" width="4" height="14" fill="#ffffff" opacity="0.3" />

            {/* Front minimal text if not back */}
            {!showBack ? (
              <g transform="translate(130, 185)">
                <text x="70" y="10" fontStyle="normal" fontWeight="800" fontSize="13" fontFamily="Archivo" fill={accentColor} textAnchor="middle" letterSpacing="0.4em">B R W N</text>
                <text x="70" y="24" fontWeight="600" fontSize="8" fontFamily="sans-serif" fill="#ffffff" opacity="0.4" textAnchor="middle" letterSpacing="0.1em">HEAVYWEIGHT CLASSICS</text>
              </g>
            ) : (
              // Big back print
              <g transform="translate(100, 160)">
                <rect x="25" y="20" width="150" height="80" fill="#000" fillOpacity="0.2" rx="4" />
                <text x="100" y="48" fontWeight="800" fontSize="14" fontFamily="'Bebas Neue', sans-serif" fill="#fff" textAnchor="middle" letterSpacing="0.25em">OWN YOUR SHADE</text>
                <text x="100" y="65" fontWeight="900" fontSize="10" fontFamily="'Space Grotesk'" fill={accentColor} textAnchor="middle" letterSpacing="0.15em">BRWN TOWN ORIGINALS</text>
                <line x1="50" y1="78" x2="150" y2="78" stroke={accentColor} strokeWidth="1" opacity="0.4" />
                <text x="100" y="90" fontWeight="500" fontSize="7" fontFamily="monospace" fill="#fff" opacity="0.5" textAnchor="middle">420 GSM PURE COTTON</text>
              </g>
            )}
          </svg>
        );
      }

      case "asphalt-cargo": {
        return (
          <svg viewBox="0 0 400 420" className="w-full h-full drop-shadow-[0_15px_25px_rgba(20,15,10,0.18)]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cargo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor={getShade(color, -25)} />
              </linearGradient>
            </defs>
            {/* Draw slouchy baggy street cargo pants */}
            {/* Shadow */}
            <path d="M120,60 L280,60 L295,400 L210,400 L200,160 L190,400 L105,400 Z" fill="#000" opacity="0.12" transform="translate(4, 8)" />

            {/* Pants Shape */}
            <path d="M 130,58 L 270,58 C 275,58 280,62 278,70 L 305,390 C 306,396 298,400 292,400 L 213,400 C 208,400 205,395 204,390 L 200,165 L 196,390 C 195,395 192,400 187,400 L 108,400 C 102,400 94,396 95,390 L 122,70 C 120,62 125,58 130,58 Z" fill="url(#cargo-grad)" />

            {/* Elastic / Buckle Waistband */}
            <rect x="127" y="58" width="146" height="22" rx="3" fill={getShade(color, -15)} stroke={getShade(color, -40)} strokeWidth="1" />
            <line x1="200" y1="58" x2="200" y2="80" stroke={getShade(color, -35)} strokeWidth="2" />
            
            {/* Draw functional drawstring & belt loops */}
            <rect x="180" y="65" width="40" height="8" rx="2" fill="#111111" />
            <path d="M 185,73 Q 175,100 178,115 M 215,73 Q 225,100 222,115" stroke={accentColor} strokeWidth="2" />

            {/* Pockets & Seams */}
            {/* Left hip pockets */}
            <path d="M 108,120 Q 140,115 155,135" stroke={getShade(color, -30)} strokeWidth="2" />
            {/* Right hip pockets */}
            <path d="M 292,120 Q 260,115 245,135" stroke={getShade(color, -30)} strokeWidth="2" strokeDasharray="1,1" />

            {/* Dynamic Street pockets - Large 3D Side pockets */}
            <rect x="88" y="200" width="35" height="60" rx="3" fill={getShade(color, -5)} stroke={getShade(color, -30)} strokeWidth="1.5" transform="rotate(-4 88 200)" />
            <path d="M 85,200 L 120,196 L 118,206 L 87,210 Z" fill={getShade(color, -18)} /> {/* left pocket flap */}

            <rect x="277" y="200" width="35" height="60" rx="3" fill={getShade(color, -5)} stroke={getShade(color, -30)} strokeWidth="1.5" transform="rotate(4 277 200)" />
            <path d="M 275,196 L 310,200 L 308,210 L 277,206 Z" fill={getShade(color, -18)} /> {/* right pocket flap */}

            {/* Knee reinforced stitch patches */}
            <path d="M 112,270 L 175,268 L 173,310 L 110,312 Z" fill="#000000" fillOpacity="0.06" stroke={getShade(color, -25)} strokeWidth="1.5" strokeDasharray="3,2" />
            <path d="M 288,270 L 225,268 L 227,310 L 290,312 Z" fill="#000000" fillOpacity="0.06" stroke={getShade(color, -25)} strokeWidth="1.5" strokeDasharray="3,2" />

            {/* Double stitch line down the center */}
            <path d="M 200,90 L 200,390" stroke={getShade(color, -25)} strokeWidth="1.5" opacity="0.6" strokeDasharray="4,2" />

            {/* Orange key strap accent on left pocket */}
            <rect x="110" y="208" width="5" height="35" fill={accentColor} rx="1" />
            {/* Small bronze grommet */}
            <circle cx="112.5" cy="212" r="2" fill="#C9A46A" />
            
            {/* Ribbed hems adjust details */}
            <line x1="108" y1="398" x2="187" y2="398" stroke="#111111" strokeWidth="2" />
            <line x1="213" y1="398" x2="292" y2="398" stroke="#111111" strokeWidth="2" />
          </svg>
        );
      }

      case "varsity-copper": {
        return (
          <svg viewBox="0 0 400 420" className="w-full h-full drop-shadow-[0_12px_24px_rgba(20,5,5,0.25)]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor={getShade(color, -25)} />
              </linearGradient>
              <linearGradient id="sleeve-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e1310" />
                <stop offset="100%" stopColor="#111111" />
              </linearGradient>
            </defs>
            {/* Background shadow */}
            <path d="M 85,115 L 110,80 L 290,80 L 315,115 L 305,370 L 95,370 Z" fill="#000" opacity="0.18" transform="translate(6, 12)" />

            {/* Contrast sleeves (Representing vegan leather) */}
            <path d="M 85,115 C 55,145 42,230 52,342 C 54,350 70,350 72,340 C 85,260 115,165 115,130 Z" fill="url(#sleeve-grad)" />
            <path d="M 315,115 C 345,145 358,230 348,342 C 346,350 330,350 328,340 C 315,260 285,165 285,130 Z" fill="url(#sleeve-grad)" />

            {/* Leather sleeves bone white/black ribbing cuffs */}
            <rect x="52" y="340" width="20" height="15" rx="2" fill="#C9A46A" />
            <line x1="52" y1="345" x2="72" y2="345" stroke="#111" strokeWidth="2" />
            <line x1="52" y1="350" x2="72" y2="350" stroke="#111" strokeWidth="2" />

            <rect x="328" y="340" width="20" height="15" rx="2" fill="#C9A46A" />
            <line x1="328" y1="345" x2="348" y2="345" stroke="#111" strokeWidth="2" />
            <line x1="328" y1="350" x2="348" y2="350" stroke="#111" strokeWidth="2" />

            {/* Varsity wool body */}
            <path d="M110,85 C110,85 140,80 200,95 C260,80 290,85 290,85 L285,375 C285,380 280,385 275,385 L125,385 C120,385 115,380 115,375 Z" fill="url(#body-grad)" />

            {/* Ribbed varsity collar striping */}
            <path d="M 160,83 C 160,110 240,110 240,83" stroke="#C9A46A" strokeWidth="6" />
            <path d="M 164,83 C 164,103 236,103 236,83" stroke="#111111" strokeWidth="2" />

            {/* Snap button metal rivets closure */}
            <line x1="200" y1="100" x2="200" y2="380" stroke={getShade(color, -25)} strokeWidth="5" />
            <line x1="198" y1="100" x2="198" y2="380" stroke="#fff" opacity="0.1" strokeWidth="2" />
            <circle cx="200" cy="120" r="4.5" fill="#C9A46A" stroke="#111" strokeWidth="1" />
            <circle cx="200" cy="170" r="4.5" fill="#C9A46A" stroke="#111" strokeWidth="1" />
            <circle cx="200" cy="220" r="4.5" fill="#C9A46A" stroke="#111" strokeWidth="1" />
            <circle cx="200" cy="270" r="4.5" fill="#C9A46A" stroke="#111" strokeWidth="1" />
            <circle cx="200" cy="320" r="4.5" fill="#C9A46A" stroke="#111" strokeWidth="1" />

            {/* Quilted lining stitches inside */}
            <path d="M115,130 L285,130" stroke={getShade(color, -15)} strokeWidth="1" strokeDasharray="3,3" />

            {/* Angled slash leather pockets */}
            <line x1="135" y1="290" x2="165" y2="320" stroke="#111111" strokeWidth="6" strokeLinecap="round" />
            <line x1="135" y1="290" x2="165" y2="320" stroke="#C9A46A" strokeWidth="2" strokeLinecap="round" />

            <line x1="265" y1="290" x2="235" y2="320" stroke="#111111" strokeWidth="6" strokeLinecap="round" />
            <line x1="265" y1="290" x2="235" y2="320" stroke="#C9A46A" strokeWidth="2" strokeLinecap="round" />

            {/* Chenille patches embroidery (B Patch on chest) */}
            {!showBack ? (
              <g transform="translate(130, 130)">
                <text x="15" y="40" fontWeight="950" fontSize="38" fontFamily="'Bebas Neue', sans-serif" fill="#C9A46A" stroke="#111" strokeWidth="2">B</text>
                <text x="17" y="38" fontWeight="950" fontSize="38" fontFamily="'Bebas Neue', sans-serif" fill="#F4EDE4">B</text>
                {/* Minimalist side patches */}
                <rect x="0" y="55" width="30" height="12" rx="2" fill="#111" stroke="#C9A46A" strokeWidth="1" />
                <text x="15" y="63" fontWeight="900" fontSize="6" fontFamily="monospace" fill="#F4EDE4" textAnchor="middle">96-MTR</text>
              </g>
            ) : (
              // Large high fashion back branding
              <g transform="translate(135, 120)">
                <path d="M 20,40 Q 65,15 110,40" fill="none" stroke="#F4EDE4" strokeWidth="15" strokeLinecap="round" />
                <path d="M 20,40 Q 65,15 110,40" fill="none" stroke="#111111" strokeWidth="1" strokeDasharray="2,2" />
                <text x="65" y="35" fontWeight="900" fontSize="14" fontFamily="'Bebas Neue', sans-serif" fill="#2C1810" textAnchor="middle" letterSpacing="0.08em">BRWN TOWN</text>

                {/* Tiger or heritage crest emblem placeholder */}
                <circle cx="65" cy="110" r="42" fill="#111111" stroke="#C9A46A" strokeWidth="2.5" />
                <text x="65" y="102" fontWeight="900" fontSize="42" fontFamily="'Bebas Neue', sans-serif" fill="#C9A46A" textAnchor="middle">96</text>
                <text x="65" y="125" fontWeight="800" fontSize="8" fontFamily="Space Grotesk" fill="#F4EDE4" textAnchor="middle" letterSpacing="0.2em">INDIAN STREET</text>
                
                {/* Bottom banner */}
                <rect x="15" y="165" width="100" height="18" rx="3" fill="#C9A46A" stroke="#111111" strokeWidth="1" />
                <text x="65" y="177" fontWeight="900" fontSize="8" fontFamily="monospace" fill="#111111" textAnchor="middle">BUILT FOR STREETS</text>
              </g>
            )}

            {/* Bottom waistband snaps */}
            <rect x="113" y="380" width="174" height="14" rx="2" fill="#C9A46A" />
            <line x1="113" y1="387" x2="287" y2="387" stroke="#111111" strokeWidth="2" />
          </svg>
        );
      }

      case "sand-bag": {
        return (
          <svg viewBox="0 0 400 420" className="w-full h-full drop-shadow-[0_10px_20px_rgba(30,10,5,0.15)]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bag-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor={getShade(color, -20)} />
              </linearGradient>
            </defs>
            {/* Draw street utility crossbody cordura bag */}
            {/* Clasp strap */}
            <path d="M 80,40 Q 200,60 320,40 L 320,80 Q 200,100 80,80 Z" fill="#111" opacity="0.3" />
            <path d="M 50,-20 L 350,300" stroke="#111" strokeWidth="24" strokeLinecap="round" />
            <path d="M 48,-20 L 348,300" stroke={accentColor} strokeWidth="2" strokeDasharray="4,4" opacity="0.6" />

            {/* Bag Main Body */}
            <rect x="120" y="140" width="160" height="180" rx="20" fill="url(#bag-grad)" stroke={getShade(color, -30)} strokeWidth="2.5" />
            <rect x="120" y="140" width="160" height="180" rx="20" fill="#000" opacity="0.05" />

            {/* Horizontal zip compartment on front */}
            <rect x="135" y="180" width="130" height="80" rx="8" fill={getShade(color, -10)} stroke={getShade(color, -25)} strokeWidth="1.5" />
            <line x1="145" y1="205" x2="255" y2="205" stroke="#111" strokeWidth="4" /> {/* Zip teeth black */}
            <line x1="145" y1="205" x2="255" y2="205" stroke="#fff" strokeWidth="1.5" strokeDasharray="3,3" />

            {/* Cobra metal quick-release black buckle strap */}
            <rect x="185" y="110" width="30" height="42" fill="#222" rx="4" />
            <rect x="190" y="125" width="20" height="12" fill={accentColor} rx="1" />
            {/* Gold highlight teeth of cobra buckle */}
            <circle cx="193" cy="131" r="2.5" fill="#C9A46A" />
            <circle cx="207" cy="131" r="2.5" fill="#C9A46A" />

            {/* High-contrast brand textile label */}
            <rect x="150" y="235" width="100" height="16" fill="#111111" rx="2" />
            <text x="200" y="246" fontWeight="900" fontSize="7" fontFamily="monospace" fill={accentColor} textAnchor="middle" letterSpacing="0.2em">BRWN TOWN</text>
            <text x="200" y="246" fontWeight="900" fontSize="7" fontFamily="monospace" fill="#F4EDE4" textAnchor="middle" letterSpacing="0.2em" opacity="0.7" clipPath="inset(0 0 0 50px)">BRWN TOWN</text>

            {/* Mesh pocket bottom detail */}
            <path d="M 122,280 C 130,315 270,315 278,280 L 278,310 C 278,315 272,320 265,320 L 135,320 C 128,320 122,315 122,310 Z" fill="#111111" fillOpacity="0.12" />
          </svg>
        );
      }

      case "mocha-cap": {
        return (
          <svg viewBox="0 0 400 420" className="w-full h-full drop-shadow-[0_8px_18px_rgba(20,10,5,0.22)]" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cap-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor={getShade(color, -25)} />
              </linearGradient>
            </defs>
            {/* Premium low profile streetwear dad hat */}
            {/* Shadow */}
            <ellipse cx="200" cy="310" rx="140" ry="25" fill="#000000" opacity="0.15" />

            {/* Cap Crown/Dome */}
            <path d="M 110,250 C 100,140 300,140 290,250 Z" fill="url(#cap-grad)" stroke={getShade(color, -25)} strokeWidth="2" />
            
            {/* Stitch panels lines */}
            <path d="M 200,148 Q 200,200 200,250" stroke={getShade(color, -15)} strokeWidth="1.5" strokeDasharray="3,2" />
            <path d="M 200,148 Q 155,190 120,242" stroke={getShade(color, -15)} strokeWidth="1.5" strokeDasharray="3,2" />
            <path d="M 200,148 Q 245,190 280,242" stroke={getShade(color, -15)} strokeWidth="1.5" strokeDasharray="3,2" />

            {/* Top fabric squashee button */}
            <ellipse cx="200" cy="148" rx="8" ry="5" fill={getShade(color, 20)} stroke={getShade(color, -25)} strokeWidth="1" />

            {/* Structured curved visor/brim */}
            <path d="M 94,244 C 110,295 290,295 306,244 C 310,250 280,314 200,314 C 120,314 90,250 94,244 Z" fill={getShade(color, -25)} stroke={getShade(color, -35)} strokeWidth="1.5" />
            
            {/* Visor stitch rows */}
            <path d="M 104,248 C 120,290 280,290 296,248" stroke={getShade(color, -10)} strokeWidth="1.5" opacity="0.6" fill="none" />
            <path d="M 112,252 C 128,285 272,285 288,252" stroke={getShade(color, -10)} strokeWidth="1.5" opacity="0.6" fill="none" />
            <path d="M 120,256 C 136,280 264,280 280,256" stroke={getShade(color, -10)} strokeWidth="1.5" opacity="0.6" fill="none" />

            {/* Front high-contrast thick embroidery wording */}
            <g transform="translate(200, 210)">
              <text x="0" y="0" fontWeight="900" fontSize="13" fontFamily="Space Grotesk, sans-serif" fill={accentColor} textAnchor="middle" letterSpacing="0.22em">B-TOW N</text>
              <text x="0" y="11" fontWeight="800" fontSize="6.5" fontFamily="monospace" fill="#ffffff" textAnchor="middle" letterSpacing="0.1em" opacity="0.8">96 SERIES</text>
            </g>

            {/* Subtle distress micro tears on the left visor side to simulate premium worn aesthetics */}
            <line x1="115" y1="272" x2="122" y2="276" stroke="#111" strokeWidth="2.5" opacity="0.8" />
            <line x1="117" y1="270" x2="120" y2="278" stroke={accentColor} strokeWidth="1" />
          </svg>
        );
      }

      default:
        return (
          <div className="w-full h-full flex items-center justify-center bg-zinc-800 text-zinc-500 rounded font-mono text-sm">
            Mockup Fallback
          </div>
        );
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center p-3 select-none">
      {renderSVG()}
    </div>
  );
};

// Simple utility function to programmatically darken or lighten colors
function getShade(colorHex: string, percent: number): string {
  // If invalid or transparent
  if (!colorHex || colorHex === "transparent") return "#111111";
  
  let R = parseInt(colorHex.substring(1, 3), 16);
  let G = parseInt(colorHex.substring(3, 5), 16);
  let B = parseInt(colorHex.substring(5, 7), 16);

  R = parseInt(((R * (100 + percent)) / 100).toString());
  G = parseInt(((G * (100 + percent)) / 100).toString());
  B = parseInt(((B * (100 + percent)) / 100).toString());

  R = R < 255 ? R : 255;
  G = G < 255 ? G : 255;
  B = B < 255 ? B : 255;

  R = R > 0 ? R : 0;
  G = G > 0 ? G : 0;
  B = B > 0 ? B : 0;

  const rHex = R.toString(16).padStart(2, "0");
  const gHex = G.toString(16).padStart(2, "0");
  const bHex = B.toString(16).padStart(2, "0");

  return `#${rHex}${gHex}${bHex}`;
}
