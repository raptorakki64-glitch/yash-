export interface Product {
  id: string;
  name: string;
  price: number;
  priceFormatted: string;
  category: string;
  subCategory: string;
  gsm?: string;
  fit?: string;
  description: string;
  colorName: string;
  colors: string[]; // hex variants
  image: string; // fallback SVG representation / CSS canvas values
  secondaryImage: string;
  isTrending?: boolean;
  isNewArrival?: boolean;
  cityInspiration?: string;
}

export interface Category {
  id: string;
  name: string;
  tagline: string;
  imageAccent: string; // background visual cue
  itemsCount: number;
}

export interface TaglineSet {
  type: string;
  text: string;
  context: string;
}

export interface StreetStory {
  id: string;
  title: string;
  location: string;
  quote: string;
  author: string;
  tags: string[];
}

export const BRAND_COLORS = {
  espresso: "#2C1810",
  mocha: "#5C4033",
  sand: "#F4EDE4",
  copper: "#B76E4A",
  black: "#111111",
  bronze: "#C9A46A",
};

export const COLOR_DESCRIPTIONS = {
  sand: { hex: "#F4EDE4", name: "Sand Off-White", desc: "The main canvas. Clean, architectural, reflective of Delhi's sandstone steps and Mumbai's overcast sky rooftops." },
  espresso: { hex: "#2C1810", name: "Espresso Brown", desc: "Deep rich soil and Old City clay. Represents our heritage roots and warm urban shade." },
  mocha: { hex: "#5C4033", name: "Mocha Brown", desc: "A smooth, warm mid-tone replicating direct local tea/coffee stalls, street dust, and raw woodwork." },
  copper: { hex: "#B76E4A", name: "Burnt Copper", desc: "Our bright accent tone. Captures Hyderabad's sunset glow, rusted shipping containers, and classic typography signs." },
  black: { hex: "#111111", name: "Street Black", desc: "Absolute raw depth. Night street asphalt, midnight metro lines, and absolute heavy-fitting streetwear confidence." },
  bronze: { hex: "#C9A46A", name: "Gold Bronze", desc: "A prestigious, extremely limited highlight. Found in old temple accents, heritage gates, and limited release drop labels." },
};

export const RECOMMENDED_TAGLINES: TaglineSet[] = [
  { type: "Primary", text: "Built for the Streets. Made for India.", context: "The core brand mantra celebrating local roots and global standards." },
  { type: "Secondary", text: "Street Culture. Indian Soul.", context: "Highlighting the organic community roots behind the fits." },
  { type: "Bold Identity", text: "Own Your Shade.", context: "A celebration of Indian skin-tones, brown pride, and street individuality." },
  { type: "Fashion Positioning", text: "Not Fast Fashion. Street Fashion.", context: "Rebelling against low-quality disposable drops; building high-GSM durable items." },
  { type: "Campaign Headline", text: "Brown is the New Bold.", context: "Signature street slogan for the 2026 Delhi-Mumbai drop." },
  { type: "Drop Campaign Lines", text: "Streets Made Us. Wear Your City.", context: "Celebrating local neighborhood narratives and state pride." },
  { type: "Heavy Concept", text: "Heavy Fits. Brown Roots.", context: "Emphasizing the supreme 400+ GSM fleece and structured boxy silhouettes." },
];

export const CATEGORIES: Category[] = [
  {
    id: "oversized",
    name: "Oversized Collection",
    tagline: "Heavyweight drop-shoulder shirts built to retain structure.",
    imageAccent: "radial-gradient(circle at 50% 50%, #B76E4A 0%, #2C1810 100%)",
    itemsCount: 12,
  },
  {
    id: "tops",
    name: "Tops & Hoodies",
    tagline: "420 GSM brushback cotton fleece hoodies and zip jackets.",
    imageAccent: "radial-gradient(circle at 50% 50%, #5C4033 0%, #111111 100%)",
    itemsCount: 8,
  },
  {
    id: "bottoms",
    name: "Utility Bottoms",
    tagline: "Industrial cargo pants, carpenter loops, and ultra-baggy denims.",
    imageAccent: "radial-gradient(circle at 50% 50%, #C9A46A 0%, #2C1810 100%)",
    itemsCount: 9,
  },
  {
    id: "outerwear",
    name: "Street Outerwear",
    tagline: "Retro quilted varsity jackets and technical windbreakers.",
    imageAccent: "radial-gradient(circle at 50% 50%, #B76E4A 0%, #111111 100%)",
    itemsCount: 5,
  },
  {
    id: "accessories",
    name: "Accessories & Bags",
    tagline: "Distressed caps, tactical crossbody bags, and thick heavy chains.",
    imageAccent: "radial-gradient(circle at 50% 50%, #F4EDE4 0%, #5C4033 100%)",
    itemsCount: 14,
  },
];

export const STREET_STORIES: StreetStory[] = [
  {
    id: "delhi-underpass",
    title: "Chasing Shadows in Connaught Place",
    location: "Metro Gate No. 3, Delhi",
    quote: "Standard fashion feels like a costume. Streetwear is our skin. We styled the heavy sand t-shirt against the raw yellow paint walls of the inner circle underpass.",
    author: "Karan S. (Creative Director, Delhi Chapter)",
    tags: ["Delhi CP", "Heavy Cotton", "Oversized Tee"],
  },
  {
    id: "mumbai-rooftop",
    title: "Monsoon Concrete and Rooftops",
    location: "Colaba Terrazzos, Mumbai",
    quote: "At 18:00, the sky behaves exactly like Burnt Copper. There is no fake luxury here. The windbreaker resists the salty spray of the harbor while keeping the raw aesthetic intact.",
    author: "Riya M. (Visual Stylist)",
    tags: ["Mumbai Roofs", "Golden Hour", "Windbreaker"],
  },
  {
    id: "hyd-old-city",
    title: "Chai Stalls and Concrete Steps",
    location: "Charminar Lanes, Hyderabad",
    quote: "We spent three nights around the old stonework. The contrast between our Espresso fleece and the warm glow of sodium streetlights was pure poetry.",
    author: "Zayn K. (Photographer)",
    tags: ["Hyderabad Old City", "Espresso Hoodie", "Utility Cargos"],
  }
];

export const COMMUNITY_FITS = [
  {
    id: "fit-1",
    username: "@armaan.town",
    city: "Bengaluru",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=500&q=80",
    outfit: "Oversized 'Street Uniform' Tee in Sand + Off-Black Carpenter Pants",
    likes: 412,
  },
  {
    id: "fit-2",
    username: "@neha_skates",
    city: "Mumbai",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80",
    outfit: "Deep Mocha 'Old City' Heavyweight Hoodie + Distressed Tactical Sling",
    likes: 589,
  },
  {
    id: "fit-3",
    username: "@kabir.move",
    city: "New Delhi",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=500&q=80",
    outfit: "Burnt Copper Vintage Varsity + Heavy GSM Acid Wash Tee",
    likes: 340,
  },
  {
    id: "fit-4",
    username: "@isha.urban",
    city: "Hyderabad",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=500&q=80",
    outfit: "Espresso Heavy-Knit Beanie + Multipocket Cargo Pants",
    likes: 721,
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "bt-01",
    name: "STREET UNIFORM OVERSIZED TEE",
    price: 1899,
    priceFormatted: "₹1,899",
    category: "oversized",
    subCategory: "Oversized T-Shirts",
    gsm: "320 GSM",
    fit: "Boxy, Drop-shoulder",
    description: "Premium double-combed heavyweight cotton. Ribbed collar that stays flat after 50 washes. Screen-printed centered tonal 'BRWN TOWN' logo with silicon-raised lettering.",
    colorName: "Sand Beige",
    colors: ["#F4EDE4", "#2C1810", "#111111"],
    image: "sand-tee", // We'll render elegant stylized custom SVG graphics for visual representations that look beautiful!
    secondaryImage: "sand-tee-back",
    isTrending: true,
    isNewArrival: true,
    cityInspiration: "Connaught Place Underpass, Delhi"
  },
  {
    id: "bt-02",
    name: "ACID WASH 'CHAI CO.' RETRO TEE",
    price: 2199,
    priceFormatted: "₹2,199",
    category: "oversized",
    subCategory: "Acid Wash Tees",
    gsm: "340 GSM",
    fit: "Ultra Boxy",
    description: "Individually hand-dyed to achieve a unique street patina. Features custom typography pays homage to late-night local tea stalls and high-octane banter.",
    colorName: "Mocha Distress",
    colors: ["#5C4033", "#2C1810"],
    image: "mocha-tee",
    secondaryImage: "mocha-tee-back",
    isTrending: true,
    isNewArrival: false,
    cityInspiration: "Charminar Night Stalls, Hyderabad"
  },
  {
    id: "bt-03",
    name: "OLD CITY BRUSHBACK HOODIE",
    price: 3899,
    priceFormatted: "₹3,899",
    category: "tops",
    subCategory: "Hoodies",
    gsm: "420 GSM",
    fit: "High structured boxy hood",
    description: "Dense 100% cotton brushback fleece with double-lined seamless hood. No drawstrings for a clean, minimalist structural drape. Thick, flat-lock raw seams.",
    colorName: "Espresso",
    colors: ["#2C1810", "#111111", "#B76E4A"],
    image: "espresso-hoodie",
    secondaryImage: "espresso-hoodie-back",
    isTrending: true,
    isNewArrival: true,
    cityInspiration: "Old Hyderabad Alleyways"
  },
  {
    id: "bt-04",
    name: "TERRACE NAUTILUS MULTIPOCKET CARGO",
    price: 3499,
    priceFormatted: "₹3,499",
    category: "bottoms",
    subCategory: "Cargo Pants",
    gsm: "380 GSM Heavy Canvas",
    fit: "Ultra Slouchy Baggy",
    description: "Heavy canvas with 8 functional oversized pockets. Double-layered knee panels, steel adjustment buckles, and custom-embossed key loops. Built for durability on concrete pavement.",
    colorName: "Asphalt Black",
    colors: ["#111111", "#F4EDE4"],
    image: "asphalt-cargo",
    secondaryImage: "asphalt-cargo-side",
    isTrending: false,
    isNewArrival: true,
    cityInspiration: "Mumbai Rooftop Terrace Scenes"
  },
  {
    id: "bt-05",
    name: "VINTAGE COPPER VARSITY JACKET",
    price: 6499,
    priceFormatted: "₹6,499",
    category: "outerwear",
    subCategory: "Varsity Jackets",
    gsm: "Premium Meliton Wool Blend",
    fit: "Semi-cropped streetwear drape",
    description: "Authentic heavy felt wool body with vegan leather sleeves. Custom chenille patch lettering 'B-TOWN '96' in gold bronze embroidery. Custom ribbed collar, cuffs, and waist-band.",
    colorName: "Burnt Copper",
    colors: ["#B76E4A", "#111111"],
    image: "varsity-copper",
    secondaryImage: "varsity-copper-back",
    isTrending: true,
    isNewArrival: false,
    cityInspiration: "Bengaluru Skate Culture underpasses"
  },
  {
    id: "bt-06",
    name: "TERRAIN TACTICAL CROSSBODY SLING",
    price: 1499,
    priceFormatted: "₹1,499",
    category: "accessories",
    subCategory: "Crossbody Bags",
    gsm: "1000D Cordura Nylon",
    fit: "Adjustable tactical strap",
    description: "Water-resistant utility bag with metal quick-release cobra clasp. MOLLE web attachment points, dual-zip main pocket, internal organization grids, and custom heat-stamped logo label.",
    colorName: "Raw Sand",
    colors: ["#F4EDE4", "#111111"],
    image: "sand-bag",
    secondaryImage: "sand-bag-detail",
    isTrending: false,
    isNewArrival: false,
    cityInspiration: "Urban commuters, Mumbai Metro lines"
  },
  {
    id: "bt-07",
    name: "B-TOWN EMBROIDERED DISTRESSED CAP",
    price: 999,
    priceFormatted: "₹999",
    category: "accessories",
    subCategory: "Caps",
    gsm: "Fraying washed cotton canvas",
    fit: "Low profile adjustable",
    description: "Washed 100% heavy cotton canvas with premium distressed raw edges. Embroidered 'BRWN TOWN' wordmark in copper-orange thread on front panel, steel adjusting buckle.",
    colorName: "Mocha",
    colors: ["#5C4033", "#111111", "#F4EDE4"],
    image: "mocha-cap",
    secondaryImage: "mocha-cap-back",
    isTrending: false,
    isNewArrival: true,
    cityInspiration: "Delhi Vintage flea markets"
  }
];
