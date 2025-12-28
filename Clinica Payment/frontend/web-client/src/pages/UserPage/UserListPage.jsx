import React, { useEffect, useState } from 'react';
import api from '../../helper/axios_helper.js';
import './UserListPage.css';

function UserListPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/admin/users', {
        params: { search, page, size: 5 },
      });
      setUsers(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (err) {
      console.error('Ошибка при получении пользователей', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, page]);

  const handleDelete = async (email) => {
    if (!window.confirm(`Удалить пользователя с email ${email}?`)) return;
    try {
      await api.delete(`/admin/users/${email}`);
      fetchUsers();
    } catch (err) {
      console.error('Ошибка при удалении пользователя', err);
    }
  };

  const formatPhoneNumber = (number) => {
    const digits = number.replace(/\D/g, '');
    const core = digits.length === 11 && (digits.startsWith('8') || digits.startsWith('7'))
      ? digits.slice(1)
      : digits;
    if (core.length !== 10) return number;
    return `+7 (${core.slice(0, 3)}) ${core.slice(3, 6)}-${core.slice(6, 8)}-${core.slice(8, 10)}`;
  };

  const openModal = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedUser(null);
    setShowModal(false);
  };

  return (
    <div className="user-list-page">
      <h2>Список пользователей</h2>
      <input
        type="text"
        placeholder="Поиск по email или паспорту"
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="search-input"
      />

      {isLoading ? (
        <p>Загрузка...</p>
      ) : (
        <div className="table-container">
          <table className="user-table">
            <thead>
              <tr>
                <th>ФИО</th>
                <th>Email</th>
                <th>Телефон</th>
                <th>Роль</th>
                <th>Паспорт</th>
                <th>Подробнее</th>
                <th>Удалить</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="fade-in">
                  <td>{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>{user.phoneNumber}</td>
                  <td>{user.role}</td>
                  <td>{user.passportNumber?.substring(0, 4)} {user.passportNumber?.substring(4)}</td>
                  <td>
                    <button className="detail-btn" onClick={() => openModal(user)}>Подробнее</button>
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(user.email)}>Удалить</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <button disabled={page === 0} onClick={() => setPage(prev => prev - 1)}>Назад</button>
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
            <button disabled={page + 1 >= totalPages} onClick={() => setPage(prev => prev + 1)}>Далее</button>
          </div>
          <span>Страница {page + 1} из {totalPages}</span>
        </div>
      )}

      {showModal && selectedUser && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>Подробности</h3>
            <p><strong>Номер телефона:</strong> {formatPhoneNumber(selectedUser.phoneNumber)} </p>
            <p><strong>Пол:</strong> {selectedUser.gender}</p>
            <p><strong>Дата рождения:</strong> {selectedUser.birthDate}</p>
            <p><strong>Паспорт:</strong> {selectedUser.passportNumber?.substring(0, 4)} {selectedUser.passportNumber?.substring(4)}</p>
            <p><strong>Дата выдачи:</strong> {selectedUser.passportDate}</p>
            <p><strong>Город проживания:</strong> {selectedUser.residenceCity}</p>
            <button onClick={closeModal}>Закрыть</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserListPage;
