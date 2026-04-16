import React from 'react';
import storyImg from '../assets/story.png';

const Story = () => {
  return (
    <section className="section story-section reveal">
      <div className="story-img-wrap">
        <img src={storyImg} alt="Our Workshop" />
      </div>
      <div className="story-content">
        <span className="cat-label">Our Craft & Heritage</span>
        <h2>Baked with <em>Passion</em>, Crafted with Love</h2>
        <p>Since 2013, Warm Delights has been more than just a cakery. It started as a small kitchen project driven by the
          desire to bring authentic, high-quality artisanal cakes to Sri Lanka.</p>
        <p>Today, we continue that tradition by using only the finest natural ingredients, supporting local producers,
          and ensuring every cake that leaves our workshop is a masterpiece of flavor and design.</p>
        <div className="story-stat">
          <div className="stat-item">
            <span>10k+</span>
            <label>Cakes Delivered</label>
          </div>
          <div className="stat-item">
            <span>4.9</span>
            <label>Average Rating</label>
          </div>
          <div className="stat-item">
            <span>12+</span>
            <label>Years Expertise</label>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
