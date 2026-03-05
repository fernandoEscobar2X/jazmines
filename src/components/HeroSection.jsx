import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { SITE, T } from "../config/site";

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function HeroSection({ loaded }) {
  const ref = useRef(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: none), (pointer: coarse)");
    const sync = () => setIsTouchDevice(media.matches);
    sync();
    media.addEventListener?.("change", sync);
    return () => media.removeEventListener?.("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Smooth spring for weighted scroll — less stiff to avoid jank
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  // Video dims as user scrolls (no scale to preserve quality)
  const videoDim = useTransform(smoothProgress, [0, 0.5], [0, 0.65]);

  // Text floats up with parallax
  const textY = useTransform(smoothProgress, [0, 0.8], [0, -100]);
  const textOpacity = useTransform(smoothProgress, [0, 0.4], [1, 0]);
  const effectiveVideoDim = isTouchDevice ? 0.35 : videoDim;
  const effectiveTextY = isTouchDevice ? 0 : textY;
  const effectiveTextOpacity = isTouchDevice ? 1 : textOpacity;

  return (
    <section
      ref={ref}
      style={{
        height: "100svh",
        position: "relative",
        overflow: "hidden",
        background: "#0a0908",
      }}
    >
      {/* VIDEO — no inset stretch, just cover */}
      <div
        style={{
          position: "absolute",
          inset: 0,
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
          }}
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Scroll-linked dim overlay */}
        <motion.div
          style={{
            position: "absolute",
            inset: 0,
            background: "#0a0908",
            opacity: effectiveVideoDim,
          }}
        />
      </div>

      {/* GRADIENT OVERLAY — heavy at bottom for text legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: `
            linear-gradient(
              to bottom,
              rgba(10, 9, 8, 0.45) 0%,
              rgba(10, 9, 8, 0.15) 20%,
              rgba(10, 9, 8, 0.1) 35%,
              rgba(10, 9, 8, 0.35) 50%,
              rgba(10, 9, 8, 0.7) 70%,
              rgba(10, 9, 8, 0.92) 100%
            )
          `,
        }}
      />

      {/* VIGNETTE */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 35%, rgba(10,9,8,0.45) 100%)",
        }}
      />

      {/* GRAIN */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          opacity: 0.03,
          mixBlendMode: "overlay",
          backgroundImage: GRAIN_SVG,
          pointerEvents: "none",
        }}
      />

      {/* CONTENT */}
      <motion.div
        style={{
          position: "relative",
          zIndex: 3,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 1.5rem 5rem",
          y: effectiveTextY,
          opacity: effectiveTextOpacity,
        }}
      >
        {/* Heritage eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            marginBottom: "1.2rem",
          }}
        >
          <span
            style={{ width: 32, height: 1, background: T.gold, display: "block" }}
          />
          <span
            className="manrope"
            style={{
              fontSize: "0.58rem",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: T.gold,
              fontWeight: 600,
            }}
          >
            Est. 2011 · {SITE.heritage}
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{ lineHeight: 0.9, marginBottom: "1.2rem" }}
        >
          <span
            className="manrope"
            style={{
              display: "block",
              fontSize: "clamp(1.2rem, 4vw, 1.8rem)",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              color: T.pearl,
              textShadow: "0 2px 20px rgba(0,0,0,0.5)",
            }}
          >
            La Esencia
          </span>
          <span
            className="playfair"
            style={{
              display: "block",
              fontSize: "clamp(3.5rem, 14vw, 7rem)",
              fontWeight: 400,
              fontStyle: "italic",
              color: T.pearl,
              letterSpacing: "-0.04em",
              lineHeight: 0.85,
              marginTop: "0.1em",
              textShadow: "0 4px 30px rgba(0,0,0,0.6)",
            }}
          >
            Eterna.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="caslon"
          style={{
            fontSize: "0.92rem",
            fontStyle: "italic",
            color: "rgba(245,240,232,0.6)",
            lineHeight: 1.55,
            maxWidth: 320,
            fontWeight: 400,
            textShadow: "0 1px 10px rgba(0,0,0,0.4)",
          }}
        >
          20 años asesorando en fragancias desde Acayucan, Veracruz. Tu
          perfumería de confianza, ahora a un mensaje.
        </motion.p>

        {/* CTA */}
        <motion.a
          href="#lookbook"
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.7 }}
          whileTap={{ scale: 0.96 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            marginTop: "2rem",
            background: "rgba(252,252,250,0.08)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(197,160,89,0.3)",
            color: T.pearl,
            padding: "0.9rem 2.2rem",
            borderRadius: 3,
            fontSize: "0.65rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 600,
            textDecoration: "none",
            cursor: "pointer",
            width: "fit-content",
          }}
        >
          Explorar la Colección
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.a>
      </motion.div>

      {/* BOTTOM FADE */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 140,
          background: `linear-gradient(to top, ${T.pearl}, transparent)`,
          zIndex: 4,
        }}
      />

      {/* SCROLL INDICATOR — just a minimal animated chevron, no text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 0.4 } : {}}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 5,
        }}
      >
        <motion.svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke={T.muted}
          strokeWidth="1.5"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M6 9l6 6 6-6" />
        </motion.svg>
      </motion.div>
    </section>
  );
}
