import axios from 'axios';

const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const instance = axios.create({ baseURL: baseURL + '/api' });

instance.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default {
  // Pizzas
  getPizzas: () => instance.get('/pizzas'),
  getPizza: (id) => instance.get(`/pizzas/${id}`),

  // Auth
  register: (payload) => instance.post('/auth/register', payload),
  login: (payload) => instance.post('/auth/login', payload),

  // Orders
  createOrder: (payload) => instance.post('/orders', payload),
  verifyPayment: (payload) => instance.post('/orders/verify-payment', payload),
  getOrders: () => instance.get('/orders'),
  // Admin / Pizzas
  createPizza: (payload) => instance.post('/pizzas', payload),
  updatePizza: (id, payload) => instance.put(`/pizzas/${id}`, payload),
  deletePizza: (id) => instance.delete(`/pizzas/${id}`),
  // Admin orders
  getAllOrders: () => instance.get('/orders/all')
};
