import React from 'react';

const Reviews = () => {
  const reviews = [
    { name: 'Samantha K.', sub: 'Bride · April 2025', initial: 'S', text: '"The wedding cake was breathtaking — our guests were in awe. The taste was even better than the design!"' },
    { name: 'Malini P.', sub: 'Mother · March 2025', initial: 'M', text: '"Ordered the Choco Meteor for my son\'s birthday — he absolutely loved it! Fast delivery and perfect presentation."' },
    { name: 'James O.', sub: 'Regular Customer', initial: 'J', text: '"The Regal Choco Delight is extraordinary. I\'ve placed six orders in two months — that says everything!"' },
  ];

  return (
    <section className="section section-alt">
      <div className="section-head reveal visible">
        <div>
          <span className="cat-label">Happy Customers</span>
          <h2>What Our <em>Customers</em> Say</h2>
        </div>
      </div>
      <div className="reviews-grid">
        {reviews.map((r, i) => (
          <div key={i} className="review-card reveal visible">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">{r.text}</p>
            <div className="reviewer">
              <div className="reviewer-avatar">{r.initial}</div>
              <div>
                <div className="reviewer-name">{r.name}</div>
                <div className="reviewer-sub">{r.sub}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
