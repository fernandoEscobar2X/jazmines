import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { T, springHeavy, springSnappy } from "../config/site";

const CARD_W = 260;
const GAP = 16;

export default function LookbookSection({ products, onSelect, onAdd }) {
  const featured = products.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState(0);
  const x = useMotionValue(0);

  const handleDragEnd = (_, info) => {
    const threshold = 50;
    let newIndex = activeIndex;
    if (info.offset.x < -threshold)
      newIndex = Math.min(activeIndex + 1, featured.length - 1);
    else if (info.offset.x > threshold)
      newIndex = Math.max(activeIndex - 1, 0);
    setActiveIndex(newIndex);
    animate(x, -(newIndex * (CARD_W + GAP)), springHeavy);
  };

  useEffect(() => {
    animate(x, -(activeIndex * (CARD_W + GAP)), springHeavy);
  }, [activeIndex]);

  return (
    <section
      id="lookbook"
      style={{ padding: "3.5rem 0 3rem", overflow: "hidden" }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        style={{ padding: "0 1.5rem", marginBottom: "2rem" }}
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
          Selección curada
        </span>
        <h2
          className="playfair"
          style={{
            fontSize: "clamp(2rem, 6vw, 2.8rem)",
            fontWeight: 400,
            lineHeight: 1.05,
            marginTop: "0.5rem",
            letterSpacing: "-0.02em",
          }}
        >
          Los Que No
          <br />
          <span style={{ fontStyle: "italic" }}>Puedes Dejar Pasar</span>
        </h2>
      </motion.div>

      {/* Carousel */}
      <div
        style={{
          position: "relative",
          paddingLeft: `calc(50vw - ${CARD_W / 2}px)`,
          paddingRight: `calc(50vw - ${CARD_W / 2}px)`,
          touchAction: "pan-y",
        }}
      >
        <motion.div
          drag="x"
          dragConstraints={{
            left: -((featured.length - 1) * (CARD_W + GAP)) - 50,
            right: 50,
          }}
          dragElastic={0.12}
          onDragEnd={handleDragEnd}
          style={{
            display: "flex",
            gap: GAP,
            x,
            cursor: "grab",
          }}
        >
          {featured.map((p, i) => (
            <LookbookCard
              key={p.id}
              product={p}
              isActive={i === activeIndex}
              onTap={() => onSelect(p)}
              onAdd={() => onAdd(p)}
            />
          ))}
        </motion.div>
      </div>

      {/* Dots */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 6,
          marginTop: "1.5rem",
        }}
      >
        {featured.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setActiveIndex(i)}
            animate={{
              width: i === activeIndex ? 24 : 6,
              background: i === activeIndex ? T.charcoal : T.faint,
            }}
            transition={springSnappy}
            style={{
              height: 6,
              borderRadius: 3,
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          />
        ))}
      </div>
    </section>
  );
}

function LookbookCard({ product, isActive, onTap, onAdd }) {
  return (
    <motion.div
      animate={{
        scale: isActive ? 1 : 0.88,
        opacity: isActive ? 1 : 0.4,
      }}
      transition={springHeavy}
      onClick={onTap}
      style={{
        minWidth: CARD_W,
        width: CARD_W,
        height: 400,
        borderRadius: 8,
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        cursor: "pointer",
      }}
    >
      {/* Gradient bg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: product.gradient,
        }}
      />

      {/* Product image */}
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

      {/* Grain texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.06,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Tag */}
      {product.tag && (
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            zIndex: 2,
            background: "rgba(252,252,250,0.15)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            padding: "0.25rem 0.7rem",
            borderRadius: 2,
          }}
        >
          <span
            className="manrope"
            style={{
              fontSize: "0.5rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: T.pearl,
              fontWeight: 700,
            }}
          >
            {product.tag}
          </span>
        </div>
      )}

      {/* Content at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "3rem 1.2rem 1.4rem",
          background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
          zIndex: 2,
        }}
      >
        <span
          className="manrope"
          style={{
            fontSize: "0.5rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
            fontWeight: 600,
          }}
        >
          {product.brand}
        </span>
        <h3
          className="playfair"
          style={{
            fontSize: "1.6rem",
            fontWeight: 400,
            color: T.pearl,
            lineHeight: 1.1,
            marginTop: 4,
            fontStyle: "italic",
          }}
        >
          {product.name}
        </h3>
        <p
          className="manrope"
          style={{
            fontSize: "0.7rem",
            color: "rgba(255,255,255,0.45)",
            marginTop: 6,
            fontWeight: 300,
          }}
        >
          {product.family}
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 12,
          }}
        >
          <span
            className="playfair"
            style={{ fontSize: "1.3rem", fontWeight: 500, color: T.pearl }}
          >
            ${product.price.toLocaleString()}
            <span
              style={{
                fontSize: "0.65rem",
                fontWeight: 300,
                color: "rgba(255,255,255,0.4)",
              }}
            >
              {" "}
              MXN
            </span>
          </span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onAdd();
            }}
            style={{
              background: "rgba(252,252,250,0.15)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: T.pearl,
              width: 36,
              height: 36,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1.1rem",
            }}
          >
            +
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
