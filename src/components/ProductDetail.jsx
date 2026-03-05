import { motion } from "framer-motion";
import { T, springHeavy } from "../config/site";

export default function ProductDetail({ product, onClose, onAdd }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "rgba(18,18,18,0.6)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={springHeavy}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: T.pearl,
          width: "100%",
          maxHeight: "92svh",
          borderRadius: "20px 20px 0 0",
          overflow: "auto",
          position: "relative",
        }}
      >
        {/* Handle */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "0.8rem 0 0.5rem",
            position: "sticky",
            top: 0,
            zIndex: 2,
            background: T.pearl,
          }}
        >
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 2,
              background: "rgba(18,18,18,0.15)",
            }}
          />
        </div>

        {/* Visual */}
        <div
          style={{
            height: 320,
            width: "100%",
            background: product.gradient,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            draggable={false}
            onError={(e) => {
              if (product.fallbackImage) e.currentTarget.src = product.fallbackImage;
            }}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              userSelect: "none",
              WebkitUserSelect: "none",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.06,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />
          {product.tag && (
            <span
              className="manrope"
              style={{
                position: "absolute",
                bottom: 24,
                left: 24,
                fontSize: "0.5rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: T.pearl,
                fontWeight: 700,
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(10px)",
                padding: "0.25rem 0.7rem",
                borderRadius: 2,
              }}
            >
              {product.tag}
            </span>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: "1.5rem" }}>
          <span
            className="manrope"
            style={{
              fontSize: "0.55rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: T.gold,
              fontWeight: 700,
            }}
          >
            {product.brand} · {product.gender}
          </span>

          <h2
            className="playfair"
            style={{
              fontSize: "2.2rem",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.05,
              marginTop: 6,
              letterSpacing: "-0.02em",
            }}
          >
            {product.name}
          </h2>

          <p
            className="caslon"
            style={{
              fontSize: "0.9rem",
              color: T.muted,
              fontStyle: "italic",
              lineHeight: 1.6,
              marginTop: 12,
            }}
          >
            {product.description}
          </p>

          {/* Olfactory Notes */}
          <div style={{ marginTop: 20 }}>
            <span
              className="manrope"
              style={{
                fontSize: "0.52rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: T.muted,
                fontWeight: 700,
              }}
            >
              Notas olfativas
            </span>
            <div
              style={{
                display: "flex",
                gap: 6,
                marginTop: 8,
                flexWrap: "wrap",
              }}
            >
              {product.notes.map((n, i) => (
                <span
                  key={i}
                  className="manrope"
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 500,
                    color: T.charcoalSoft,
                    background: "rgba(18,18,18,0.04)",
                    padding: "0.35rem 0.8rem",
                    borderRadius: 20,
                    border: "1px solid rgba(18,18,18,0.06)",
                  }}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>

          {/* Family */}
          <div style={{ marginTop: 16 }}>
            <span
              className="manrope"
              style={{
                fontSize: "0.52rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: T.muted,
                fontWeight: 700,
              }}
            >
              Familia olfativa
            </span>
            <p
              className="caslon"
              style={{
                fontSize: "0.85rem",
                color: T.charcoal,
                marginTop: 4,
                fontStyle: "italic",
              }}
            >
              {product.family}
            </p>
          </div>

          {/* Price + Add */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 24,
              paddingTop: 20,
              borderTop: "1px solid rgba(18,18,18,0.08)",
            }}
          >
            <div>
              <span
                className="playfair"
                style={{
                  fontSize: "2rem",
                  fontWeight: 500,
                  color: T.charcoal,
                }}
              >
                ${product.price.toLocaleString()}
              </span>
              <span
                className="manrope"
                style={{
                  fontSize: "0.65rem",
                  color: T.muted,
                  fontWeight: 400,
                  marginLeft: 4,
                }}
              >
                MXN
              </span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                onAdd(product);
                onClose();
              }}
              className="manrope"
              style={{
                background: T.charcoal,
                color: T.pearl,
                border: "none",
                padding: "0.9rem 1.8rem",
                borderRadius: 2,
                fontSize: "0.65rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Añadir a mi selección
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
