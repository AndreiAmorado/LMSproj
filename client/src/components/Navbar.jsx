import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  Menu, 
  X, 
  Home,
  BookOpen,
  Users,
  FileText,
  User,
  LogOut,
  Bell,
  Settings
} from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState('/dashboard'); // Simulated router state
  const navigate = useNavigate();
  
  // Mock authentication state - replace with your actual auth logic
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  
  // Mock user data - replace with actual user data from your auth context
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'student',
    avatar: null
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPath('/login');
    console.log('Logging out...');
  };

  const handleNavClick = (path) => {
    setCurrentPath(path);
    setIsMenuOpen(false);
    setIsProfileOpen(false);
    console.log(`Navigating to: ${path}`);
  };

  // Navigation links for logged-in users
  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Courses', path: '/courses', icon: BookOpen },
    { name: 'Community', path: '/community', icon: Users },
    { name: 'Assignments', path: '/assignments', icon: FileText },
  ];

  // Check if current path is active
  const isActive = (path) => currentPath === path;

  // Simulated Link component
  const LinkButton = ({ to, children, className, style, onClick }) => (
    <button
        onClick={() => {
        navigate(to);
        if (onClick) onClick();
        }}
        className={className}
        style={style}
    >
        {children}
    </button>
  );

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <LinkButton 
            to={isLoggedIn ? '/dashboard' : '/'}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
          >
            <div 
              className="flex items-center justify-center w-10 h-10 rounded-full"
              style={{ backgroundColor: '#232E21' }}
            >
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span 
              className="text-xl font-bold"
              style={{ color: '#232E21' }}
            >
              EduLMS
            </span>
          </LinkButton>

          {/* Desktop Navigation - Show only if logged in */}
          {isLoggedIn && (
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <LinkButton
                    key={link.name}
                    to={link.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(link.path)
                        ? 'text-white shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                    style={{
                      background: isActive(link.path) 
                        ? 'linear-gradient(135deg, #F397D6 0%, #D7B8F3 100%)' 
                        : 'transparent'
                    }}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{link.name}</span>
                  </LinkButton>
                );
              })}
            </div>
          )}

          {/* Right side - Auth buttons or User menu */}
          <div className="flex items-center space-x-4">
            
            {!isLoggedIn ? (
              // Auth buttons for non-logged in users
              <div className="flex items-center space-x-3">
                <LinkButton
                  to="/login"
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive('/login')
                      ? 'text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  style={{
                    background: isActive('/login') 
                      ? 'linear-gradient(135deg, #F397D6 0%, #D7B8F3 100%)' 
                      : 'transparent'
                  }}
                >
                  Sign In
                </LinkButton>
                <LinkButton
                  to="/register"
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 border-2 ${
                    isActive('/register')
                      ? 'text-white border-transparent shadow-md'
                      : 'border-purple-300 hover:border-purple-400'
                  }`}
                  style={{
                    background: isActive('/register') 
                      ? 'linear-gradient(135deg, #F397D6 0%, #D7B8F3 100%)' 
                      : 'transparent',
                    color: isActive('/register') ? 'white' : '#D7B8F3'
                  }}
                >
                  Sign Up
                </LinkButton>
              </div>
            ) : (
              // User menu for logged-in users
              <div className="flex items-center space-x-4">
                
                {/* Notifications */}
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
                </button>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium"
                         style={{ background: 'linear-gradient(135deg, #F397D6 0%, #D7B8F3 100%)' }}>
                      {user.name.charAt(0)}
                    </div>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                    </div>
                  </button>

                  {/* Dropdown Menu */}
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      
                      <LinkButton
                        to="/profile"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors text-left"
                      >
                        <User className="w-4 h-4" />
                        <span>Profile</span>
                      </LinkButton>
                      
                      <LinkButton
                        to="/settings"
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors text-left"
                      >
                        <Settings className="w-4 h-4" />
                        <span>Settings</span>
                      </LinkButton>
                      
                      <hr className="my-1" />
                      
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && isLoggedIn && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <LinkButton
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 text-left ${
                      isActive(link.path)
                        ? 'text-white shadow-md'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                    style={{
                      background: isActive(link.path) 
                        ? 'linear-gradient(135deg, #F397D6 0%, #D7B8F3 100%)' 
                        : 'transparent'
                    }}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{link.name}</span>
                  </LinkButton>
                );
              })}
            </div>
            
            {/* Mobile Profile Section */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-3 px-4 py-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-medium"
                     style={{ background: 'linear-gradient(135deg, #F397D6 0%, #D7B8F3 100%)' }}>
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                </div>
              </div>
              
              <div className="mt-2 space-y-1">
                <LinkButton
                  to="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors text-left"
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </LinkButton>
                
                <LinkButton
                  to="/settings"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors text-left"
                >
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </LinkButton>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Auth Menu */}
        {isMenuOpen && !isLoggedIn && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-2">
              <LinkButton
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className={`block w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors text-left ${
                  isActive('/login')
                    ? 'text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                style={{
                  background: isActive('/login') 
                    ? 'linear-gradient(135deg, #F397D6 0%, #D7B8F3 100%)' 
                    : 'transparent'
                }}
              >
                Sign In
              </LinkButton>
              <LinkButton
                to="/register"
                onClick={() => setIsMenuOpen(false)}
                className={`block w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors text-left ${
                  isActive('/register')
                    ? 'text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                style={{
                  background: isActive('/register') 
                    ? 'linear-gradient(135deg, #F397D6 0%, #D7B8F3 100%)' 
                    : 'transparent'
                }}
              >
                Sign Up
              </LinkButton>
            </div>
          </div>
        )}
      </div>

      {/* Demo Toggle Button */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsLoggedIn(!isLoggedIn)}
          className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg shadow-lg hover:bg-gray-700 transition-colors"
        >
          Toggle Auth State
        </button>
      </div>
    </nav>
  );
}