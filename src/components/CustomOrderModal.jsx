import React from 'react';

const CustomOrderModal = ({ isOpen, onClose, onSubmit }) => {
  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="close-modal" onClick={onClose}>✕</button>
        <h2>Custom Cake Order 🎂</h2>
        <p>Tell us about your dream cake and we'll bring it to life!</p>
        <div className="modal-form">
          <div className="modal-row">
            <div><label>Your Name</label><input type="text" placeholder="Jane Smith" /></div>
            <div><label>Phone / WhatsApp</label><input type="tel" placeholder="+94 777 123 456" /></div>
          </div>
          <div><label>Email Address</label><input type="email" placeholder="jane@example.com" /></div>
          <div className="modal-row">
            <div>
              <label>Cake Type</label>
              <select>
                <option>Gateaux Cake</option>
                <option>Birthday Cake</option>
                <option>Wedding Cake</option>
                <option>Designed Cake</option>
                <option>Mega Designed Cake</option>
                <option>Print Cake</option>
              </select>
            </div>
            <div>
              <label>Serves</label>
              <select>
                <option>10–15 people</option>
                <option>15–25 people</option>
                <option>25–40 people</option>
                <option>40–60 people</option>
                <option>60+ people</option>
              </select>
            </div>
          </div>
          <div><label>Delivery Date</label><input type="date" min={new Date(Date.now() + 86400000).toISOString().split('T')[0]} defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]} /></div>
          <div><label>Special Design / Inscription</label><textarea
            placeholder="Describe your dream cake design or message…"></textarea></div>
          <button className="btn-main" style={{ width: '100%', justifyContent: 'center' }} onClick={onSubmit}>Place My Order
            🎂</button>
        </div>
      </div>
    </div>
  );
};

export default CustomOrderModal;
