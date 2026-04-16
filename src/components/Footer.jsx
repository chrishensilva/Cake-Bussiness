import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="#" className="logo"
            style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.8rem', fontWeight: 700, textDecoration: 'none', display: 'block', marginBottom: '14px', color: 'var(--pink-mid)' }}>Cake Paradise<span> by Pabo</span></a>
          <p>Artisan cakes handcrafted with love and the finest ingredients, delivered fresh to your door across Sri
            Lanka.</p>
        </div>
        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            <li><a href="#gateaux">Gateaux Cakes</a></li>
            <li><a href="#birthday">Birthday Cakes</a></li>
            <li><a href="#designed">Designed Cakes</a></li>
            <li><a href="#mega">Mega Designed</a></li>
            <li><a href="#kids">Kids Cakes</a></li>
            <li><a href="#print">Print Cakes</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Store Locations</a></li>
            <li><a href="#">Delivery Info</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">WhatsApp Us</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Refund Policy</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Cake Paradise by Pabo · All Rights Reserved</p>
        <div className="social-links">
          <a href="#">📘</a>
          <a href="#">📸</a>
          <a href="#">📌</a>
          <a href="#">🎵</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
