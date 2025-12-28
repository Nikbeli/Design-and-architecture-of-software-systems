import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../../helper/axios_helper.js';
import './EmployeeListPage.css';

function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
      const response = await api.get(`/admin/employees`, {
        params: {
          search,
          page,
          size: 10,
        },
      });
      setEmployees(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (err) {
      console.error('Ошибка при получении сотрудников', err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search, page]);

  const handleDelete = async (email) => {
    if (window.confirm('Вы уверены, что хотите удалить пациента?')) {
      try {
        await api.delete(`/employee/users/${email}`);
        fetchEmployees();
      } catch (err) {
        console.error('Ошибка при удалении пациента', err);
      }
    }
  };

  const handleUpdate = (id) => {
    navigate(`/employee/update/${id}`);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 0 && newPage < totalPages) {
      setPage(newPage);
    }
  };

  const openModal = (employee) => {
    setSelectedEmployee(employee);
  };

  const closeModal = () => {
    setSelectedEmployee(null);
  };

  return (
    <div className="employee-page">
      <h2 style={{ textAlign: 'center' }}>Сотрудники</h2>

      <div className="centered">
        <Link to="/employee/create" className="create-link">
          Добавить сотрудника
        </Link>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="Поиск по email или имени"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(0);
        }}
      />

      <div className="table-container">
        <table className="responsive-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>ФИО</th>
              <th>Должность</th>
              <th>Подробнее</th>
              <th>Обновление</th>
              <th>Удаление</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.email}</td>
                <td>{emp.fullName}</td>
                <td>{emp.medicalPosition}</td>
                <td>
                  <button
                    className="action-button details"
                    onClick={() => openModal(emp)}
                    title="Подробнее"
                  >
                    Подробнее
                  </button>
                </td>
                <td>
                  <button
                    className="action-button update"
                    onClick={() => handleUpdate(emp.id)}
                  >
                    Обновить
                  </button>
                </td>
                <td className="actions-cell">
                  <button
                    className="action-button delete"
                    onClick={() => handleDelete(emp.email)}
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
        <span>
          Страница {page + 1} из {totalPages}
        </span>
        <button onClick={() => handlePageChange(page + 1)} disabled={page + 1 >= totalPages}>
          Вперёд
        </button>
      </div>

      {/* Модальное окно */}
      {selectedEmployee && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Информация о сотруднике</h3>
            <p><strong>Email:</strong> {selectedEmployee.email}</p>
            <p><strong>ФИО:</strong> {selectedEmployee.fullName}</p>
            <p><strong>Телефон:</strong> {selectedEmployee.phoneNumber}</p>
            <p><strong>Пол:</strong> {selectedEmployee.gender}</p>
            <p><strong>Роль:</strong> {selectedEmployee.role}</p>
            <p><strong>Дата рождения:</strong> {selectedEmployee.birthDate}</p>
            <p><strong>Город:</strong> {selectedEmployee.residenceCity}</p>
            <p><strong>Стаж:</strong> {selectedEmployee.workExperience ?? '-'}</p>
            <p><strong>Должность:</strong> {selectedEmployee.medicalPosition ?? '-'}</p>
            <button className="modal-close-button" onClick={closeModal}>
              Закрыть
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmployeeListPage;
