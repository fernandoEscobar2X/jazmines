import { motion } from "framer-motion";
import { T, springHeavy } from "../config/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function BottomSheet({ cart, total, waUrl, onRemove, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 70,
        background: "rgba(18,18,18,0.4)",
      }}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={springHeavy}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 100) onClose();
        }}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: T.glass,
          backdropFilter: "blur(40px) saturate(1.5)",
          WebkitBackdropFilter: "blur(40px) saturate(1.5)",
          borderRadius: "20px 20px 0 0",
          maxHeight: "80svh",
          overflow: "auto",
          border: "1px solid rgba(18,18,18,0.06)",
          borderBottom: "none",
        }}
      >
        {/* Handle */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "0.8rem 0 0.3rem",
            position: "sticky",
            top: 0,
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 2,
              background: "rgba(18,18,18,0.2)",
            }}
          />
        </div>

        <div style={{ padding: "0.5rem 1.5rem 2rem" }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.2rem",
            }}
          >
            <h3
              className="playfair"
              style={{
                fontSize: "1.4rem",
                fontWeight: 500,
                fontStyle: "italic",
              }}
            >
              Tu Selección
            </h3>
            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "1.2rem",
                color: T.muted,
                padding: "0.3rem",
              }}
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <p
              className="caslon"
              style={{
                fontSize: "0.9rem",
                color: T.muted,
                fontStyle: "italic",
                textAlign: "center",
                padding: "2rem 0",
              }}
            >
              Aún no has seleccionado fragancias.
            </p>
          ) : (
            <>
              {/* Cart items */}
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.8rem 0",
                    borderBottom: "1px solid rgba(18,18,18,0.06)",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <span
                      className="manrope"
                      style={{
                        fontSize: "0.5rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: T.muted,
                        fontWeight: 600,
                      }}
                    >
                      {item.brand}
                    </span>
                    <div
                      className="playfair"
                      style={{ fontSize: "1rem", fontWeight: 400, marginTop: 2 }}
                    >
                      {item.name}{" "}
                      <span
                        className="manrope"
                        style={{
                          fontSize: "0.65rem",
                          color: T.muted,
                          fontWeight: 400,
                        }}
                      >
                        ×{item.qty}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <span
                      className="playfair"
                      style={{ fontSize: "0.95rem", fontWeight: 500 }}
                    >
                      ${(item.price * item.qty).toLocaleString()}
                    </span>
                    <button
                      onClick={() => onRemove(item.id)}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: T.faint,
                        fontSize: "0.8rem",
                        padding: 4,
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}

              {/* Total */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "1.2rem 0 0.5rem",
                }}
              >
                <span
                  className="manrope"
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: T.muted,
                    fontWeight: 700,
                  }}
                >
                  Total
                </span>
                <span
                  className="playfair"
                  style={{ fontSize: "1.6rem", fontWeight: 600 }}
                >
                  ${total.toLocaleString()}{" "}
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 300,
                      color: T.muted,
                    }}
                  >
                    MXN
                  </span>
                </span>
              </div>

              {/* WhatsApp CTA */}
              <motion.a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="manrope"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  width: "100%",
                  marginTop: "1rem",
                  background: T.green,
                  color: "#fff",
                  padding: "1.1rem",
                  borderRadius: 4,
                  fontSize: "0.72rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  textDecoration: "none",
                  cursor: "pointer",
                  border: "none",
                }}
              >
                <WhatsAppIcon size={20} />
                Solicitar Pedido por WhatsApp
              </motion.a>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
