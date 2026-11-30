import axios from 'axios';

const API_USERS = '/api/users/';
const API_TX = '/api/transactions/';

export const registerUser = async (userData) => {
  const response = await axios.post(API_USERS, userData);
  if (response.data) {
    localStorage.setItem('spendwise_user', JSON.stringify(response.data));
  }
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await axios.post(API_USERS + 'login', userData);
  if (response.data) {
    localStorage.setItem('spendwise_user', JSON.stringify(response.data));
  }
  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem('spendwise_user');
};

const authConfig = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const getTransactions = async (token, type = 'all') => {
  const query = type && type !== 'all' ? `?type=${type}` : '';
  const response = await axios.get(API_TX + query, authConfig(token));
  return response.data;
};

export const createTransaction = async (txData, token) => {
  const response = await axios.post(API_TX, txData, authConfig(token));
  return response.data;
};

export const deleteTransaction = async (id, token) => {
  const response = await axios.delete(API_TX + id, authConfig(token));
  return response.data;
};