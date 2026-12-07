
import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppChat.css';

const WhatsAppChat = () => {
  // Apna WhatsApp number country code ke saath likho
  const whatsappNumber = '916261451850';

  const openWhatsApp = () => {
    const url = `https://wa.me/${whatsappNumber}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="whatsapp-widget">
      <button
        type="button"
        className="whatsapp-toggle"
        onClick={openWhatsApp}
        aria-label="Chat with me on WhatsApp"
        title="Chat with me on WhatsApp"
      >
        <FaWhatsapp size={34} />
      </button>
    </div>
  );
};

export default WhatsAppChat;
