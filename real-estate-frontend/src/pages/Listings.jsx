import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';
import Filters from '../components/Filters';
import { motion } from 'framer-motion';
import { apiService } from '../services/api';

const unique = (arr) => Array.from(new Set(arr));

const Listings = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ location: '', type: '', status: '' });
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const data = await apiService.getProperties();
      setProperties(data);
      setError(null);
    } catch (err) {
      setError('Failed to load properties. Please try again later.');
      console.error('Error fetching properties:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = async (newFilters, newSort) => {
    setFilters(newFilters);
    setSort(newSort);
    setPage(1);
    
    try {
      setLoading(true);
      const params = {};
      if (newFilters.location) params.location = newFilters.location;
      if (newFilters.type) params.property_type = newFilters.type;
      if (newFilters.status) params.status = newFilters.status;
      if (newSort === 'price-asc') params.ordering = 'price';
      if (newSort === 'price-desc') params.ordering = '-price';
      if (newSort === 'newest') params.ordering = '-listed_date';
      
      const data = await apiService.getProperties(params);
      setProperties(data);
      setError(null);
    } catch (err) {
      setError('Failed to filter properties. Please try again.');
      console.error('Error filtering properties:', err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = properties.filter(p =>
    (!filters.location || p.location === filters.location) &&
    (!filters.type || p.property_type === filters.type) &&
    (!filters.status || p.status === filters.status)
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    return new Date(b.listed_date) - new Date(a.listed_date); // newest first
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-yellow-200 text-xl">Loading properties...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-red-400 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="mb-16">
      <div className="glass-card max-w-6xl mx-auto p-4 md:p-6 rounded-xl shadow-lg mb-8">
        <Filters
          locations={unique(properties.map(p => p.location))}
          types={unique(properties.map(p => p.property_type))}
          statusOptions={unique(properties.map(p => p.status))}
          sort={sort}
          filters={filters}
          onChange={handleFilterChange}
        />
      </div>
      <div className="container mx-auto px-4">
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          {paginated.length ? paginated.map(property => (
            <motion.div key={property.id} variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}>
              <PropertyCard property={property} />
            </motion.div>
          )) : <div className="col-span-3 text-center text-yellow-100">No properties found.</div>}
        </motion.div>
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center space-x-2 mt-8">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-4 py-2 rounded-lg font-bold border transition-all duration-200 ${page === i + 1 ? 'bg-yellow-200 text-[#4B2E2B] border-yellow-300 shadow' : 'bg-white/10 text-yellow-100 border-white/20 hover:bg-yellow-100/20'}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings; 