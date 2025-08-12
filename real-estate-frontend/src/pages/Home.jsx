import React, { useState } from 'react';
import { properties } from '../data/properties';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import { motion } from 'framer-motion';
import { FaAward, FaInstagram } from 'react-icons/fa';

const featured = properties.slice(0, 6);

const blog = [
  { title: '2024 Real Estate Trends', date: 'June 2024', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb', desc: 'What to expect in the coming year.' },
  { title: 'Tips for First-Time Buyers', date: 'May 2024', img: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd', desc: 'How to get the best deal.' },
];

const faqs = [
  { q: 'How do I schedule a tour?', a: 'Contact us or use the property page to request a tour.' },
  { q: 'Can I list my property?', a: 'Yes! Click the "List Your Property" button or contact us.' },
  { q: 'Do you offer rentals?', a: 'Yes, we have a wide selection of rental properties.' },
];

const awards = [
  { name: 'Top Agency 2023', icon: <FaAward className="text-yellow-300 text-3xl" /> },
  { name: 'Customer Choice', icon: <FaAward className="text-yellow-300 text-3xl" /> },
];

const socialImages = [
  'https://images.unsplash.com/photo-1460518451285-97b6aa326961',
  'https://images.unsplash.com/photo-1507089947368-19c1da9775ae',
  'https://images.unsplash.com/photo-1523217582562-09d0def993a6',
];

const Home = () => {
  const [filtered, setFiltered] = useState(featured);
  const [faqOpen, setFaqOpen] = useState(null);

  const handleSearch = (filters) => {
    setFiltered(
      properties.filter(p =>
        (!filters.location || p.location.toLowerCase().includes(filters.location.toLowerCase())) &&
        (!filters.type || p.type === filters.type) &&
        (!filters.minPrice || p.price >= Number(filters.minPrice)) &&
        (!filters.maxPrice || p.price <= Number(filters.maxPrice))
      ).slice(0, 6)
    );
  };

  return (
    <div>
      {/* Luxury Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center bg-cover bg-center overflow-hidden">
        {/* Video background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/hero-bg.mp4.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#2D1B13]/90 via-[#4B2E2B]/80 to-[#6F4E37]/80 z-10" />
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center flex flex-col items-center"
        >
          <h1 className="text-6xl md:text-7xl font-serif font-extrabold mb-6 drop-shadow-lg text-luxury-gold leading-tight">Luxury Living<br />Redefined</h1>
          <p className="mb-8 text-2xl md:text-3xl text-luxury-cream drop-shadow font-sans max-w-2xl">Discover the finest properties, curated for those who demand the best. Experience elegance, comfort, and sophistication in every detail.</p>
        </motion.div>
      </section>
      {/* Glassy Search Bar */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }} className="-mt-12 mb-12 relative z-20 w-full">
        <div className="glass-card rounded-xl shadow-xl">
          <SearchBar onSearch={handleSearch} />
        </div>
      </motion.div>
      {/* Featured Properties Carousel */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.7 }} className="w-full mb-16">
        <h2 className="text-3xl font-bold mb-6 text-luxury-gold font-serif">Featured Properties</h2>
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          {filtered.map(property => (
            <motion.div key={property.id} variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}>
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      {/* How It Works Section */}
      <div className="w-full py-12">
        <h2 className="text-2xl font-bold mb-6 text-yellow-200">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-card p-6 rounded-xl shadow flex flex-col items-center">
            <span className="text-4xl mb-2">🔍</span>
            <h3 className="font-bold text-yellow-100 mb-2">Search Properties</h3>
            <p className="text-yellow-50 text-sm text-center">Browse and filter listings to find your perfect home.</p>
          </div>
          <div className="glass-card p-6 rounded-xl shadow flex flex-col items-center">
            <span className="text-4xl mb-2">📅</span>
            <h3 className="font-bold text-yellow-100 mb-2">Schedule a Tour</h3>
            <p className="text-yellow-50 text-sm text-center">Book a visit or virtual tour with our agents.</p>
          </div>
          <div className="glass-card p-6 rounded-xl shadow flex flex-col items-center">
            <span className="text-4xl mb-2">📝</span>
            <h3 className="font-bold text-yellow-100 mb-2">Close the Deal</h3>
            <p className="text-yellow-50 text-sm text-center">Get expert help through every step of the process.</p>
          </div>
        </div>
      </div>
      {/* Expanded Testimonials Section */}
      <div className="w-full py-12">
        <h2 className="text-2xl font-bold mb-4 text-yellow-200">What Our Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass-card bg-white/10 p-6 rounded-xl shadow">
            <p className="mb-2 text-white">"Amazing service and beautiful homes!"</p>
            <span className="font-bold text-yellow-100">- Jane Doe</span>
          </div>
          <div className="glass-card bg-white/10 p-6 rounded-xl shadow">
            <p className="mb-2 text-white">"Found my dream apartment thanks to this agency."</p>
            <span className="font-bold text-yellow-100">- John Smith</span>
          </div>
          <div className="glass-card bg-white/10 p-6 rounded-xl shadow">
            <p className="mb-2 text-white">"Professional, friendly, and fast."</p>
            <span className="font-bold text-yellow-100">- Alice Johnson</span>
          </div>
          <div className="glass-card bg-white/10 p-6 rounded-xl shadow">
            <p className="mb-2 text-white">"The process was smooth and stress-free."</p>
            <span className="font-bold text-yellow-100">- Michael Lee</span>
          </div>
          <div className="glass-card bg-white/10 p-6 rounded-xl shadow">
            <p className="mb-2 text-white">"Highly recommend this agency!"</p>
            <span className="font-bold text-yellow-100">- Priya Patel</span>
          </div>
        </div>
      </div>
      {/* Blog/News Section */}
      <div className="w-full py-12">
        <h2 className="text-2xl font-bold mb-6 text-yellow-200">Latest News</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {blog.map((post, i) => (
            <div key={i} className="glass-card p-6 rounded-xl shadow flex flex-col md:flex-row items-center gap-4">
              <img src={post.img} alt={post.title} className="w-32 h-32 object-cover rounded-lg" />
              <div>
                <h3 className="font-bold text-yellow-100 text-lg mb-1">{post.title}</h3>
                <span className="text-yellow-50 text-xs mb-2 block">{post.date}</span>
                <p className="text-yellow-50 text-sm">{post.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* CTA Banner */}
      <div className="w-full py-12">
        <div className="glass-card p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-yellow-200 mb-2">Ready to List Your Property?</h2>
            <p className="text-yellow-50 mb-4">Get a free valuation and expert advice from our team.</p>
            <button className="bg-yellow-200 text-[#4B2E2B] px-8 py-2 rounded-lg font-bold shadow hover:bg-yellow-300 transition">List Your Property</button>
          </div>
          <img src="https://images.unsplash.com/photo-1460518451285-97b6aa326961" alt="List Property" className="w-40 h-40 object-cover rounded-xl mt-6 md:mt-0" />
        </div>
      </div>
      {/* FAQ Section */}
      <div className="w-full py-12">
        <h2 className="text-2xl font-bold mb-6 text-yellow-200">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card p-4 rounded-xl shadow cursor-pointer" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
              <div className="flex justify-between items-center">
                <span className="font-bold text-yellow-100">{faq.q}</span>
                <span className="text-yellow-200">{faqOpen === i ? '-' : '+'}</span>
              </div>
              {faqOpen === i && <p className="text-yellow-50 mt-2">{faq.a}</p>}
            </div>
          ))}
        </div>
      </div>
      {/* Interactive Map Section */}
      <div className="py-12">
        <h2 className="text-2xl font-bold mb-6 text-yellow-200">Explore on the Map</h2>
        <div className="glass-card rounded-xl shadow-xl overflow-hidden mx-auto max-w-2xl">
          <iframe
            title="Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.953736315904!3d-37.8162797420217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d43f1f0f7b1%3A0x5045675218ce6e0!2sMelbourne%20VIC%2C%20Australia!5e0!3m2!1sen!2sus!4v1620211234567!5m2!1sen!2sus"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      {/* Newsletter Signup Section */}
      <div className="w-full py-12">
        <div className="glass-card p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-yellow-200 mb-2">Stay Updated!</h2>
            <p className="text-yellow-50 mb-4">Subscribe to our newsletter for the latest listings and news.</p>
            <form className="flex flex-col md:flex-row gap-2">
              <input type="email" placeholder="Your email" className="px-4 py-2 rounded-lg border border-yellow-200/30 bg-white/10 text-yellow-100 focus:outline-none focus:ring-2 focus:ring-yellow-200" />
              <button type="submit" className="bg-yellow-200 text-[#4B2E2B] px-6 py-2 rounded-lg font-bold shadow hover:bg-yellow-300 transition">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
      {/* Awards & Certifications Section */}
      <div className="w-full py-12">
        <h2 className="text-2xl font-bold mb-6 text-yellow-200">Awards & Certifications</h2>
        <div className="flex flex-wrap gap-8">
          {awards.map((award, i) => (
            <div key={i} className="glass-card p-6 rounded-xl shadow flex flex-col items-center">
              {award.icon}
              <span className="font-bold text-yellow-100 mt-2">{award.name}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Instagram/Social Media Feed Section */}
      <div className="w-full py-12">
        <h2 className="text-2xl font-bold mb-6 text-yellow-200 flex items-center"><FaInstagram className="mr-2" /> Follow Us on Instagram</h2>
        <div className="grid grid-cols-3 gap-4">
          {socialImages.map((img, i) => (
            <button key={i} type="button" className="focus:outline-none w-full h-32 rounded-lg shadow hover:scale-105 transition-transform">
              <img src={img} alt={`Social media post ${i+1}`} className="w-full h-32 object-cover rounded-lg" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home; 