import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../helper/axios_helper.js';
import apiImage from '../helper/Hooks/axios_image.js';
import placeholderImg from '../assets/placeholder.jpg';
import './CatalogPage.css';

const CatalogPage = () => {
  const [services, setServices] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(12);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadServices(page, size);
  }, [page, size, search, minPrice, maxPrice]);

  const loadServices = (page, size) => {
    api.get('/medical_services', {
      params: {
        page,
        size,
        search,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
      },
    })
      .then((response) => {
        setServices(response.data.content);
        setTotalPages(response.data.totalPages);
        setError('');
      })
      .catch((error) => {
        console.error('Ошибка при получении услуг:', error);
        setError('Ошибка загрузки данных');
      });
  };

  const resetFilters = () => {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setPage(0);
  };

  return (
    <div className="catalog-container">
      <h1 className="catalog-title">Каталог медицинских услуг</h1>

      <div className="filter-bar">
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
        <button className="reset-button" onClick={resetFilters}>Сбросить фильтры</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="service-grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <img
              src={service.imageUrl ? `${apiImage.defaults.baseURL}${service.imageUrl}` : placeholderImg}
              alt={service.name}
              className="service-image"
            />
            <div className="service-info">
              <h4>{service.name}</h4>
              <p>{service.description}</p>
              <strong>{service.price.toFixed(2)} ₽</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button disabled={page === 0} onClick={() => setPage((prev) => prev - 1)}>Назад</button>
        {[...Array(totalPages)].map((_, i) => {
          if (i === 0 || i === totalPages - 1 || (i >= page - 1 && i <= page + 1)) {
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
          if ((i === 1 && page > 3) || (i === totalPages - 2 && page < totalPages - 4)) {
            return <span key={i} className="dots">...</span>;
          }
          return null;
        })}
        <button disabled={page + 1 >= totalPages} onClick={() => setPage((prev) => prev + 1)}>Далее</button>
      </div>
    </div>
  );
};

export default CatalogPage;