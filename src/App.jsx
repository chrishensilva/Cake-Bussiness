import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryStrip from './components/CategoryStrip';
import ProductCard from './components/ProductCard';
import Story from './components/Story';
import Features from './components/Features';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CustomOrderModal from './components/CustomOrderModal';
import Newsletter from './components/Newsletter';
import { gateauxData, birthdayData, designedData, megaData, kidsData, printData } from './data';

const TickerStrip = () => {
  const items = [
    "🚚 Free Delivery From Rs. 5,000 on Selected Areas",
    "💳 Safe Payment With Any Bank Card",
    "🏷️ Low Prices Than Other Stores",
    "📞 24/7 Support Always Here for You",
    "🎨 Custom Cakes Made to Order",
    "🎂 Fresh Baked Daily — Order Before Noon"
  ];

  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {items.concat(items).map((item, i) => (
          <div key={i} className="ticker-item">{item}</div>
        ))}
      </div>
    </div>
  );
};

const TrustBar = () => (
  <div className="trust-bar">
    <div className="trust-item"><span className="trust-icon">🏷️</span> Low Prices Guaranteed</div>
    <div className="trust-item"><span className="trust-icon">🚚</span> Free Delivery from Rs. 5,000</div>
    <div className="trust-item"><span className="trust-icon">🥗</span> Fresh Natural Ingredients</div>
    <div className="trust-item"><span className="trust-icon">💳</span> Secure Bank Card Payment</div>
    <div className="trust-item"><span className="trust-icon">📞</span> 24/7 Customer Support</div>
  </div>
);

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [activeCategory, setActiveCategory] = useState('gateaux');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    
    return () => observer.disconnect();
  }, []);


  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2600);
  };

  const addToCart = (name, emoji, price) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === name);
      if (existing) {
        return prev.map(i => i.name === name ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { name, emoji, price, qty: 1 }];
    });
    showToast(`🛒 "${name}" added to cart!`);
  };

  const removeFromCart = (idx) => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  const toggleWishlist = (id, name) => {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        showToast(`Removed from Wishlist`);
      } else {
        next.add(id);
        showToast(`❤️ Added to Wishlist!`);
      }
      return next;
    });
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="app">
      <Navbar 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenCustomModal={() => setIsCustomModalOpen(true)} 
        cartCount={cartCount}
        wishlistCount={wishlist.size}
      />
      
      <CategoryStrip 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />

      <TickerStrip />

      <main>
        <Hero onOpenCustomModal={() => setIsCustomModalOpen(true)} />
        <TrustBar />

        {/* HOW IT WORKS */}
        <section className="section how-it-works">
          <div className="section-head reveal" style={{ justifyContent: 'center', textAlign: 'center' }}>
            <div>
              <span className="cat-label">Order Journey</span>
              <h2>Your Cake in <em>3 Easy Steps</em></h2>
            </div>
          </div>
          <div className="how-grid reveal">
            <div className="how-step">
              <div className="step-num">1</div>
              <span className="step-icon">🧁</span>
              <h4>Pick Your Base</h4>
              <p>Explore our premium collections of gateaux, designed, or custom cakes that suit your taste and occasion.</p>
            </div>
            <div className="how-step">
              <div className="step-num">2</div>
              <span className="step-icon">🎨</span>
              <h4>Personalize</h4>
              <p>Add a dedicated message, choose specific colors, or request a completely unique design via our custom form.</p>
            </div>
            <div className="how-step">
              <div className="step-num">3</div>
              <span className="step-icon">🚚</span>
              <h4>Delivered Fresh</h4>
              <p>We bake your cake with love and deliver it straight to your doorstep in Sri Lanka, fresh and ready to enjoy.</p>
            </div>
          </div>
        </section>

        {/* PRODUCTS SECTIONS */}
        <section className="section" id="gateaux">
          <div className="section-head reveal">
            <div>
              <span className="cat-label">Premium Collection</span>
              <h2><em>Gateaux</em> Cakes</h2>
            </div>
            <a href="#" className="view-all">All Products →</a>
          </div>
          <div className="products-grid reveal">
            {gateauxData.map((cake, i) => (
              <ProductCard 
                key={i} 
                product={cake} 
                onAddToCart={addToCart} 
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlist.has(cake.name.replace(/\s+/g, '-').toLowerCase())}
              />
            ))}
          </div>

          <div className="discount-highlight reveal" style={{ marginTop: '32px' }}>
            <div className="disc-badge">−4%<br /><span style={{ fontSize: '0.9rem' }}>OFF</span></div>
            <div className="disc-info">
              <h3>Weekly Special Discount</h3>
              <p>Limited time offer — grab your favourite before it's gone!</p>
            </div>
            <div className="disc-card">
              <div className="disc-card-img">🍑</div>
              <div className="disc-card-info">
                <div className="name">Peach Cherry Drip</div>
                <div className="prices">
                  <span className="old">Rs. 5,000</span>
                  <span className="new">Rs. 4,800</span>
                </div>
                <button className="disc-shop" onClick={() => addToCart('Peach Cherry Drip', '🍑', 4800)}>Choose Weight</button>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="birthday">
          <div className="section-head reveal">
            <div>
              <span className="cat-label">Celebrate in Style</span>
              <h2><em>Birthday</em> Cakes</h2>
            </div>
            <a href="#" className="view-all">All Products →</a>
          </div>
          <div className="promo-banner reveal">
            <div className="promo-text">
              <h3>Make Their Day Unforgettable</h3>
              <p>Custom birthday cakes designed just for them — with your message, your colours, your vision.</p>
            </div>
            <button className="btn-main" onClick={() => setIsCustomModalOpen(true)}>Order Custom →</button>
          </div>
          <div className="products-grid reveal">
            {birthdayData.map((cake, i) => (
              <ProductCard 
                key={i} 
                product={cake} 
                onAddToCart={addToCart} 
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlist.has(cake.name.replace(/\s+/g, '-').toLowerCase())}
              />
            ))}
          </div>
        </section>

        <section className="section" id="designed">
          <div className="section-head reveal">
            <div>
              <span className="cat-label">Artistic Creations</span>
              <h2><em>Designed</em> Cakes</h2>
            </div>
            <a href="#" className="view-all">All Products →</a>
          </div>
          <div className="products-grid reveal">
            {designedData.map((cake, i) => (
              <ProductCard 
                key={i} 
                product={cake} 
                onAddToCart={addToCart} 
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlist.has(cake.name.replace(/\s+/g, '-').toLowerCase())}
              />
            ))}
          </div>
        </section>

        <section className="section section-alt" id="mega">
          <div className="section-head reveal">
            <div>
              <span className="cat-label">Go Big or Go Home</span>
              <h2><em>Mega</em> Designed Cakes</h2>
            </div>
            <a href="#" className="view-all">All Products →</a>
          </div>
          <div className="products-grid reveal">
            {megaData.map((cake, i) => (
              <ProductCard 
                key={i} 
                product={cake} 
                onAddToCart={addToCart} 
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlist.has(cake.name.replace(/\s+/g, '-').toLowerCase())}
              />
            ))}
          </div>
        </section>

        <section className="section" id="kids">
          <div className="section-head reveal">
            <div>
              <span className="cat-label">Little Ones' Favourites</span>
              <h2>Cake <em>for Kids</em></h2>
            </div>
            <a href="#" className="view-all">All Products →</a>
          </div>
          <div className="products-grid reveal">
            {kidsData.map((cake, i) => (
              <ProductCard 
                key={i} 
                product={cake} 
                onAddToCart={addToCart} 
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlist.has(cake.name.replace(/\s+/g, '-').toLowerCase())}
              />
            ))}
          </div>
        </section>

        <section className="section section-alt" id="print">
          <div className="section-head reveal">
            <div>
              <span className="cat-label">Photo-Perfect</span>
              <h2><em>Printed</em> Cakes</h2>
            </div>
            <a href="#" className="view-all">All Products →</a>
          </div>
          <div className="products-grid reveal">
            {printData.map((cake, i) => (
              <ProductCard 
                key={i} 
                product={cake} 
                onAddToCart={addToCart} 
                onToggleWishlist={toggleWishlist}
                isWishlisted={wishlist.has(cake.name.replace(/\s+/g, '-').toLowerCase())}
              />
            ))}
          </div>
        </section>

        <Story />
        <Features />
        <Reviews />
        <Newsletter onSubscribe={showToast} />
      </main>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
           if (cart.length === 0) { showToast('Your cart is empty!'); return; }
           showToast(`🎉 Order placed! Total: Rs. ${cartTotal.toLocaleString()}`);
           setCart([]);
           setIsCartOpen(false);
        }}
        total={cartTotal}
      />

      <CustomOrderModal 
        isOpen={isCustomModalOpen} 
        onClose={() => setIsCustomModalOpen(false)} 
        onSubmit={() => {
          showToast('🎂 Order request received! We`ll contact you soon.');
          setIsCustomModalOpen(false);
        }}
      />

      <div className={`toast ${toastMsg ? 'show' : ''}`}>{toastMsg}</div>
    </div>
  );
}

export default App;
