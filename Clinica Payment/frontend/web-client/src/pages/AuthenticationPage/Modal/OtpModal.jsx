import React, { useState } from 'react';
import './OtpModal.css';
import api from '../../../helper/axios_helper'; // путь подкорректируй, если нужен

const OtpModal = ({ email, onSuccess, onClose }) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!otp.trim()) {
      setError('Введите код');
      return;
    }

    try {
      setLoading(true);
      await api.post('/auth/verify-otp-forgot-password', { email, otp });
      onSuccess(); // переход к смене пароля
    } catch (err) {
      if (err.response?.status === 400) {
        setError('Неверный код или срок действия истёк');
      } else {
        setError('Ошибка соединения или сервера');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="otp-modal-overlay">
      <div className="otp-modal">
        <h3>Введите код</h3>
        <p>Код был отправлен на <strong>{email}</strong></p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
              setError('');
            }}
            placeholder="Введите код"
            maxLength={6}
            required
          />
          {error && <div className="otp-error">{error}</div>}
          <button type="submit" disabled={loading}>
            {loading ? 'Проверка...' : 'Подтвердить'}
          </button>
          <button type="button" className="close-btn" onClick={onClose}>
            Отмена
          </button>
        </form>
      </div>
    </div>
  );
};

export default OtpModal;
