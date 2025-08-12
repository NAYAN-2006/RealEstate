import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PropertyRequestForm from './PropertyRequestForm';

function PropertyCard({ property }) {
  const [showContact, setShowContact] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);

  const handleContactClick = (e) => {
    e.preventDefault();
    setShowContact(!showContact);
  };

  const handleRequestProperty = () => {
    setShowContact(false);
    setShowRequestForm(true);
  };

  const handleSubmitRequest = async (requestData) => {
    try {
      // This would be handled by the parent component or context
      console.log('Property request submitted:', requestData);
      setShowRequestForm(false);
      // You can add a success message here
    } catch (error) {
      console.error('Error submitting request:', error);
    }
  };

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.04, boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)' }}
        className="glass-card rounded-xl overflow-hidden shadow-lg transition-all duration-300 cursor-pointer hover:shadow-2xl hover:-translate-y-1"
      >
        <Link to={`/property/${property.id}`}> 
          <img
            src={property.images && property.images.length > 0 ? property.images[0] : 'https://images.unsplash.com/photo-1506744038136-46273834b3fb'}
            alt={property.title}
            className="w-full h-48 object-cover transition-transform duration-300"
            loading="lazy"
          />
          <div className="p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-bold text-yellow-200 drop-shadow">{property.title}</h3>
              <span className="text-xs px-2 py-1 rounded bg-yellow-100/20 text-yellow-200 border border-yellow-200/30">{property.status}</span>
            </div>
            <div className="text-yellow-100 text-sm mb-2">{property.location}</div>
            <div className="text-yellow-300 font-extrabold text-xl mb-2">${parseFloat(property.price).toLocaleString()}</div>
            <div className="text-yellow-100 text-xs mb-3">{property.property_type}</div>
            
            {/* Contact Agent Button */}
            <button
              onClick={handleContactClick}
              className="w-full bg-yellow-200 text-[#4B2E2B] py-2 px-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-200"
            >
              Contact Agent
            </button>
          </div>
        </Link>
        
        {/* Contact Agent Modal */}
        {showContact && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-0 bg-black/80 flex items-center justify-center z-50"
            onClick={() => setShowContact(false)}
          >
            <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Agent</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center">
                    <span className="text-[#4B2E2B] font-bold text-lg">
                      {property.agent_name ? property.agent_name.charAt(0) : 'A'}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{property.agent_name}</p>
                    <p className="text-sm text-gray-600">Real Estate Agent</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <a
                    href={`tel:${property.agent_phone}`}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <span>📞</span>
                    <span>{property.agent_phone}</span>
                  </a>
                  <a
                    href={`mailto:${property.agent_email}`}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <span>✉️</span>
                    <span>{property.agent_email}</span>
                  </a>
                </div>
                
                {/* Request Property Button */}
                <button
                  onClick={handleRequestProperty}
                  className="w-full bg-yellow-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-yellow-600 transition-colors duration-200 mt-3"
                >
                  Request Similar Property
                </button>
                
                <button
                  onClick={() => setShowContact(false)}
                  className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Property Request Form */}
      {showRequestForm && (
        <PropertyRequestForm
          agentInfo={{
            name: property.agent_name,
            phone: property.agent_phone,
            email: property.agent_email,
          }}
          onClose={() => setShowRequestForm(false)}
          onSubmit={handleSubmitRequest}
        />
      )}
    </>
  );
}

export default React.memo(PropertyCard); 