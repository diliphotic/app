import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Panchakarma', path: '/panchakarma' },
    { name: 'Therapies', path: '/therapies' },
    { name: 'Products', path: '/products' },
    {
      name: 'More',
      submenu: [
        { name: 'Blogs', path: '/blogs' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Success Stories', path: '/success-stories' },
      ],
    },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      data-testid="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3" data-testid="logo-link">
            <img
              src="https://customer-assets.emergentagent.com/job_e29d1ebf-d7c8-445a-9ec4-d260a44fc706/artifacts/jmjb2d32_logo.png"
              alt="Swayambhu Ayurveda"
              className="h-14 w-14 object-contain"
            />
            <div>
              <h1 className="text-xl lg:text-2xl font-bold text-[#3F5566]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Swayambhu Ayurveda
              </h1>
              <p className="text-xs text-[#7FA650] font-medium">आरोग्यं परम् भाग्यम्</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item, index) =>
              item.submenu ? (
                <div key={index} className="relative group">
                  <button className="text-[#3F5566] hover:text-[#7FA650] font-medium transition-colors">
                    {item.name}
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    {item.submenu.map((subItem, subIndex) => (
                      <Link
                        key={subIndex}
                        to={subItem.path}
                        className="block px-4 py-3 text-[#3F5566] hover:bg-[#FAF8F2] hover:text-[#7FA650] transition-colors first:rounded-t-lg last:rounded-b-lg"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={index}
                  to={item.path}
                  className={`text-[#3F5566] hover:text-[#7FA650] font-medium transition-colors ${
                    location.pathname === item.path ? 'text-[#7FA650]' : ''
                  }`}
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          {/* CTA Button */}
          <Link
            to="/video-consultation"
            data-testid="video-consult-header-btn"
            className="hidden lg:block bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            Video Consult Now
          </Link>

          {/* Mobile Menu Button */}
          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[#3F5566] hover:text-[#7FA650]"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div data-testid="mobile-menu" className="lg:hidden bg-white border-t border-gray-200 py-4">
            {menuItems.map((item, index) =>
              item.submenu ? (
                <div key={index} className="space-y-2">
                  <p className="px-4 py-2 text-[#3F5566] font-semibold">{item.name}</p>
                  {item.submenu.map((subItem, subIndex) => (
                    <Link
                      key={subIndex}
                      to={subItem.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-8 py-2 text-[#3F5566] hover:bg-[#FAF8F2] hover:text-[#7FA650] transition-colors"
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={index}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 text-[#3F5566] hover:bg-[#FAF8F2] hover:text-[#7FA650] transition-colors font-medium"
                >
                  {item.name}
                </Link>
              )
            )}
            <Link
              to="/video-consultation"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block mx-4 mt-4 text-center bg-gradient-to-r from-[#7FA650] to-[#6B8F3E] text-white px-6 py-3 rounded-full font-semibold"
            >
              Video Consult Now
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
