import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../helper/axios_helper';
import './CreateEmployeePage.css';

function CreateEmployeePage() {
  const navigate = useNavigate();

  const [genders, setGenders] = useState([]);
  const [positions, setPositions] = useState([]);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phoneNumber: '',
    gender: '',
    birthDate: '',
    residenceCity: '',
    workExperience: '',
    medicalPosition: ''
  });

  useEffect(() => {
    api.get('/genders')
      .then(res => {
        setGenders(res.data);
        if (res.data.length > 0) {
          setFormData(fd => ({ ...fd, gender: res.data[0] }));
        }
      })
      .catch(err => console.error('Ошибка загрузки гендеров', err));

    api.get('/medical-position')
      .then(res => {
        setPositions(res.data);
        if (res.data.length > 0) {
          setFormData(fd => ({ ...fd, medicalPosition: res.data[0] }));
        }
      })
      .catch(err => console.error('Ошибка загрузки должностей', err));
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(fd => ({ ...fd, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();

    api.post('/admin/users/employee', formData)
      .then(() => navigate('/employees'))
      .catch(() => alert('Ошибка при создании сотрудника'));
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2>Создание сотрудника</h2>

      <label>Email
        <input type="email" name="email" value={formData.email}
               onChange={handleChange} placeholder="example@mail.com" required />
      </label>

      <label>Пароль
        <input type="password" name="password" value={formData.password}
               onChange={handleChange} placeholder="Введите пароль" required />
      </label>

      <label>ФИО
        <input type="text" name="fullName" value={formData.fullName}
               onChange={handleChange} placeholder="Иванов Иван Иванович" required />
      </label>

      <label>Телефон
        <input type="tel" name="phoneNumber" value={formData.phoneNumber}
               onChange={handleChange} placeholder="+7 (999) 123-45-67"
               pattern="^(\+7|8)[ ]?\(?[0-9]{3}\)?[ ]?[0-9]{3}[ ]?[0-9]{2}[ ]?[0-9]{2}$" required />
      </label>

      <label>Город проживания
        <input type="text" name="residenceCity" value={formData.residenceCity}
               onChange={handleChange} placeholder="Москва" required />
      </label>

      <label>Опыт работы (лет)
        <input type="number" name="workExperience" value={formData.workExperience}
               onChange={handleChange} min="0" max="100" required />
      </label>

      <label>Дата рождения
        <input type="date" name="birthDate" value={formData.birthDate}
               onChange={handleChange} required />
      </label>

      <label>Пол
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          {genders.map(g => (
            <option key={g} value={g}>{g === 'MALE' ? 'Мужской' : g === 'FEMALE' ? 'Женский' : g}</option>
          ))}
        </select>
      </label>

      <label>Должность
        <select name="medicalPosition" value={formData.medicalPosition} onChange={handleChange} required>
          {positions.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </label>

      <button type="submit" className="submit-button">Создать</button>
    </form>
  );
}

export default CreateEmployeePage;
