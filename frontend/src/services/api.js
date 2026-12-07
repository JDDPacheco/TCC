import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://192.168.100.29:8080' || 'http://localhost:8080',
    //baseURL: 'http://192.168.100.38:8080',
    //baseURL: import.meta.env.VITE_API_URL,
});

export default api;