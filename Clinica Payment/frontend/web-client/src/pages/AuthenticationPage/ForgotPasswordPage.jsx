// src/pages/ForgotPasswordPage.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../helper/axios_helper.js';
import OtpModal from './Modal/OtpModal';
import './ForgotPasswordPage.css';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(''); // для успешного сообщения
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setError('Пожалуйста, введите email');
      return;
    }

    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      await api.post('/auth/forgot-password', { email });
      setMessage('Код для сброса пароля отправлен на ваш email');

      // показать модалку после отправки кода
      setShowOtpModal(true);
    } catch (err) {
      console.error(err);
      setError('Ошибка при отправке запроса. Попробуйте снова.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpSuccess = () => {
    setShowOtpModal(false);
    navigate('/reset-password', { state: { email } });
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <div className="forgot-header">
          <h2>Восстановление пароля</h2>
          <p>Введите ваш email для получения кода сброса пароля</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
                setMessage('');
              }}
              placeholder="example@mail.com"
              required
            />
          </div>
          
          {error && <div className="forgot-error">{error}</div>}
          {message && <div className="forgot-message">{message}</div>}

          <button type="submit" className="forgot-button" disabled={isLoading}>
            {isLoading ? 'Отправка...' : 'Отправить код'}
          </button>
        </form>
      </div>
      {showOtpModal && (
        <OtpModal email={email} onSuccess={handleOtpSuccess} onClose={() => setShowOtpModal(false)} />
      )}
    </div>
  );
};

export default ForgotPasswordPage;
