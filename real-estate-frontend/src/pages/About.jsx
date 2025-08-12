import React from 'react';
import { FaBuilding, FaUserTie, FaUsers } from 'react-icons/fa';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="glass-card p-8 rounded-2xl shadow-xl mb-12">
        <div className="flex items-center mb-6">
          <FaBuilding className="text-yellow-200 text-4xl mr-4" />
          <h1 className="text-3xl md:text-4xl font-extrabold text-yellow-200">About Our Agency</h1>
        </div>
        <p className="mb-4 text-yellow-100 text-lg">
          RealEstate is a modern real estate agency dedicated to helping you find your dream home. With years of experience and a passion for customer satisfaction, we offer a curated selection of properties for sale and rent in top locations across the country.
        </p>
        <p className="mb-4 text-yellow-100 text-lg">
          Our mission is to make the process of buying, selling, or renting property as smooth and enjoyable as possible. We believe in transparency, integrity, and providing exceptional service to every client.
        </p>
        <p className="text-yellow-100 text-lg">
          Whether you're looking for a family house, a luxury apartment, or an investment property, our team of expert agents is here to guide you every step of the way.
        </p>
      </div>
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-yellow-200 flex items-center"><FaUsers className="mr-2" /> Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div className="glass-card p-6 rounded-xl flex flex-col items-center">
            <FaUserTie className="text-yellow-200 text-3xl mb-2" />
            <span className="font-bold text-yellow-100">Jane Doe</span>
            <span className="text-yellow-50 text-sm">Lead Agent</span>
          </div>
          <div className="glass-card p-6 rounded-xl flex flex-col items-center">
            <FaUserTie className="text-yellow-200 text-3xl mb-2" />
            <span className="font-bold text-yellow-100">John Smith</span>
            <span className="text-yellow-50 text-sm">Senior Agent</span>
          </div>
          <div className="glass-card p-6 rounded-xl flex flex-col items-center">
            <FaUserTie className="text-yellow-200 text-3xl mb-2" />
            <span className="font-bold text-yellow-100">Alice Johnson</span>
            <span className="text-yellow-50 text-sm">Client Relations</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 