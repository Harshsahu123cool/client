import axios from 'axios';

const API = axios.create({
    baseURL: 'https://server-eyth.onrender.com/api',
    withCredentials: true,
});

export default API;