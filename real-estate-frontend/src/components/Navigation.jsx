import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import { apiService } from '../services/api';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/listings', label: 'Listings' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const Navigation = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in on component mount
    const checkAuth = async () => {
      if (apiService.isAuthenticated()) {
        try {
          const userData = await apiService.getCurrentUser();
          setUser(userData);
          setIsLoggedIn(true);
        } catch (error) {
          apiService.logout();
          setIsLoggedIn(false);
          setUser(null);
        }
      }
    };
    checkAuth();
  }, []);

  const handleListProperty = () => {
    navigate('/list-property');
  };

  const handleLoginSuccess = async () => {
    try {
      const userData = await apiService.getCurrentUser();
      setUser(userData);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Error getting user data:', error);
    }
  };

  const handleRegisterSuccess = async () => {
    try {
      const userData = await apiService.getCurrentUser();
      setUser(userData);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Error getting user data:', error);
    }
  };

  const handleLogout = () => {
    apiService.logout();
    setIsLoggedIn(false);
    setUser(null);
  };

  const switchToRegister = () => {
    setShowLoginForm(false);
    setShowRegisterForm(true);
  };

  const switchToLogin = () => {
    setShowRegisterForm(false);
    setShowLoginForm(true);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 bg-white/20 backdrop-blur-lg shadow-lg border-b border-white/20 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl font-serif font-extrabold tracking-tight text-luxury-gold drop-shadow">🏡</span>
            <span className="text-2xl font-serif font-extrabold tracking-tight text-luxury-gold drop-shadow">N's LuxuryEstates</span>
          </Link>
          <div className="hidden md:flex space-x-6 items-center">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative px-2 py-1 font-semibold transition text-lg ${isActive ? 'text-luxury-gold' : 'text-white hover:text-luxury-gold'} `
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute left-0 -bottom-1 w-full h-1 bg-luxury-gold rounded-full animate-fade-in-down" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <button
              onClick={handleListProperty}
              className="bg-yellow-200 text-[#4B2E2B] px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-200"
            >
              List Property
            </button>
            {isLoggedIn ? (
              <div className="flex items-center space-x-3">
                <span className="text-white text-sm">Welcome, {user?.username}</span>
                <button
                  onClick={handleLogout}
                  className="text-white hover:text-yellow-200 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowLoginForm(true)}
                  className="text-white hover:text-yellow-200 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => setShowRegisterForm(true)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setOpen(!open)} className="focus:outline-none text-white">
              {open ? <XMarkIcon className="h-8 w-8" /> : <Bars3Icon className="h-8 w-8" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="md:hidden bg-[#2D1B13] bg-opacity-95 px-6 pb-6 pt-2 flex flex-col space-y-2 animate-fade-in-down shadow-lg rounded-b-xl">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `block py-3 px-2 text-lg font-semibold rounded transition ${isActive ? 'text-luxury-gold bg-white/10' : 'text-white hover:text-luxury-gold hover:bg-white/5'}`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                handleListProperty();
              }}
              className="block py-3 px-2 text-lg font-semibold rounded transition bg-yellow-200 text-[#4B2E2B] hover:bg-yellow-300"
            >
              List Property
            </button>
            {isLoggedIn ? (
              <div className="border-t border-white/20 pt-2 mt-2">
                <div className="text-white text-sm mb-2">Welcome, {user?.username}</div>
                <button
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="block py-3 px-2 text-lg font-semibold rounded transition text-white hover:text-yellow-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="border-t border-white/20 pt-2 mt-2 space-y-2">
                <button
                  onClick={() => {
                    setOpen(false);
                    setShowLoginForm(true);
                  }}
                  className="block py-3 px-2 text-lg font-semibold rounded transition text-white hover:text-yellow-200 w-full text-left"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setOpen(false);
                    setShowRegisterForm(true);
                  }}
                  className="block py-3 px-2 text-lg font-semibold rounded transition bg-yellow-500 text-white hover:bg-yellow-600 w-full text-left"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Login Form */}
      {showLoginForm && (
        <LoginForm
          onClose={() => setShowLoginForm(false)}
          onLoginSuccess={handleLoginSuccess}
          onSwitchToRegister={switchToRegister}
        />
      )}

      {/* Register Form */}
      {showRegisterForm && (
        <RegisterForm
          onClose={() => setShowRegisterForm(false)}
          onRegisterSuccess={handleRegisterSuccess}
        />
      )}
    </>
  );
};

export default Navigation;

// Add this to your index.css for fade-in animation:
// @keyframes fade-in-down { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
// .animate-fade-in-down { animation: fade-in-down 0.3s ease; } 