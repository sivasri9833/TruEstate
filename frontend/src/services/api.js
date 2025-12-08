// import axios from 'axios';

// const API_BASE_URL = import.meta.env.VITE_API_URL ;

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// export const salesAPI = {
//   getSales: async (params) => {
//     const response = await api.get('/sales', { params });
//     return response.data;
//   },
// };

// export default api;

import axios from 'axios';

// Base URL from Vite environment variable
const API_BASE_URL = import.meta.env.VITE_API_URL;

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Sales API
export const salesAPI = {
  // Make sure this matches your backend route
  getSales: async (params = {}) => {
    try {
      const response = await api.get('/api/sales', { params }); // <-- '/api/sales' must match backend
      return response.data; // JSON data from backend
    } catch (error) {
      console.error("Error fetching sales:", error.response || error.message);
      throw error; // re-throw to handle in frontend
    }
  },
};

// You can add more APIs similarly
export const propertiesAPI = {
  getProperties: async (params = {}) => {
    try {
      const response = await api.get('/api/properties', { params });
      return response.data;
    } catch (error) {
      console.error("Error fetching properties:", error.response || error.message);
      throw error;
    }
  },
};

export default api;


