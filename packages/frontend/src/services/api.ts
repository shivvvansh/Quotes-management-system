import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: '',
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized errors
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const fetchQuotes = async () => {
    const response = await api.get(`/quotes`);
    return response.data;
};

export const createQuote = async (quoteData) => {
    const response = await api.post(`/quotes`, quoteData);
    return response.data;
};

export const updateQuote = async (id, quoteData) => {
    const response = await api.put(`/quotes/${id}`, quoteData);
    return response.data;
};

export const deleteQuote = async (id) => {
    const response = await api.delete(`/quotes/${id}`);
    return response.data;
};
export default api;