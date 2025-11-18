import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Mail, Video } from 'lucide-react';

const FloatingButtons = () => {
  return (
    <div className="floating-buttons" data-testid="floating-buttons">
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn bg-[#25D366] hover:bg-[#1ebe57]"
        data-testid="whatsapp-float-btn"
        title="WhatsApp"
      >
        <MessageCircle size={24} className="text-white" />
      </a>
      <a
        href="tel:+919876543210"
        className="floating-btn bg-[#D4793B] hover:bg-[#C67238]"
        data-testid="call-float-btn"
        title="Call Us"
      >
        <Phone size={24} className="text-white" />
      </a>
      <Link
        to="/contact"
        className="floating-btn bg-[#7FA650] hover:bg-[#6B8F3E]"
        data-testid="contact-float-btn"
        title="Contact"
      >
        <Mail size={24} className="text-white" />
      </Link>
      <Link
        to="/video-consultation"
        className="floating-btn bg-[#3F5566] hover:bg-[#2d3e4d]"
        data-testid="video-consult-float-btn"
        title="Video Consult"
      >
        <Video size={24} className="text-white" />
      </Link>
    </div>
  );
};

export default FloatingButtons;
