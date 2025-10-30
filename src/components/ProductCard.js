import React, { useState } from "react";

export default function ProductCard({ product, addToCart }) {
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = () => {
    if (typeof addToCart === "function") {
      addToCart(product);
    }

    // Show notification
    setShowNotification(true);

    // Hide after 2 seconds
    setTimeout(() => {
      setShowNotification(false);
    }, 2000);
  };

  return (
    <>
      {/* Card */}
      <div
        className="shadow-sm"
        style={{
          borderRadius: "20px",
          background: "#fff",
          padding: "16px",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          cursor: "pointer",
          position: "relative",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.05)";
        }}
      >
        {/* Product Image */}
        <div style={{ textAlign: "center" }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "100%",
              height: "180px",
              objectFit: "contain",
              borderRadius: "12px",
            }}
          />
        </div>

        {/* Product Info */}
        <div className="mt-3">
          <h6 className="fw-bold mb-1">{product.name}</h6>
          <p className="text-muted mb-1" style={{ fontSize: "0.85rem" }}>
            {product.brand}
          </p>
          <span className="fw-bold text-dark">{product.price}</span>
        </div>

        {/* Add to Cart Button */}
        <div className="d-flex justify-content-end mt-3">
          <button
            onClick={handleAddToCart}
            className="btn btn-dark d-flex align-items-center justify-content-center"
            style={{
              borderRadius: "30px",
              padding: "0.6rem 1.2rem",
              fontSize: "clamp(0.85rem, 2vw, 1rem)",
              whiteSpace: "nowrap",
            }}
          >
            🛒
          </button>
        </div>
      </div>

      {/* Notification */}
      {showNotification && (
        <div
          style={{
            position: "fixed",
            top: "70px",
            right: "20px",
            background: "#3c3c3cff",
            color: "#fff",
            padding: "30px 40px",
            borderRadius: "8px",
            fontSize: "0.9rem",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            zIndex: 9999,
          }}
        >
          {product.name} added to cart
        </div>
      )}
    </>
  );
}
