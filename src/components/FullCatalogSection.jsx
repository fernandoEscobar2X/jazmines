import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { T } from "../config/site";

const filters = [
  { key: "all", label: "Todos" },
  { key: "hombre", label: "Hombre" },
  { key: "mujer", label: "Mujer" },
  { key: "unisex", label: "Unisex" },
];

export default function FullCatalogSection({ products, onAdd, onSelect }) {
  const [filter, setFilter] = useState("all");
  const filtered =
    filter === "all"
      ? products
      : products.filter((p) => p.gender.toLowerCase() === filter);

  return (
    <section style={{ padding: "3rem 1.5rem 4rem" }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span
          className="manrope"
          style={{
            fontSize: "0.58rem",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: T.gold,
            fontWeight: 700,
          }}
        >
          Colección completa
        </span>
        <h2
          className="playfair"
          style={{
            fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
            fontWeight: 400,
            lineHeight: 1.05,
            marginTop: "0.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          Catálogo
        </h2>
      </motion.div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: 6,
          marginTop: "1.5rem",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
        }}
      >
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className="manrope"
            style={{
              padding: "0.4rem 1.1rem",
              border: `1px solid ${
                filter === f.key ? T.charcoal : "rgba(18,18,18,0.12)"
              }`,
              background: filter === f.key ? T.charcoal : "transparent",
              color: filter === f.key ? T.pearl : T.muted,
              fontSize: "0.62rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 600,
              cursor: "pointer",
              borderRadius: 2,
              transition: "all 0.25s",
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Product List */}
      <div style={{ borderTop: "1px solid rgba(18,18,18,0.08)" }}>
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ delay: i * 0.02, duration: 0.3 }}
              onClick={() => onSelect(p)}
              style={{
                display: "grid",
                gridTemplateColumns: "3.2rem 1fr auto",
                alignItems: "center",
                gap: "1rem",
                padding: "1rem 0",
                borderBottom: "1px solid rgba(18,18,18,0.06)",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  overflow: "hidden",
                  position: "relative",
                  border: "1px solid rgba(18,18,18,0.08)",
                  background: p.gradient,
                }}
              >
                <img
                  src={p.image}
                  alt={`${p.brand} ${p.name}`}
                  loading="lazy"
                  draggable={false}
                  onError={(e) => {
                    if (p.fallbackImage) e.currentTarget.src = p.fallbackImage;
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    userSelect: "none",
                    WebkitUserSelect: "none",
                  }}
                />
                <span
                  className="manrope"
                  style={{
                    position: "absolute",
                    top: 4,
                    left: 4,
                    fontSize: "0.45rem",
                    letterSpacing: "0.08em",
                    color: "rgba(255,255,255,0.8)",
                    background: "rgba(18,18,18,0.35)",
                    padding: "0.05rem 0.2rem",
                    borderRadius: 2,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div>
                <span
                  className="manrope"
                  style={{
                    fontSize: "0.52rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: T.muted,
                    fontWeight: 600,
                  }}
                >
                  {p.brand}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginTop: 2,
                  }}
                >
                  <span
                    className="playfair"
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 400,
                      color: T.charcoal,
                    }}
                  >
                    {p.name}
                  </span>
                  {p.tag && (
                    <span
                      className="manrope"
                      style={{
                        fontSize: "0.45rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: T.gold,
                        fontWeight: 700,
                        border: `1px solid ${T.gold}`,
                        padding: "0.1rem 0.4rem",
                        borderRadius: 1,
                      }}
                    >
                      {p.tag}
                    </span>
                  )}
                </div>
              </div>

              <div
                style={{ display: "flex", alignItems: "center", gap: 12 }}
              >
                <span
                  className="playfair"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: T.charcoalSoft,
                  }}
                >
                  ${p.price.toLocaleString()}
                </span>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onAdd(p);
                  }}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    border: "1px solid rgba(18,18,18,0.12)",
                    background: "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    color: T.muted,
                  }}
                >
                  +
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
