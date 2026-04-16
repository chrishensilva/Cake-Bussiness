import React from 'react';

const CategoryStrip = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { id: 'gateaux', name: 'Gateaux', icon: '🎂' },
    { id: 'birthday', name: 'Birthday', icon: '🎉' },
    { id: 'print', name: 'Print Cakes', icon: '🖨️' },
    { id: 'wedding', name: 'Wedding', icon: '💍' },
    { id: 'designed', name: 'Designed', icon: '🎨' },
    { id: 'mega', name: 'Mega Design', icon: '✨' },
    { id: 'kids', name: 'Kids Cakes', icon: '🧒' },
    { id: 'ingredients', name: 'Ingredients', icon: '🥣' },
    { id: 'tools', name: 'Baking Tools', icon: '🔧' },
  ];

  return (
    <div className="cat-strip">
      {categories.map((cat) => (
        <a
          key={cat.id}
          href={`#${cat.id}`}
          className={`cat-pill ${activeCategory === cat.id ? 'active' : ''}`}
          onClick={(e) => {
            if (cat.id !== 'ingredients' && cat.id !== 'tools') {
               onCategoryChange(cat.id);
            }
          }}
        >
          <span className="cat-icon">{cat.icon}</span>
          <span>{cat.name}</span>
        </a>
      ))}
    </div>
  );
};

export default CategoryStrip;
