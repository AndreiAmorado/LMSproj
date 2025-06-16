import React, { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';

const Navbar = ({ 
  onLoginClick = () => window.location.href = '/login', 
  onSignUpClick = () => window.location.href = '/register',
  currentPage = 'home'
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'Home', href: '/', id: 'home' },
    { name: 'Courses', href: '/courses', id: 'courses' },
    { name: 'About', href: '/about', id: 'about' },
    { name: 'Contact', href: '/contact', id: 'contact' }
  ];

  return (
    <nav className="bg-[#232E21]/95 backdrop-blur-sm sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo */}
          <div className="flex items-center space-x-2">
            <BookOpen className="h-8 w-8 text-[#F397D6]" />
            <span className="text-xl font-bold text-white">EduFlow</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`transition-colors ${
                  currentPage === item.id
                    ? 'text-[#F397D6] font-medium'
                    : 'text-gray-200 hover:text-[#F397D6]'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={onLoginClick}
              className="text-white hover:text-[#F397D6] transition-colors font-medium"
            >
              Login
            </button>
            <button 
              onClick={onSignUpClick}
              className="bg-gradient-to-r from-[#F397D6] to-[#D7B8F3] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-medium"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-[#F397D6] transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-[#232E21]/98">
              {navigationItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    currentPage === item.id
                      ? 'text-[#F397D6] bg-white/10'
                      : 'text-gray-200 hover:text-[#F397D6] hover:bg-white/5'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              
              {/* Mobile Auth Buttons */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <button
                  onClick={() => {
                    onLoginClick();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:text-[#F397D6] hover:bg-white/5 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    onSignUpClick();
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-[#F397D6] to-[#D7B8F3] text-white px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;