import React from 'react';

const ProductCard = ({ product, onAddToCart, onToggleWishlist, isWishlisted }) => {
  const { name, cat, weight, price, emoji, bg, badge } = product;
  const id = name.replace(/\s+/g, '-').toLowerCase();

  return (
    <div className="product-card">
      <div className={`product-img ${bg}`}>
        {badge && (
          <span className={`product-badge badge-${badge}`}>
            {badge === 'new' ? 'New' : badge === 'sale' ? 'Sale' : 'Hot'}
          </span>
        )}
        {emoji}
        <button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`} 
          onClick={() => onToggleWishlist(id, name)}
        >
          {isWishlisted ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="product-info">
        <div className="product-cat">{cat}</div>
        <div className="product-name">{name}</div>
        <div className="product-weight">{weight}</div>
        <div className="product-footer">
          <div className="product-price">Rs. {price.toLocaleString()}.00</div>
          <button className="choose-btn" onClick={() => onAddToCart(name, emoji, price)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
