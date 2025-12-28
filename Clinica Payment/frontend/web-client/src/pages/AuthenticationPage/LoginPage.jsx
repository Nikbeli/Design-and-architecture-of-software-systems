import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api, { setAuthToken } from '../../helper/axios_helper.js';
import './LoginPage.css';
import { FiEye, FiEyeOff } from 'react-icons/fi'; // Импорт иконок

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError('Пожалуйста, заполните все поля');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post('/auth/login', {
        email: username,
        password
      });

      const token = response.data.token;
      setAuthToken(token);
      localStorage.setItem('username', username);

      setIsLoading(false);
      setTimeout(() => navigate('/otp'), 1000);
    } catch (err) {
      console.error(err);
      setError('Неверный логин или пароль');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <div className={`login-card ${shake ? 'shake' : ''}`}>
        <div className="login-header">
          <h2>Добро пожаловать</h2>
          <p>Введите свои данные для входа</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group password-input">
            <label>Email</label>
            <input
              type="email"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              placeholder="example@mail.com"
              required
            />
          </div>

          <div className="form-group ">
            <label>Пароль</label>
            <div className="password-wrapper password-input">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="••••••••"
                required
              />
              <span
                className="password-toggle"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={isLoading}>
            {isLoading ? (
              <span className="spinner"></span>
            ) : (
              'Войти'
            )}
          </button>
        </form>

        <div className="login-footer">
          <Link to="/forgot-password" className="forgot-password">Забыли пароль?</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;