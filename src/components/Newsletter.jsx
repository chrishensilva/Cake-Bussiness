import React from 'react';

const Newsletter = ({ onSubscribe }) => {
  return (
    <section className="newsletter-section reveal visible">
      <div className="newsletter-content">
        <span className="cat-label" style={{ color: 'var(--pink)' }}>Sweet Treats in your Inbox</span>
        <h2>Join the Sweetest <em>Community</em></h2>
        <p>Sign up to receive exclusive offers, new cake launches, and baking tips delivered straight to your inbox.</p>
        <div className="form-wrap">
          <input type="email" placeholder="Enter your email address" />
          <button type="button" onClick={() => onSubscribe('🎉 Welcome to the club!')}>Subscribe Now</button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
