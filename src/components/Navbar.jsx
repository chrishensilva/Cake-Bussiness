import React from 'react';

const Navbar = ({ onOpenCart, onOpenCustomModal, cartCount, wishlistCount }) => {
  return (
    <header>
      {/* UTILITY BAR */}
      <div className="utility-bar">
        <div className="util-left">
          <a href="#"><span>📍 Store Locations</span></a>
          <a href="#"><span>📞 +94 777 998 995</span></a>
        </div>
        <div className="util-right">
          <a href="#">About Us</a>
          <a href="#">Contact Us</a>
          <a href="#">Blog</a>
        </div>
      </div>

      {/* MAIN NAV */}
      <nav>
        <a href="#" className="logo">Cake Paradise<span> by Pabo</span></a>
        <div className="search-bar">
          <input type="text" placeholder="Search for cakes…" id="searchInput" />
          <button>🔍</button>
        </div>
        <div className="nav-actions">
          <button className="nav-icon-btn" onClick={onOpenCustomModal}>
            <span className="icon">🎨</span> <span className="nav-label">Custom</span>
          </button>
          <button className="nav-icon-btn" id="wishlistNav">
            <span className="icon">❤️</span> <span id="wishlistCount">{wishlistCount}</span>
          </button>
          <button className="nav-icon-btn" onClick={onOpenCart} style={{ position: 'relative' }}>
            <span className="icon">🛒</span> <span className="nav-label">Cart</span>
            <span className="cart-count" id="cartCount">{cartCount}</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
