const BASE_URL = 'https://www.e-bebek.com';
 
const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
  settings: '/settings',

  userProfile: (id) => `/users/${id}`,
  orderDetail: (orderId) => `/orders/${orderId}`,
};
 
const API = {
  login: '/api/auth/login',
  logout: '/api/auth/logout',
  profile: '/api/profile',
 
  user: (id) => `/api/users/${id}`,
};

export { BASE_URL, ROUTES, API };
 