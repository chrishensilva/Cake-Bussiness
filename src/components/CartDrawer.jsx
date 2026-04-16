import React from 'react';

const CartDrawer = ({ isOpen, onClose, cart, onRemoveItem, onCheckout, total }) => {
  return (
    <>
      <div className={`overlay-bg ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>🛒 Your Order</h3>
          <button onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--muted)' }}>✕</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <span className="empty-icon">🛒</span>
              <p>Your cart is empty.<br />Pick a cake to get started!</p>
            </div>
          ) : (
            cart.map((item, i) => (
              <div key={i} className="cart-item">
                <div className="cart-item-img">{item.emoji}</div>
                <div>
                  <div className="cart-item-name">{item.name} {item.qty > 1 ? `×${item.qty}` : ''}</div>
                  <div className="cart-item-price">Rs. {(item.price * item.qty).toLocaleString()}.00</div>
                </div>
                <button className="cart-item-remove" onClick={() => onRemoveItem(i)}>✕</button>
              </div>
            ))
          )}
        </div>
        <div className="cart-footer">
          <div className="cart-total">
            <span className="cart-total-label">Total</span>
            <span className="cart-total-val">Rs. {total.toLocaleString()}.00</span>
          </div>
          <button className="checkout-btn" onClick={onCheckout}>Proceed to Checkout →</button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
