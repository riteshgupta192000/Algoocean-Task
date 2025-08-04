import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const saveUser = (user) => API.post('/user', user);
export const getUser = () => API.get('/user');
