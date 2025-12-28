import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../helper/axios_helper.js';
import './ResetPasswordPage.css';

const ResetPasswordPage = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const { state } = useLocation();

  const email = state?.email;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    try {
      await api.post('/auth/reset-password', {
        email,
        newPassword
      });

      setSuccess('Пароль успешно изменён');
      setTimeout(() => navigate('/loginPage'), 2000);
    } catch (err) {
      console.error(err);
      setError('Не удалось сменить пароль');
    }
  };

  return (
    <div className="reset-container">
      <div className="reset-card">
        <h2>Сброс пароля</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            placeholder="Новый пароль"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Повторите пароль"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          {error && <div className="reset-error">{error}</div>}
          {success && <div className="reset-success">{success}</div>}
          <button type="submit">Сменить пароль</button>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
