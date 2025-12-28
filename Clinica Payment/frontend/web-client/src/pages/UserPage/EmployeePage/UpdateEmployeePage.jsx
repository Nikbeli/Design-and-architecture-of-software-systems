import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../helper/axios_helper';

function UpdateEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [genders, setGenders] = useState([]);
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    // Получаем сотрудника
    api.get(`/admin/employee/${id}`)
      .then(res => { setEmployee(res.data)
      console.log('Загруженный сотрудник:', res.data)})
      .catch(err => console.error('Ошибка при загрузке сотрудника:', err));

    // Получаем список гендеров
    api.get('/genders')
      .then(res => setGenders(res.data))
      .catch(() => setGenders(['MALE', 'FEMALE']));

    // Получаем список должностей
    api.get('/medical-position')
      .then(res => setPositions(res.data))
      .catch(err => console.error('Ошибка при загрузке должностей:', err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.put(`/admin/employee/${id}`, employee)
      .then(() => navigate('/employees'))
      .catch(() => alert('Ошибка при обновлении сотрудника'));
  };

  if (!employee) return <p>Загрузка...</p>;

  const fields = [
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'password', label: 'Пароль', type: 'password' },
    { name: 'fullName', label: 'ФИО', type: 'text' },
    { name: 'phoneNumber', label: 'Телефон', type: 'tel' },
    { name: 'residenceCity', label: 'Город проживания', type: 'text' },
    { name: 'workExperience', label: 'Опыт работы (лет)', type: 'number' }
  ];

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2>Обновление сотрудника</h2>

      {fields.map(({ name, label, type }) => (
        <div key={name} className="form-group">
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            name={name}
            type={type}
            value={employee[name] || ''}
            onChange={handleChange}
            required
          />
        </div>
      ))}

      <div className="form-group">
        <label htmlFor="birthDate">Дата рождения</label>
        <input
          id="birthDate"
          type="date"
          name="birthDate"
          value={employee.birthDate || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="gender">Пол</label>
        <select
          id="gender"
          name="gender"
          value={employee.gender || ''}
          onChange={handleChange}
          required
        >
          {genders.map(g => (
            <option key={g} value={g}>
              {g === 'MALE' ? 'Мужской' : g === 'FEMALE' ? 'Женский' : g}
            </option>
          ))}
        </select>
      </div>

       <div className="form-group">
        <label htmlFor="medicalPosition">Должность</label>
        <select
          id="medicalPosition"
          name="medicalPosition"
          value={employee.medicalPosition ?? ''}
          onChange={handleChange}
          required
        >
          <option value="" disabled>Выберите должность</option>
          {positions.map(pos => (
            <option key={pos} value={pos}>
              {pos}
            </option>
          ))}
        </select>
      </div>

      <button type="submit">Сохранить</button>
    </form>
  );
}

export default UpdateEmployeePage;
