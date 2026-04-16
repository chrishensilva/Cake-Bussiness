import React from 'react';

const Hero = ({ onOpenCustomModal }) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-eyebrow">🌸 Handcrafted Since 2013</div>
        <h1>Sri Lanka's Finest<br /><em>Artisan Cakes</em><br />Delivered Fresh</h1>
        <p>From elegant gateaux to whimsical designed cakes — every creation is baked with love and delivered to your
          door.</p>
        <div className="hero-ctas">
          <a href="#gateaux" className="btn-main">Shop Cakes 🎂</a>
          <button className="btn-outline" onClick={onOpenCustomModal}>Custom Order</button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-cake-wrap">
          <div className="hero-cake-bg"></div>
          <div className="hero-cake-emoji">🎂</div>
          <div className="hero-badge hb1">⭐ 4.9 Rated</div>
          <div className="hero-badge hb2">🍓 Fresh Daily</div>
          <div className="hero-badge hb3">🚚 Fast Delivery</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
