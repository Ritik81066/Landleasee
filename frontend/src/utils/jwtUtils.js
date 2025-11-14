import { jwtDecode } from 'jwt-decode';

export const getUserFromToken = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return decoded;
  } catch (error) {
    console.error('Invalid token:', error);
    localStorage.removeItem('token');
    return null;
  }
};

export const getUserRole = () => {
  const user = getUserFromToken();
  return user ? user.role : null;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};