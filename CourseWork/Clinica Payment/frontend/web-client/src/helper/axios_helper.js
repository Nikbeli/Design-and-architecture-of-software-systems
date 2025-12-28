import axios from 'axios';

const TOKEN_KEY = 'token';

export const getAuthToken = () => localStorage.getItem(TOKEN_KEY);

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
  updateAuthHeader(); 
};

// Создаём инстанс axios
const api = axios.create({
  baseURL: 'http://localhost:8988/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Функция для обновления заголовка Authorization
export const updateAuthHeader = () => {
  const token = getAuthToken();
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

// Изначально обновляем заголовок, если токен уже есть в localStorage
updateAuthHeader();

// Перехватчик запросов для добавления токена (дополнительно к дефолтному заголовку)
// можно убрать, если используешь updateAuthHeader
// api.interceptors.request.use(config => {
//   const token = getAuthToken();
//   if (token) {
//     config.headers['Authorization'] = `Bearer ${token}`;
//   }
//   return config;
// });

// Перехватчик ответов для обработки ошибок авторизации
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {

      console.warn('Unauthorized! Token might be expired.');
    }
    return Promise.reject(error);
  }
);

export default api;
