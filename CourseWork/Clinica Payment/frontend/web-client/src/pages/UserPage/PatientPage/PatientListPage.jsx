import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../../helper/axios_helper.js';
import './PatientListPage.css';

function PatientListPage() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedPatient, setSelectedPatient] = useState(null); // для модалки
  const navigate = useNavigate();

  const fetchPatients = async () => {
    try {
      const response = await api.get(`/employee/patients`, {
        params: {
          search,
          page,
          size: 5,
        },
      });
      setPatients(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (err) {
      console.error('Ошибка при получении пациентов', err);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [search, page]);

  const handleDelete = async (email) => {
    if (window.confirm('Вы уверены, что хотите удалить пациента?')) {
      try {
        await api.delete(`/employee/users/${email}`);
        fetchPatients();
      } catch (err) {
        console.error('Ошибка при удалении пациента', err);
      }
    }
  };

  const handleUpdate = (id) => {
    navigate(`/patient/update/${id}`);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setPage(newPage);
    }
  };

  const openModal = (patient) => {
    setSelectedPatient(patient);
  };

  const closeModal = () => {
    setSelectedPatient(null);
  };

  const openContract = (userId) => {
    navigate(`/contracts/${userId}`)
  };

  const formatPhoneNumber = (number) => {
    // Удаляем всё кроме цифр
    const digits = number.replace(/\D/g, '');

    // Приводим к 10 цифрам (если начинается с 8 или +7 — удаляем)
    const core = digits.length === 11 && (digits.startsWith('8') || digits.startsWith('7'))
      ? digits.slice(1)
      : digits;

    if (core.length !== 10) return number; // Если не 10 цифр, возвращаем как есть

    return `+7 (${core.slice(0, 3)}) ${core.slice(3, 6)}-${core.slice(6, 8)}-${core.slice(8, 10)}`;
  };

  return (
    <div className="patient-page">
      <h2 style={{ textAlign: 'center' }}>Пациенты</h2>

      <div className="centered">
        <Link to="/patient/create" className="create-link">
          Добавить пациента
        </Link>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="Поиск по email, паспорту или имени"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(0); // сброс страницы при поиске
        }}
      />

      <div className="table-container">
        <table className="responsive-table">
          <thead>
            <tr>
              <th>ФИО</th>
              <th>Email</th>
              <th>Паспорт</th>
              <th>Подробнее</th>
              <th>Договора</th>
              <th>Обновление</th>
              <th>Удаление</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((user) => (
              <tr key={user.id}>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.passportNumber?.substring(0, 4)} {user.passportNumber?.substring(4)}</td>
                <td>
                  <button
                    className="action-button details"
                    onClick={() => openModal(user)}
                    title="Подробнее"
                  >
                    Подробнее
                  </button>
                </td>
                  <td>
                  <button
                    className="action-button details"
                    onClick={() => openContract(user.id)}
                    title="Договора"
                  >
                    Договора
                  </button>
                </td>
                <td>
                  <button
                    className="action-button update"
                    onClick={() => handleUpdate(user.id)}
                  >
                    Обновить
                  </button>
                </td>
                <td className="actions-cell">
                  <button
                    className="action-button delete"
                    onClick={() => handleDelete(user.email)}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button onClick={() => handlePageChange(page - 1)} disabled={page === 0}>
          Назад
        </button>
        {/* Кнопки для конкретных страниц */}
                 {/* Кнопки для конкретных страниц */}
            {[...Array(totalPages)].map((_, i) => {
              // Отображаем: - первую страницу - последнюю страницу - текущую ± 2
              if (
                i === 0 || // первая
                i === totalPages - 1 || // последняя
                (i >= page - 1 && i <= page + 1) // ±2 от текущей
              ) {
                return (
                  <button
                    key={i}
                    className={i === page ? 'active-page' : ''}
                    onClick={() => setPage(i)}
                  >
                    {i + 1}
                  </button>
                );
              }

              // Вставляем "..." если между кнопками большой разрыв
              if (
                (i === 1 && page > 3) || // между первой и текущей
                (i === totalPages - 2 && page < totalPages - 4)
              ) {
                return <span key={i} className="dots">...</span>;
              }

              return null;
            })}

        <button onClick={() => handlePageChange(page + 1)} disabled={page + 1 >= totalPages}>
          Вперёд
        </button>
      </div>
              <div>
          Страница {page + 1} из {totalPages}
        </div>

      {/* Модальное окно */}
      {selectedPatient && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()} // чтобы клик по модалке не закрывал её
          >
            <h3>Информация о пациенте</h3>
            <p>
              <strong>ФИО:</strong> {selectedPatient.fullName}
            </p>
            <p>
              <strong>Email:</strong> {selectedPatient.email}
            </p>
            <p>
              <strong>Пол:</strong> {selectedPatient.gender}
            </p>
            <p>
              <strong>Номер телефона:</strong> {formatPhoneNumber(selectedPatient.phoneNumber)}
            </p>
            <p>
              <strong>Номер паспорта:</strong> {selectedPatient.passportNumber?.substring(0, 4)} {selectedPatient.passportNumber?.substring(4)}
            </p>
            <p>
              <strong>Дата паспорта:</strong> {selectedPatient.passportDate || '—'}
            </p>
            <p>
              <strong>Дата рождения:</strong> {selectedPatient.birthDate}
            </p>
            <p>
              <strong>Город:</strong> {selectedPatient.residenceCity}
            </p>
            <button className="modal-close-button" onClick={closeModal}>
              Закрыть
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientListPage;
