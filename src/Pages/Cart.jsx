import React from "react";
import { useCart } from "./CartContext.jsx";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, total, updateQuantity, removeFromCart, clearCart } = useCart();
  if (cart.length === 0) {
    return (
      <div className="cart-empty-state">
        <h2>Your cart is empty</h2>
        <p>Add some products to get started.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1>Your Shopping Cart</h1>
        <p>{cart.length} items selected</p>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} width="100px" />

              <div className="cart-item-details">
                <h3 className="cart-title">{item.title}</h3>
                <p>${item.price.toFixed(2)} each</p>

                {/* <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div> */}
              </div>

              <div className="cart-item-actions">
                <p>${(item.price * item.quantity).toFixed(2)}</p>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button className="pay" onClick={() => { navigate("/payment") }}>Proceed to Payment</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
