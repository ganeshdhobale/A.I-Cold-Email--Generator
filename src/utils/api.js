import axios from 'axios';

const api = axios.create({
  baseURL:  'http://localhost:5000/api', // Replace with your backend API URL
});

api.interceptors.request.use(
  (config) => {
   const token = localStorage.getItem('token'); // Assuming you store the JWT token in localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;

});

export default api;