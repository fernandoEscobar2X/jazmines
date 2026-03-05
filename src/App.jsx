import { useState, useEffect, useCallback, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { SITE, T, PRODUCTS } from "./config/site";
import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import TrustStrip from "./components/TrustStrip";
import LookbookSection from "./components/LookbookSection";
import FullCatalogSection from "./components/FullCatalogSection";
import ProductDetail from "./components/ProductDetail";
import BottomSheet from "./components/BottomSheet";
import {
  ConciergeCTA,
  HeritageSection,
  Footer,
  FloatingCart,
} from "./components/Sections";

export default function App() {
  const [cart, setCart] = useState([]);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists)
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const cartTotal = useMemo(
    () => cart.reduce((s, i) => s + i.price * i.qty, 0),
    [cart]
  );
  const cartCount = useMemo(
    () => cart.reduce((s, i) => s + i.qty, 0),
    [cart]
  );

  const waUrl = useMemo(() => {
    if (!cart.length)
      return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
        "Hola, me interesa un perfume del catálogo."
      )}`;
    const lines = cart.map(
      (i) =>
        `• ${i.brand} ${i.name} x${i.qty} — $${(
          i.price * i.qty
        ).toLocaleString()} MXN`
    );
    const msg = `Hola, me gustaría solicitar:\n\n${lines.join(
      "\n"
    )}\n\nTotal: $${cartTotal.toLocaleString()} MXN\n\n¡Gracias!`;
    return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
  }, [cart, cartTotal]);

  return (
    <div style={{ background: T.pearl, minHeight: "100svh", position: "relative" }}>
      <NavBar cartCount={cartCount} onCartClick={() => setSheetOpen(true)} />
      <HeroSection loaded={heroLoaded} />
      <TrustStrip />
      <LookbookSection
        products={PRODUCTS}
        onSelect={setSelectedProduct}
        onAdd={addToCart}
      />
      <FullCatalogSection
        products={PRODUCTS}
        onAdd={addToCart}
        onSelect={setSelectedProduct}
      />
      <ConciergeCTA />
      <HeritageSection />
      <Footer />

      {/* Product Detail Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAdd={addToCart}
          />
        )}
      </AnimatePresence>

      {/* Bottom Sheet Cart */}
      <AnimatePresence>
        {sheetOpen && (
          <BottomSheet
            cart={cart}
            total={cartTotal}
            waUrl={waUrl}
            onRemove={removeFromCart}
            onClose={() => setSheetOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Floating Cart */}
      <AnimatePresence>
        {cartCount > 0 && !sheetOpen && !selectedProduct && (
          <FloatingCart
            count={cartCount}
            onClick={() => setSheetOpen(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
