import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [type, setType] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ location, minPrice, maxPrice, type });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-2 md:gap-4 w-full bg-white p-4 rounded-lg shadow-md items-stretch"
    >
      <input type="text" placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} className="flex-1 px-3 py-2 border rounded" />
      <input type="number" placeholder="Min Price" value={minPrice} onChange={e => setMinPrice(e.target.value)} className="w-28 px-3 py-2 border rounded" />
      <input type="number" placeholder="Max Price" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="w-28 px-3 py-2 border rounded" />
      <select value={type} onChange={e => setType(e.target.value)} className="w-36 px-3 py-2 border rounded">
        <option value="">All Types</option>
        <option value="House">House</option>
        <option value="Apartment">Apartment</option>
        <option value="Condo">Condo</option>
        <option value="Townhouse">Townhouse</option>
      </select>
      <button
        type="submit"
        className="bg-luxury-gold text-luxury-dark px-3 py-2 rounded font-bold shadow hover:bg-yellow-300 transition flex-shrink-0"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar; 