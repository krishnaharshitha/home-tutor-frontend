import React, { useState } from 'react';
import '../styles/whatsappWidget.css';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = '9652160539'; // Replace with your WhatsApp number
  const message = encodeURIComponent('Hi, I have a question about Home Tutor Finder.');
  
  const toggleWidget = () => {
    setIsOpen(!isOpen);
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="whatsapp-widget">
      {/* Floating WhatsApp icon */}
      <button 
        className={`whatsapp-bubble ${isOpen ? 'active' : ''}`} 
        onClick={toggleWidget}
        aria-label="Toggle WhatsApp chat"
      >
        <i className="whatsapp-icon"></i>
      </button>

      {/* Chat popup */}
      <div className={`whatsapp-popup ${isOpen ? 'open' : ''}`}>
        <div className="popup-header">
          <div className="header-content">
            <img 
              src="data:image/svg+xml,%3Csvg width='256' height='256' viewBox='0 0 256 256' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='256' height='256' rx='128' fill='%230066CC'/%3E%3Cpath d='M92.5 164V100H104.375L134.062 151.5H135.312V100H147.5V164H135.625L105.938 112.5H104.688V164H92.5Z' fill='white'/%3E%3C/svg%3E" 
              alt="Home Tutor Finder" 
              className="popup-logo"
            />
            <div className="header-text">
              <h3>Home Tutor Finder</h3>
              <p>Typically replies within minutes</p>
            </div>
            <button 
              className="popup-close" 
              onClick={toggleWidget}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>
        </div>

        <div className="popup-body">
          <div className="message-bubble">
            Any questions related to About?
          </div>
        </div>

        <div className="popup-footer">
          <button 
            className="whatsapp-button" 
            onClick={handleWhatsAppClick}
          >
            <i className="whatsapp-icon"></i>
            WhatsApp Us
          </button>
        </div>
      </div>
    </div>
  );
}