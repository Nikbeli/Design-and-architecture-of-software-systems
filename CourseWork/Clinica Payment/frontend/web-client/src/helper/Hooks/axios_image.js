import axios from 'axios';

// Создаём инстанс axios
const apiImage = axios.create({
  baseURL: 'http://localhost:8988',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiImage;