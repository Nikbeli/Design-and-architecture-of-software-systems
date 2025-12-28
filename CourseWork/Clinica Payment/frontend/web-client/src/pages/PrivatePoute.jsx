import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PrivateRoute = ({ children, roles }) => {
  const { isAuthenticated, userInfo, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/loginPage" state={{ from: location }} replace />;
  }

   // Проверка ролей, если они указаны
  if (roles && !roles.includes(userInfo?.role)) {
    return <Navigate to="/" replace />;
    // Или можно перенаправлять на страницу "Доступ запрещен"
  }

  return children;
};

export default PrivateRoute;
