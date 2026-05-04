import React, { useState } from "react";
import "./Cart.css";

const Cart = ({ cart, removeFromCart }) => {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handleCheckout = () => {
    setOrderPlaced(true);

    // optional: clear cart after order
    setCart([]);
  };

  return (
    <div className="cart-page">
      <h2>Cart Items</h2>

      {/* 🛒 CART EMPTY */}
      {cart.length === 0 ? (
        <p>No items in your cart</p>
      ) : (
        <div className="cart-list">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p className="cart-item-price">
                  ₹{item.price} per item
                </p>
              </div>

              <p className="cart-item-qty">Qty: {item.qty}</p>

              <p className="cart-item-total">
                ₹{item.price * item.qty}
              </p>

              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 💰 TOTAL SECTION */}
      {cart.length > 0 && (
        <div className="cart-total">
          <div>
            <p className="cart-total-label">Order Total</p>
            <h2>₹{total}</h2>
          </div>

          <button
            className="cart-checkout-btn"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>
        </div>
      )}

      {/* 🎉 POPUP */}
      {orderPlaced && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>🎉 Order Placed Successfully!</h2>
            <p>Thank you for shopping with us.</p>

            <button onClick={() => setOrderPlaced(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;