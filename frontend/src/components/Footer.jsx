import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer data-testid="main-footer" className="bg-[#3F5566] text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <img
              src="https://customer-assets.emergentagent.com/job_e29d1ebf-d7c8-445a-9ec4-d260a44fc706/artifacts/jmjb2d32_logo.png"
              alt="Swayambhu Ayurveda"
              className="h-16 w-16 mb-4"
            />
            <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              Swayambhu Ayurveda
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Authentic Ayurvedic healing and Panchakarma treatments in Kolhapur. 
              Experience holistic wellness through traditional wisdom and modern care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-[#7FA650] transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/panchakarma" className="text-gray-300 hover:text-[#7FA650] transition-colors text-sm">
                  Panchakarma
                </Link>
              </li>
              <li>
                <Link to="/therapies" className="text-gray-300 hover:text-[#7FA650] transition-colors text-sm">
                  Therapies
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-[#7FA650] transition-colors text-sm">
                  Our Products
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-gray-300 hover:text-[#7FA650] transition-colors text-sm">
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-[#7FA650] mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-300">Kolhapur, Maharashtra, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={18} className="text-[#7FA650] flex-shrink-0" />
                <a href="tel:+919876543210" className="text-sm text-gray-300 hover:text-[#7FA650] transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={18} className="text-[#7FA650] flex-shrink-0" />
                <a
                  href="mailto:info@swayambhuayurveda.com"
                  className="text-sm text-gray-300 hover:text-[#7FA650] transition-colors"
                >
                  info@swayambhuayurveda.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Clock size={18} className="text-[#7FA650] mt-1 flex-shrink-0" />
                <div className="text-sm text-gray-300">
                  <p>Mon-Sat: 9:00 AM - 7:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Social & Map */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 mb-6">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#7FA650] transition-colors"
                data-testid="facebook-link"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#7FA650] transition-colors"
                data-testid="instagram-link"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#7FA650] transition-colors"
                data-testid="youtube-link"
              >
                <Youtube size={20} />
              </a>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30644.134699827405!2d74.21363!3d16.7050!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1000cdec07a29%3A0xece8ea642952e42f!2sKolhapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="150"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Swayambhu Ayurveda Location"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-300">
              © {new Date().getFullYear()} Swayambhu Ayurveda. All rights reserved.
            </p>
            <p className="text-xs text-gray-400">
              Disclaimer: Ayurvedic treatments and products mentioned are for informational purposes. 
              Consult a qualified practitioner before use.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
