import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../helper/axios_helper';

function UpdatePatientPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [genders, setGenders] = useState([]);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    // Получаем пациента
    api.get(`/employee/patient/${id}`)
      .then(res => setPatient(res.data))
      .catch(err => console.error('Ошибка при загрузке пациента:', err));

    // Получаем список гендеров (или просто жестко задаём)
    api.get('/genders') // пример, если есть такой эндпоинт
      .then(res => setGenders(res.data))
      .catch(() => setGenders(['Мужской', 'Женский'])); // fallback

    // Получаем роли
    api.get('/roles') // пример эндпоинта для ролей
      .then(res => setRoles(res.data))
      .catch(() => setRoles(['PATIENT', 'EMPLOYEE', 'ADMIN'])); // fallback
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPatient({ ...patient, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.put(`/employee/users/${id}`, patient)
      .then(() => navigate('/patients'))
      .catch(err => alert('Ошибка при обновлении'));
  };

  if (!patient) return <p>Загрузка...</p>;

  // Массив с полями для map + подписи
  const fields = [
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'password', label: 'Пароль', type: 'password' },
    { name: 'fullName', label: 'ФИО', type: 'text' },
    { name: 'phoneNumber', label: 'Телефон', type: 'tel' },
    { name: 'residenceCity', label: 'Город проживания', type: 'text' },
    { name: 'passportNumber', label: 'Номер паспорта', type: 'text' },
  ];

  return (
    <form className="patient-form" onSubmit={handleSubmit}>
      <h2>Обновить пациента</h2>

      {fields.map(({ name, label, type }) => (
        <div key={name} className="form-group">
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            name={name}
            type={type}
            value={patient[name] || ''}
            onChange={handleChange}
            required
          />
        </div>
      ))}

      <div className="form-group">
        <label htmlFor="gender">Пол</label>
        <select
          id="gender"
          name="gender"
          value={patient.gender || ''}
          onChange={handleChange}
          required
        >
          {genders.length === 0 && <option>Загрузка...</option>}
          {genders.map(g => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="birthDate">Дата рождения</label>
        <input
          id="birthDate"
          type="date"
          name="birthDate"
          value={patient.birthDate || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="passportDate">Дата выдачи паспорта</label>
        <input
          id="passportDate"
          type="date"
          name="passportDate"
          value={patient.passportDate || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="role">Роль</label>
        <select
          id="role"
          name="role"
          value={patient.role || ''}
          onChange={handleChange}
          required
        >
          {roles.length === 0 && <option>Загрузка...</option>}
          {roles.map(r => (
            <option key={r} value={r}>
              {r === 'PATIENT' ? 'Пациент' : r === 'EMPLOYEE' ? 'Сотрудник' : r === 'ADMIN' ? 'Администратор' : r}
            </option>
          ))}
        </select>
      </div>

      <button type="submit">Сохранить</button>
    </form>
  );
}

export default UpdatePatientPage;
