import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SITE, T, springBouncy } from "../config/site";

export default function NavBar({ cartCount, onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setIsTouchDevice(media.matches);
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: scrolled ? "0.6rem 1.2rem" : "1rem 1.2rem",
        background: scrolled
          ? isTouchDevice
            ? "rgba(252,252,250,0.96)"
            : T.glass
          : "transparent",
        backdropFilter: scrolled && !isTouchDevice ? "blur(30px) saturate(1.4)" : "none",
        WebkitBackdropFilter:
          scrolled && !isTouchDevice ? "blur(30px) saturate(1.4)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(18,18,18,0.06)"
          : "1px solid transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition:
          "padding 0.35s cubic-bezier(0.4,0,0.2,1), background 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.35s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span
          className="playfair"
          style={{
            fontSize: "1.1rem",
            fontWeight: 500,
            fontStyle: "italic",
            color: scrolled ? T.charcoal : T.pearl,
            transition: "color 0.4s",
            lineHeight: 1.1,
          }}
        >
          {SITE.name}
        </span>
        <span
          className="manrope"
          style={{
            fontSize: "0.55rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: scrolled ? T.muted : "rgba(255,255,255,0.5)",
            fontWeight: 500,
            transition: "color 0.4s",
          }}
        >
          {SITE.tagline}
        </span>
      </div>

      <button
        onClick={onCartClick}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          position: "relative",
          padding: "0.5rem",
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke={scrolled ? T.charcoal : T.pearl}
          strokeWidth="1.5"
          style={{ transition: "stroke 0.4s" }}
        >
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
        </svg>
        {cartCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={springBouncy}
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              background: T.gold,
              color: "white",
              width: 16,
              height: 16,
              borderRadius: "50%",
              fontSize: "0.55rem",
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {cartCount}
          </motion.span>
        )}
      </button>
    </nav>
  );
}
