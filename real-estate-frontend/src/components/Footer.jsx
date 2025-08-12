import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white/10 backdrop-blur-lg border-t border-white/20 text-white pt-12 pb-8 mt-16 glass-card">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Branding & Contact */}
        <div className="flex flex-col gap-3">
          <span className="text-2xl font-serif font-extrabold tracking-tight text-luxury-gold mb-2">LuxuryEstates</span>
          <span className="flex items-center gap-2 text-luxury-cream"><FaMapMarkerAlt /> 123 Premium Ave, City, Country</span>
          <span className="flex items-center gap-2 text-luxury-cream"><FaPhone /> (555) 123-4567</span>
          <span className="flex items-center gap-2 text-luxury-cream"><FaEnvelope /> info@luxuryestates.com</span>
        </div>
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-luxury-gold mb-3 font-serif">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-luxury-gold transition">Home</Link></li>
            <li><Link to="/listings" className="hover:text-luxury-gold transition">Listings</Link></li>
            <li><Link to="/about" className="hover:text-luxury-gold transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-luxury-gold transition">Contact</Link></li>
          </ul>
        </div>
        {/* Resources */}
        <div>
          <h3 className="text-lg font-bold text-luxury-gold mb-3 font-serif">Resources</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-luxury-gold transition">Blog</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition">FAQ</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition">Terms of Service</a></li>
          </ul>
        </div>
        {/* Social & Newsletter */}
        <div>
          <h3 className="text-lg font-bold text-luxury-gold mb-3 font-serif">Connect</h3>
          <div className="flex space-x-4 mb-4">
            <a href="#" className="hover:text-luxury-gold transition" aria-label="Facebook"><FaFacebook size={22} /></a>
            <a href="#" className="hover:text-luxury-gold transition" aria-label="Twitter"><FaTwitter size={22} /></a>
            <a href="#" className="hover:text-luxury-gold transition" aria-label="Instagram"><FaInstagram size={22} /></a>
          </div>
          <form className="flex flex-col gap-2">
            <input type="email" placeholder="Your email" className="px-3 py-2 rounded-lg border border-yellow-200/30 bg-white/10 text-yellow-100 focus:outline-none focus:ring-2 focus:ring-yellow-200" />
            <button type="submit" className="bg-luxury-gold text-luxury-dark px-4 py-2 rounded-lg font-bold shadow hover:bg-yellow-300 transition">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="mt-10 text-center text-luxury-cream text-sm opacity-80">
        &copy; {new Date().getFullYear()} LuxuryEstates. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer; 