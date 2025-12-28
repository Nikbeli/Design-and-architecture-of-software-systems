import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../helper/axios_helper.js';
import './MedicalServiceList.css';

const MedicalServiceListPage = () => {
  const [services, setServices] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    loadServices(page, size);
  }, [page, size, search, minPrice, maxPrice]);

  const loadServices = (page, size) => {
    api.get('/medical_services', { params: { page, size, search,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined, } })
      .then(response => {
        setServices(response.data.content);
        setTotalPages(response.data.totalPages);
        setError('');
      })
      .catch(error => {
        console.error('Ошибка при получении услуг:', error);
        setError('Ошибка загрузки данных');
      });
  };

  const handleCreateClick = () => {
    navigate('/medicalservicelist/create');
  };

  // Заготовки для обновления и удаления, если нужно реализовать:
  const handleUpdateClick = (id) => {
    navigate(`/medicalservicelist/update/${id}`);
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить услугу?')) return;
    try {
      await api.delete(`/admin/medical_service/${id}`);
      // После удаления перезагрузим список
      loadServices(page, size);
    } catch (err) {
      alert('Ошибка при удалении: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="service-list-container">
      <h1 className="service-title">Медицинские услуги</h1> 

<div className="filter-controls">
  <input
    type="text"
    placeholder="Поиск по названию..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
  <input
    type="number"
    placeholder="Мин. цена"
    value={minPrice}
    onChange={(e) => setMinPrice(e.target.value)}
    min="0"
  />
  <input
    type="number"
    placeholder="Макс. цена"
    value={maxPrice}
    onChange={(e) => setMaxPrice(e.target.value)}
    min="0"
  />
</div>

      <button className="create-button" onClick={handleCreateClick}>
        Добавить услугу
      </button>

      {error && <div className="error-message">{error}</div>}

      <table className="service-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Цена (₽)</th>
            <th>Описание</th>
            <th>Обновление</th>
            <th>Удаление</th>
          </tr>
        </thead>
        <tbody>
          {services.map(service => (
            <tr key={service.id}>
              <td>{service.id}</td>
              <td>{service.name}</td>
              <td>{service.price.toFixed(2)}</td>
              <td>{service.description}</td>
              <td>
                <button onClick={() => handleUpdateClick(service.id)}>Обновить</button>
              </td>
              <td>
                <button onClick={() => handleDeleteClick(service.id)}>Удалить</button>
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
  );
};

export default MedicalServiceListPage;
