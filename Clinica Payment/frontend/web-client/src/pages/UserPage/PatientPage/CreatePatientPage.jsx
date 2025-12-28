import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../helper/axios_helper';
import './CreatePatientPage.css';

function CreatePatientPage() {
  const navigate = useNavigate();

  const [genders, setGenders] = useState([]);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    gender: '',
    fullName: '',
    phoneNumber: '',
    birthDate: '',
    residenceCity: '',
    passportNumber: '',
    passportDate: ''
  });

  useEffect(() => {
    // Получаем список гендеров из API
    api.get('/genders')
      .then(res => {
        setGenders(res.data);
        // По умолчанию выбрать первый гендер, если есть
        if (res.data.length > 0) {
          setFormData(fd => ({ ...fd, gender: res.data[0] }));
        }
      })
      .catch(err => {
        console.error('Ошибка загрузки гендеров', err);
      });
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(fd => ({ ...fd, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();

    // Можно добавить валидацию тут, если нужно

    api.post('/employee/users/createPatient', formData)
      .then(() => navigate('/patients'))
      .catch(() => alert('Ошибка при создании пациента'));
  };

  return (
    <form className="patient-form" onSubmit={handleSubmit}>
      <h2>Создание пациента</h2>

      <label>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="example@mail.com"
          required
        />
      </label>

      <label>
        Пароль
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Введите пароль"
          required
        />
      </label>

      <label>
        ФИО
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Иванов Иван Иванович"
          required
        />
      </label>

      <label>
        Телефон
        <input
          type="tel"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          placeholder="+79991234567"
          pattern="^(\+7|8)[ ]?\(?[0-9]{3}\)?[ ]?[0-9]{3}[ ]?[0-9]{2}[ ]?[0-9]{2}$"
          required
        />
      </label>

      <label>
        Город проживания
        <input
          type="text"
          name="residenceCity"
          value={formData.residenceCity}
          onChange={handleChange}
          placeholder="Москва"
          required
        />
      </label>

      <label>
        Номер паспорта
        <input
          type="text"
          name="passportNumber"
          value={formData.passportNumber}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '').slice(0, 10); // Только цифры, не более 10
            const formatted = value.length > 4
              ? `${value.slice(0, 4)} ${value.slice(4)}`
              : value;
            setFormData(fd => ({ ...fd, passportNumber: formatted }));
          }}
          placeholder="1234 567890"
          pattern="\d{4} \d{6}"
          required
        />
      </label>

      <label>
        Дата рождения
        <input
          type="date"
          name="birthDate"
          value={formData.birthDate}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Дата выдачи паспорта
        <input
          type="date"
          name="passportDate"
          value={formData.passportDate}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Пол
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          {genders.length === 0 && <option>Загрузка...</option>}
          {genders.map(g => (
            <option key={g} value={g}>{g === 'MALE' ? 'Мужской' : g === 'FEMALE' ? 'Женский' : g}</option>
          ))}
        </select>
      </label>

      <button type="submit" className="submit-button">Создать</button>
    </form>
  );
}

export default CreatePatientPage;
