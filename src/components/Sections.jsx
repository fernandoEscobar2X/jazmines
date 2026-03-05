import { motion } from "framer-motion";
import { SITE, T, springBouncy } from "../config/site";
import WhatsAppIcon from "./WhatsAppIcon";

// ═══════════════════════════════════════════
// CONCIERGE CTA (dark banner)
// ═══════════════════════════════════════════
export function ConciergeCTA() {
  return (
    <section
      style={{
        background: T.charcoal,
        padding: "4rem 1.5rem",
        textAlign: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span
          className="manrope"
          style={{
            fontSize: "0.55rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: T.gold,
            fontWeight: 700,
          }}
        >
          Servicio de asesoría
        </span>
        <h2
          className="playfair"
          style={{
            fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
            fontWeight: 400,
            color: T.pearl,
            marginTop: 10,
            lineHeight: 1.1,
          }}
        >
          ¿No sabes cuál
          <br />
          <span style={{ fontStyle: "italic" }}>elegir?</span>
        </h2>
        <p
          className="caslon"
          style={{
            fontSize: "0.88rem",
            color: "rgba(245,240,232,0.4)",
            fontStyle: "italic",
            maxWidth: 340,
            margin: "1rem auto 0",
            lineHeight: 1.5,
          }}
        >
          Cuéntanos qué buscas — la ocasión, tu estilo, tu presupuesto — y te
          recomendamos la fragancia perfecta.
        </p>
        <motion.a
          href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
            "Hola, me gustaría asesoría para elegir un perfume."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.96 }}
          className="manrope"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginTop: "2rem",
            background: T.green,
            color: "#fff",
            padding: "0.9rem 2rem",
            borderRadius: 2,
            fontSize: "0.68rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          <WhatsAppIcon size={16} />
          Pedir Asesoría Gratis
        </motion.a>
      </motion.div>
    </section>
  );
}

// ═══════════════════════════════════════════
// HERITAGE SECTION
// ═══════════════════════════════════════════
export function HeritageSection() {
  const stats = [
    { n: "20", l: "Años" },
    { n: "500+", l: "Clientes" },
    { n: "44+", l: "Fragancias" },
    { n: "100%", l: "Originales" },
  ];

  return (
    <section style={{ padding: "4rem 1.5rem" }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ maxWidth: 540, margin: "0 auto" }}
      >
        <span
          className="manrope"
          style={{
            fontSize: "0.55rem",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: T.gold,
            fontWeight: 700,
          }}
        >
          Nuestra historia
        </span>
        <h2
          className="playfair"
          style={{
            fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
            fontWeight: 400,
            lineHeight: 1.05,
            marginTop: "0.5rem",
          }}
        >
          20 años de
          <br />
          <span style={{ fontStyle: "italic" }}>pasión.</span>
        </h2>
        <p
          className="caslon"
          style={{
            fontSize: "0.92rem",
            color: T.muted,
            fontStyle: "italic",
            lineHeight: 1.7,
            marginTop: "1.2rem",
          }}
        >
          Lo que comenzó recorriendo los negocios de Acayucan con una maleta de
          perfumes se convirtió en algo más profundo: una vocación. 20 años
          de ayudar a personas a descubrir la fragancia que las identifica.
        </p>
        <p
          className="caslon"
          style={{
            fontSize: "0.92rem",
            color: T.muted,
            fontStyle: "italic",
            lineHeight: 1.7,
            marginTop: "0.8rem",
          }}
        >
          No somos una tienda más. Somos{" "}
          <strong style={{ color: T.charcoal, fontWeight: 700 }}>
            tu asesora personal de fragancias
          </strong>
          . Conocemos cada perfume, sus notas, su duración, y para quién
          funciona mejor.
        </p>

        {/* Stats grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 0,
            marginTop: "2rem",
            border: "1px solid rgba(18,18,18,0.08)",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              style={{
                padding: "1.5rem",
                textAlign: "center",
                borderRight:
                  i % 2 === 0
                    ? "1px solid rgba(18,18,18,0.08)"
                    : "none",
                borderBottom:
                  i < 2 ? "1px solid rgba(18,18,18,0.08)" : "none",
              }}
            >
              <div
                className="playfair"
                style={{ fontSize: "1.8rem", fontWeight: 400 }}
              >
                {s.n}
              </div>
              <div
                className="manrope"
                style={{
                  fontSize: "0.52rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: T.muted,
                  fontWeight: 600,
                  marginTop: 3,
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ═══════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════
export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(18,18,18,0.06)",
        padding: "2rem 1.5rem",
        textAlign: "center",
      }}
    >
      <div
        className="playfair"
        style={{
          fontSize: "1.1rem",
          fontStyle: "italic",
          fontWeight: 500,
          color: T.charcoal,
          marginBottom: 4,
        }}
      >
        {SITE.name}
      </div>
      <p
        className="manrope"
        style={{
          fontSize: "0.55rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: T.faint,
          fontWeight: 500,
        }}
      >
        {SITE.location} · {SITE.year}
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.5rem",
          marginTop: "1rem",
        }}
      >
        <a
          href="#lookbook"
          className="manrope"
          style={{
            fontSize: "0.6rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: T.muted,
            fontWeight: 600,
          }}
        >
          Catálogo
        </a>
        <a
          href={`https://wa.me/${SITE.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="manrope"
          style={{
            fontSize: "0.6rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: T.muted,
            fontWeight: 600,
          }}
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════
// FLOATING CART BUTTON
// ═══════════════════════════════════════════
export function FloatingCart({ count, onClick }) {
  return (
    <motion.button
      initial={{ scale: 0, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0, y: 20 }}
      transition={springBouncy}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      style={{
        position: "fixed",
        bottom: 24,
        right: 20,
        zIndex: 55,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: T.charcoal,
        color: T.pearl,
        border: "none",
        boxShadow: "0 8px 30px rgba(18,18,18,0.25)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke={T.pearl}
        strokeWidth="1.5"
      >
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
      </svg>
      <span
        style={{
          position: "absolute",
          top: -2,
          right: -2,
          background: T.gold,
          color: "white",
          width: 20,
          height: 20,
          borderRadius: "50%",
          fontSize: "0.6rem",
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {count}
      </span>
    </motion.button>
  );
}
