import React, { useState } from 'react';
import { FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-xl">
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8 rounded-2xl shadow-xl">
        <div className="flex items-center mb-6">
          <FaEnvelope className="text-yellow-200 text-3xl mr-3" />
          <h1 className="text-2xl md:text-3xl font-extrabold text-yellow-200">Contact Us</h1>
        </div>
        {submitted ? (
          <div className="bg-green-100/20 text-green-700 p-4 rounded">Thank you for your message! (Form submission placeholder)</div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input type="text" placeholder="Name" required className="px-3 py-2 border border-yellow-200/30 rounded bg-white/10 text-yellow-100 focus:outline-none focus:ring-2 focus:ring-yellow-200" />
            <input type="email" placeholder="Email" required className="px-3 py-2 border border-yellow-200/30 rounded bg-white/10 text-yellow-100 focus:outline-none focus:ring-2 focus:ring-yellow-200" />
            <textarea placeholder="Message" required className="px-3 py-2 border border-yellow-200/30 rounded bg-white/10 text-yellow-100 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-yellow-200" />
            <button type="submit" className="bg-yellow-200 text-[#4B2E2B] px-8 py-2 rounded-lg font-bold shadow hover:bg-yellow-300 transition">Send Message</button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default Contact; 