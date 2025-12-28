import React, { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setAuthToken } from '../../helper/axios_helper.js';
import { AuthContext } from '../../context/AuthContext.jsx';
import './OtpPage.css';

const OtpPage = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();
  const email = localStorage.getItem('username');
  const inputsRef = useRef([]);
  const { login } = useContext(AuthContext);

  // 60 секунд
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (inputsRef.current[0]) {
      inputsRef.current[0].focus();
    }
  }, []);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleChange = (e, index) => {
    const value = e.target.value;

    if (/^\d*$/.test(value) && value.length <= 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      setError('');

      if (value && index < 5 && inputsRef.current[index + 1]) {
        inputsRef.current[index + 1].focus();
      }

      // Убираем вызов handleSubmit() при заполнении последнего поля — пусть юзер нажмет кнопку
      // Если хочешь автоотправку, можно вернуть, но без тряски при вводе
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text/plain').slice(0, 6);
    if (/^\d{6}$/.test(pasteData)) {
      const pasteArray = pasteData.split('');
      setOtp(pasteArray);
      if (inputsRef.current[5]) {
        inputsRef.current[5].focus();
      }
    }
  };

  const handleSubmit = async () => {
    const fullOtp = otp.join('');
    if (fullOtp.length !== 6) {
      setError('Введите 6-значный код');
      triggerShake();
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post('/auth/token', {
        email,
        otp: fullOtp,
      });

      const token = response.data.token || response.data;
      setAuthToken(token);
      console.log(token);

      // Сохраняем токен и email в localStorage!
      localStorage.setItem('token', token);
      localStorage.setItem('username', email);

      await login(token, email);

      navigate('/catalog');

      // При успешном вводе ошибка и тряска не нужны
      setError('');
      setShake(false);

    } catch (err) {
      console.error('Ошибка подтверждения OTP:', err.response?.data || err.message);
      setError('Неверный код подтверждения');
      triggerShake();
      setOtp(['', '', '', '', '', '']);
      if (inputsRef.current[0]) {
        inputsRef.current[0].focus();
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
  let interval;
  if (!canResend && resendTimer > 0) {
    interval = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);
  } else if (resendTimer === 0) {
    setCanResend(true);
    clearInterval(interval);
  }

  return () => clearInterval(interval);
}, [canResend, resendTimer]);

  const handleResend = async () => {
  if (!email || !canResend) return;

  setIsLoading(true);
  setError('');

  try {
    await api.post('/auth/resend-otp', { email });
    setSuccess('Код повторно отправлен!');
    setTimeout(() => setSuccess(''), 3000);
    
    // Сброс таймера
    setCanResend(false);
    setResendTimer(60);
  } catch (err) {
    console.error('Ошибка при повторной отправке:', err.response?.data || err.message);
    setError('Не удалось отправить код. Попробуйте позже.');
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="otp-container">
      <div className={`otp-card ${shake ? 'shake' : ''}`}>
        <div className="otp-header">
          <h2>Подтверждение входа</h2>
          <p>Мы отправили код на {email}</p>
        </div>

        <div className="otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              ref={(el) => (inputsRef.current[index] = el)}
              className="otp-input"
              disabled={isLoading}
            />
          ))}
        </div>

        {error && <div className="otp-error">{error}</div>}
        {success && <div className="otp-success">{success}</div>}

        <button className="otp-button" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? <span className="otp-spinner"></span> : 'Подтвердить'}
        </button>

        <div className="otp-footer">
          <p>
               Не получили код?{' '}
    <button
      className="otp-resend"
      onClick={handleResend}
      disabled={!canResend || isLoading}
    >
      {canResend ? 'Отправить снова' : `Отправить через ${resendTimer}с`}
    </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;
