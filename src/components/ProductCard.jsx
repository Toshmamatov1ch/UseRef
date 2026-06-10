import React from "react";

const ProductCard = ({ product }) => {
  let {
    image,
    title,
    content,
    desc,
    rate,
    origin,
    description,
    price,
    available,
  } = product;
  return (
    <div style={styles.card}>
      <img src={image} alt={title} style={styles.image} />

      <div style={styles.content}>
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.desc}>{description}</p>

        <div style={styles.row}>
          <span style={styles.price}>{price.toLocaleString()} so'm</span>

          <span style={styles.rate}>⭐ {rate}</span>
        </div>

        <p style={styles.origin}>📍 {origin}</p>

        <button
          style={{
            ...styles.button,
            background: available ? "#22c55e" : "#ef4444",
          }}
        >
          {available ? "Bor" : "Tugagan"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    width: 260,
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    overflow: "hidden",
    fontFamily: "Arial",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  image: {
    width: "100%",
    height: 180,
    objectFit: "cover",
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    margin: "0 0 6px 0",
  },
  desc: {
    fontSize: 13,
    color: "#6b7280",
    marginBottom: 10,
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  price: {
    fontWeight: "bold",
    color: "#111827",
  },
  rate: {
    fontSize: 14,
    color: "#f59e0b",
  },
  origin: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 10,
  },
  button: {
    width: "100%",
    padding: "8px 0",
    border: "none",
    borderRadius: 8,
    color: "white",
    cursor: "pointer",
  },
};

export default ProductCard;
