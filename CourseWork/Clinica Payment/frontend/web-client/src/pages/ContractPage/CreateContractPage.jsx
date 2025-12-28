import React, { useEffect, useState } from 'react';
import api from '../../helper/axios_helper.js';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import './CreateContractPage.css';

function CreateContractPage() {
  const [searchParams] = useSearchParams();
  const { userId } = useParams();
  const [patientName, setPatientName] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); // Состояние для поискового запроса

  const [employees, setEmployees] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);

  const [medicalServices, setMedicalServices] = useState([]);
  const [selectedMedicalServiceIds, setSelectedMedicalServiceIds] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    if (userId) {
      api.get(`/users/${userId}`)
        .then(res => setPatientName(res.data.fullName))
        .catch(err => console.error('Ошибка при получении пользователя', err));
    }

    api.get('/admin/employees', { params: { page: 0, size: 20 } })
      .then(res => setEmployees(res.data.content))
      .catch(err => console.error('Ошибка при получении сотрудников', err));

    api.get('/medical_services', { params: { page: 0, size: 50 } })
      .then(res => setMedicalServices(res.data.content))
      .catch(err => console.error('Ошибка при получении мед. услуг', err));
  }, [userId]);

  const handleMedicalServiceToggle = (serviceId) => {
    setSelectedMedicalServiceIds(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        patient: Number(userId),
        employee: selectedEmployeeId ? Number(selectedEmployeeId) : null,
        doctor: selectedDoctorId ? Number(selectedDoctorId) : null,
        medicalServiceIds: selectedMedicalServiceIds.map(id => Number(id)),
      };

      console.log('Отправляем payload:', payload);
      await api.post('/contract', payload);
      alert('Договор успешно создан');
      navigate(`/contracts/${userId}`);
    } catch (err) {
      console.error('Ошибка при создании договора', err);
      alert('Ошибка при создании договора');
    }
  };

  // Фильтрация медицинских услуг по поисковому запросу
  const filteredMedicalServices = medicalServices.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="create-contract-page">
      <h2>Создание договора для пациента: {patientName}</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Сотрудник, оформляющий договор:</label>
          <select
            value={selectedEmployeeId || ''}
            onChange={e => setSelectedEmployeeId(e.target.value || null)}
          >
            <option value="">-- Выберите сотрудника --</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>
                {emp.fullName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Лечащий врач:</label>
          <select
            value={selectedDoctorId || ''}
            onChange={e => setSelectedDoctorId(e.target.value || null)}
          >
            <option value="">-- Выберите лечащего врача --</option>
            {employees.map(emp => (
              <option key={emp.id} value={emp.id}>
                {emp.fullName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Медицинские услуги:</label>
          {/* Добавляем поисковую строку */}
          <input
            type="text"
            placeholder="Поиск услуг..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="medical-service-search"
          />
          <div className="medical-service-list">
            {filteredMedicalServices.length > 0 ? (
              filteredMedicalServices.map(service => (
                <div key={service.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={selectedMedicalServiceIds.includes(service.id)}
                      onChange={() => handleMedicalServiceToggle(service.id)}
                    />
                    {service.name} ({service.price}₽)
                    {service.description && <span> - {service.description}</span>}
                  </label>
                </div>
              ))
            ) : (
              <p>Ничего не найдено</p>
            )}
          </div>
        </div>

        <button type="submit">Создать договор</button>
      </form>
    </div>
  );
}

export default CreateContractPage;