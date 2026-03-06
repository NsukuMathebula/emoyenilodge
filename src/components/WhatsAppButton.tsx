import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  // Replace with your actual WhatsApp number (include country code, no + or spaces)
  const phoneNumber = "+27712553820"; 
  const message = encodeURIComponent("Hello Emoyeni Lodge! I would like to inquire about a booking.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] group flex items-center gap-3"
    >
      {/* Tooltip that appears on hover */}
      <span className="bg-white text-gray-800 text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 border border-gray-100">
        Chat with Concierge
      </span>

      {/* The Button */}
      <div className="bg-white p-4 rounded-full shadow-2xl border border-gray-100 group-hover:border-amber-500 transition-all duration-300 active:scale-90">
        <MessageCircle size={28} className="text-amber-700" />
        
        {/* Subtle notification dot */}
        <span className="absolute top-0 right-0 h-3 w-3 bg-amber-500 rounded-full border-2 border-white animate-pulse"></span>
      </div>
    </a>
  );
};

export default WhatsAppButton;