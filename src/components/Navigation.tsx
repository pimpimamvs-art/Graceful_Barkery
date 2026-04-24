import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (page: string) => {
    onPageChange(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Order', page: 'order' },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-stone-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 hover:opacity-90 transition-all duration-200"
          >
            <img 
              src="/images/logo.png" 
              alt="Graceful Farm Logo" 
              className="h-14 w-14 object-contain"
            />
            <span className="text-xl font-semibold text-stone-900 hidden sm:inline tracking-tight">
              Graceful Farm
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                className={`btn-nav ${
                  currentPage === link.page
                    ? 'text-stone-900 border-b-2 border-stone-800'
                    : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <button
            onClick={() => handleNavClick('order')}
            className="hidden md:block btn-primary text-sm"
          >
            Place Order
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-stone-700 hover:text-stone-900 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-6 border-t border-stone-100">
            <div className="pt-4 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`block w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                    currentPage === link.page
                      ? 'bg-sage-100 text-stone-900 font-medium'
                      : 'text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavClick('order')}
                className="btn-primary w-full mt-3"
              >
                Place Order
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
