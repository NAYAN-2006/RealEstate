const API_BASE_URL = 'http://127.0.0.1:8000/api';

export const apiService = {
  // Get all properties
  async getProperties(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = `${API_BASE_URL}/properties/${queryString ? `?${queryString}` : ''}`;
    
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching properties:', error);
      throw error;
    }
  },

  // Get a single property by ID
  async getProperty(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/properties/${id}/`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching property:', error);
      throw error;
    }
  },

  // Create a new property
  async createProperty(propertyData) {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_BASE_URL}/properties/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token}`,
        },
        body: JSON.stringify(propertyData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create property');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error creating property:', error);
      throw error;
    }
  },

  // Search properties
  async searchProperties(searchTerm) {
    return this.getProperties({ search: searchTerm });
  },

  // Filter properties
  async filterProperties(filters) {
    const params = {};
    if (filters.property_type) params.property_type = filters.property_type;
    if (filters.status) params.status = filters.status;
    if (filters.location) params.location = filters.location;
    if (filters.ordering) params.ordering = filters.ordering;
    
    return this.getProperties(params);
  },

  // Authentication
  async login(username, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });
      
      if (!response.ok) {
        throw new Error('Login failed');
      }
      
      const data = await response.json();
      localStorage.setItem('authToken', data.token);
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Register new user
  async register(username, email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Registration failed');
      }
      
      const data = await response.json();
      localStorage.setItem('authToken', data.token);
      return data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  // Property Requests
  async createPropertyRequest(requestData) {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_BASE_URL}/property-requests/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token}`,
        },
        body: JSON.stringify(requestData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create property request');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error creating property request:', error);
      throw error;
    }
  },

  async getPropertyRequests() {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_BASE_URL}/property-requests/my_requests/`, {
        headers: {
          'Authorization': `Token ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch property requests');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching property requests:', error);
      throw error;
    }
  },

  async convertRequestToProperty(requestId) {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_BASE_URL}/property-requests/${requestId}/convert_to_property/`, {
        method: 'POST',
        headers: {
          'Authorization': `Token ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to convert request to property');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error converting request to property:', error);
      throw error;
    }
  },

  // Buy Property
  async buyProperty(propertyId) {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_BASE_URL}/properties/${propertyId}/buy_property/`, {
        method: 'POST',
        headers: {
          'Authorization': `Token ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to buy property');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error buying property:', error);
      throw error;
    }
  },

  // Get authenticated user info
  async getCurrentUser() {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_BASE_URL}/users/me/`, {
        headers: {
          'Authorization': `Token ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to get user info');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error getting user info:', error);
      throw error;
    }
  },

  // Logout
  logout() {
    localStorage.removeItem('authToken');
  },

  // Check if user is authenticated
  isAuthenticated() {
    return !!localStorage.getItem('authToken');
  }
}; 