import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Navbar 
} from "./components/Navbar";
import { 
  Hero 
} from "./components/Hero";
import { 
  CategoryGrid 
} from "./components/CategoryGrid";
import { 
  ProductCard 
} from "./components/ProductCard";
import { 
  SpecsPanel 
} from "./components/SpecsPanel";
import { 
  DropCountdown 
} from "./components/DropCountdown";
import { 
  CommunityFits 
} from "./components/CommunityFits";
import { 
  Footer 
} from "./components/Footer";
import { 
  ProductDetailsModal 
} from "./components/ProductDetailsModal";
import { 
  CartDrawer, 
  CartItem 
} from "./components/CartDrawer";
import { 
  PRODUCTS, 
  RECOMMENDED_TAGLINES, 
  Product 
} from "./data/streetwearData";
import { 
  Flame, 
  Layers, 
  Cpu, 
  Sparkles, 
  ChevronRight, 
  Sliders, 
  FileText 
} from "lucide-react";

export default function App() {
  // Navigation & Design Specs toggle overlay
  const [showSpecs, setShowSpecs] = useState(false);
  
  // E-commerce states
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Filtering
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  
  // Tagline selection state
  const [activeTaglineIdx, setActiveTaglineIdx] = useState(0);

  // References for scrolling
  const specsRef = useRef<HTMLDivElement>(null);
  const collectionsRef = useRef<HTMLDivElement>(null);

  // Auto scroll to specs when toggled on
  useEffect(() => {
    if (showSpecs && specsRef.current) {
      specsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [showSpecs]);

  const handleAddToCart = (product: Product, selectedColor: string, selectedSize: string) => {
    setSelectedProduct(null); // Close modal if open
    setCartItems((prevItems) => {
      // Check if existing item exists with same size & color
      const existingIdx = prevItems.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

      if (existingIdx > -1) {
        const newItems = [...prevItems];
        newItems[existingIdx].quantity += 1;
        return newItems;
      } else {
        return [...prevItems, { product, selectedColor, selectedSize, quantity: 1 }];
      }
    });
    // Open the cart drawer automatically to verify shopping
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, color: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId, color, size);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string, color: string, size: string) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      )
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleShopClick = () => {
    if (collectionsRef.current) {
      collectionsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Filter products based on filtered category selection
  const filteredProducts = activeCategory
    ? PRODUCTS.filter((p) => p.category === activeCategory)
    : PRODUCTS;

  // Total items in cart counter
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F4EDE4] text-[#111111] font-sans antialiased selection:bg-[#B76E4A] selection:text-[#F4EDE4]">
      
      {/* 1. Header Navigation Bar */}
      <Navbar
        onToggleSpecs={() => setShowSpecs(!showSpecs)}
        showSpecs={showSpecs}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* 2. Full-Screen Cinematic Hero Section */}
      <Hero
        onShopClick={handleShopClick}
        onNewDropClick={() => {
          const timerSection = document.getElementById("limited-timer");
          if (timerSection) {
            timerSection.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }}
        activeTagline={RECOMMENDED_TAGLINES[activeTaglineIdx]}
        onSelectTagline={(idx) => setActiveTaglineIdx(idx)}
        taglines={RECOMMENDED_TAGLINES}
      />

      {/* 3. Main Brand Container Body (Sand off-white with radial golden gradients as suggested) */}
      <main 
        className="w-full py-16 px-6 md:px-12 max-w-7xl mx-auto space-y-16"
        style={{
          background: "radial-gradient(circle at 20% 20%, rgba(183,110,74,0.12), transparent 30%), linear-gradient(180deg, #F4EDE4 0%, #E8D8C8 100%)"
        }}
      >
        
        {/* Toggleable design specs station (Fades in dynamically) */}
        <AnimatePresence>
          {showSpecs && (
            <motion.div
              ref={specsRef}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden scroll-mt-24"
            >
              <SpecsPanel />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4. Limited Release Drops Section (Deep brown espresso overlay) */}
        <section id="limited-timer" className="scroll-mt-24">
          <DropCountdown />
        </section>

        {/* 5. Explore Collection Sections */}
        <section ref={collectionsRef} id="categories" className="space-y-8 scroll-mt-24">
          
          {/* Section heading header */}
          <div className="border-b border-black/10 pb-4 text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[#B76E4A] text-xs tracking-[0.25em] font-bold block uppercase">
                STREET ARCHIVES RELEASE // 2026
              </span>
              <h3 className="font-display font-black text-3.5xl sm:text-5xl uppercase leading-none tracking-tight">
                ACTIVE HEAVY CATS
              </h3>
              <p className="text-xs text-black/50 font-mono">
                ENGINEERED WITH BOX-STRUCTURE SHAPE RETENTION AND LOCAL COCOS CITIZEN PRINTS
              </p>
            </div>
            
            {/* Show category label detail */}
            <div className="hidden sm:flex items-center gap-2 bg-[#2C1810] text-[#F4EDE4] text-xs font-mono px-3.5 py-1.5 rounded-full shadow border border-[#B76E4A]/30">
              <Cpu size={12} className="text-[#C9A46A]" />
              <span className="uppercase tracking-widest font-semibold text-[10px]">
                {activeCategory ? `ACTIVE: ${activeCategory}` : "ALL COLLECTION TILES LOADED"}
              </span>
            </div>
          </div>

          {/* Category back-lit grid */}
          <CategoryGrid
            onSelectCategory={(catId) => setActiveCategory(catId)}
            activeCategory={activeCategory}
          />

          {/* Active Product Cards display Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((p) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  key={p.id}
                >
                  <ProductCard
                    product={p}
                    onAddToCart={handleAddToCart}
                    onViewDetails={(prod) => setSelectedProduct(prod)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </section>

        {/* 6. Community Reels, Stories & Diaries */}
        <section className="border-t border-black/5 pt-12">
          <CommunityFits />
        </section>

      </main>

      {/* 7. Footer Credits Block */}
      <Footer />

      {/* 8. Overlay drawers and Detail dialogue modals */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailsModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
