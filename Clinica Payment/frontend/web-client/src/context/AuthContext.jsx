import React, { createContext, useEffect, useState } from 'react';
import api, { getAuthToken, setAuthToken } from '../helper/axios_helper';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState(null); // fullName + role
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      const token = getAuthToken();
      const email = localStorage.getItem('username'); // сохраняли на Login
      console.log('checkToken start', { token, email });

      if (!token || !email) {
        console.log('No token or email found');
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }

      setAuthToken(token);

      try {
        const validResponse = await api.get('/auth/valid-token', {
          params: { token: getAuthToken() }
        });
        console.log('Token valid:', validResponse.status);
        
        // Запрашиваем профиль пользователя
        const response = await api.get('/users/me');
        setUserInfo(response.data);

        setIsAuthenticated(true);
        console.log('Token valid, user info loaded', response.data);
      } catch (err) {
        console.error('Ошибка при получении данных пользователя', err);

        // Здесь сбросить авторизацию для всех ошибок, а не только 401
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        setAuthToken(null);
        setIsAuthenticated(false);
        setUserInfo(null);

      } finally {
        setLoading(false);
      }
    };

    checkToken();
  }, []);

  const login = async (token, email) => {
    localStorage.setItem('token', token);
    localStorage.setItem('username', email);
    setAuthToken(token);
    setIsAuthenticated(true);

    try {
      const response = await api.get('/users/me');
      setUserInfo(response.data);
    } catch (err) {
      console.error('Ошибка при получении данных пользователя');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setAuthToken(null);
    setIsAuthenticated(false);
    setUserInfo(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        loading,
        userInfo, // fullName, role
        login,
        logout
      }}
    >
      {loading ? <div>Загрузка...</div> : children}
    </AuthContext.Provider>
  );
};
