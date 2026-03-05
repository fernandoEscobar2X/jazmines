import { motion } from "framer-motion";
import { T } from "../config/site";

const items = [
  { num: "20", label: "Años" },
  { num: "44+", label: "Fragancias" },
  { num: "100%", label: "Originales" },
  { num: "♡", label: "Entrega local" },
];

export default function TrustStrip() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        padding: "2rem 1rem",
        borderBottom: "1px solid rgba(18,18,18,0.06)",
        flexWrap: "wrap",
      }}
    >
      {items.map((it, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          style={{ textAlign: "center", minWidth: 60 }}
        >
          <div
            className="playfair"
            style={{ fontSize: "1.6rem", fontWeight: 500, color: T.charcoal }}
          >
            {it.num}
          </div>
          <div
            className="manrope"
            style={{
              fontSize: "0.55rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: T.muted,
              fontWeight: 600,
              marginTop: 2,
            }}
          >
            {it.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
