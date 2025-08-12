import React from 'react';
import { useParams } from 'react-router-dom';
import { properties } from '../data/properties';
import PropertyGallery from '../components/PropertyGallery';
import { motion } from 'framer-motion';

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);

  if (!property) return <div className="container mx-auto px-4 py-8 text-yellow-100">Property not found.</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <PropertyGallery images={property.images} />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="glass-card p-8 rounded-2xl shadow-xl">
          <h1 className="text-4xl font-extrabold mb-2 text-yellow-200 drop-shadow">{property.title}</h1>
          <div className="text-yellow-100 mb-2">{property.location}</div>
          <div className="text-yellow-300 font-extrabold text-2xl mb-4">${property.price.toLocaleString()}</div>
          <div className="mb-4">
            <span className="inline-block bg-yellow-100/20 text-yellow-200 px-2 py-1 rounded mr-2 text-sm border border-yellow-200/30">{property.type}</span>
            <span className="inline-block bg-green-100/20 text-green-700 px-2 py-1 rounded text-sm border border-green-200/30">{property.status}</span>
          </div>
          <p className="mb-4 text-yellow-50">{property.description}</p>
          <ul className="mb-4 list-disc list-inside text-yellow-100">
            {property.features.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
          <div className="mb-4 sticky top-24">
            <button className="bg-yellow-200 text-[#4B2E2B] px-8 py-3 rounded-lg font-bold shadow hover:bg-yellow-300 transition">Contact Agent</button>
          </div>
          <div className="h-40 w-full bg-white/10 flex items-center justify-center rounded-xl mt-6 border border-white/20">
            <span className="text-yellow-100">[Map Placeholder]</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PropertyDetail; 