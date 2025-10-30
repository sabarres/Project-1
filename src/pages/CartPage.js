import React, { useState, useEffect } from "react";

export default function CartPage({ cart, removeFromCart, addToCart }) {
  const [lastRemoved, setLastRemoved] = useState(null);

  // Remove and store last removed item and index
  const handleRemove = (item, index) => {
    setLastRemoved({ item, index });
    removeFromCart(index);
  };

  // Undo: restore item at previous index
  const handleUndo = () => {
    if (lastRemoved) {
      addToCart(lastRemoved.item, lastRemoved.index);
      setLastRemoved(null);
    }
  };

  // Effect to auto-clear Undo after 10 seconds
  useEffect(() => {
    if (lastRemoved) {
      const timer = setTimeout(() => {
        setLastRemoved(null);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [lastRemoved]);

  // Calculate subtotal using current cart prop
  const subtotal = cart.reduce(
    (sum, item) => sum + (typeof item.price === "number" ? item.price : 0),
    0
  );

  return (
    <div className="container mt-4">
      <h3 className="mb-3">🛒 Your Cart</h3>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="list-group">
            {cart.map((item, index) => (
              <li
                key={item.id || index}
                className="list-group-item d-flex align-items-center justify-content-between"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "60px",
                    height: "60px",
                    objectFit: "contain",
                    borderRadius: "8px",
                    marginRight: "12px",
                  }}
                  onError={(e) =>
                    (e.target.src = "https://placehold.co/60x60?text=No+Image")
                  }
                />

                <div className="flex-grow-1">
                  <strong>{item.name}</strong>
                  <br />
                  <small className="text-muted">{item.brand}</small>
                </div>

                <span className="fw-bold me-3">
                  ₹
                  {typeof item.price === "number"
                    ? item.price.toFixed(2)
                    : item.price}
                </span>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleRemove(item, index)}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          {/* Subtotal */}
          <div className="mt-3 fs-5 fw-bold">
            Subtotal: ₹{subtotal.toFixed(2)}
          </div>

          {/* Undo section */}
          {lastRemoved && (
            <div className="alert alert-warning d-flex justify-content-between align-items-center mt-3">
              <span>
                Removed <strong>{lastRemoved.item.name}</strong>
              </span>
              <button
                className="btn btn-sm btn-secondary"
                onClick={handleUndo}
                aria-label={`Undo removing ${lastRemoved.item.name}`}
              >
                Undo
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
