import React from 'react';

const Features = () => {
  const feats = [
    { icon: '🧁', title: 'Artisan Baking', desc: 'Handcrafted using traditional techniques, every cake is a little masterpiece.' },
    { icon: '🌿', title: 'Natural Ingredients', desc: 'Only the finest local ingredients — no artificial colours or preservatives.' },
    { icon: '🚀', title: 'Same-Day Delivery', desc: 'Order before noon and receive your cake fresh the very same day.' },
    { icon: '🎨', title: 'Custom Designs', desc: 'We bring your dream cake vision to life — any theme, any size.' },
    { icon: '💌', title: 'Gift Packaging', desc: 'Beautiful gift boxes with handwritten cards, perfect for every occasion.' },
    { icon: '📸', title: 'Photo Approval', desc: 'See a photo of your cake before we pack and dispatch it.' },
  ];

  return (
    <section className="section">
      <div className="section-head reveal visible">
        <div>
          <span className="cat-label">Why Choose Us</span>
          <h2>Made with <em>Love</em> & Expertise</h2>
        </div>
      </div>
      <div className="features-grid">
        {feats.map((f, i) => (
          <div key={i} className="feat-card reveal visible">
            <span className="feat-icon">{f.icon}</span>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
