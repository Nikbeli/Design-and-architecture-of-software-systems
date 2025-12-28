import React, { useState, useEffect } from 'react';
import api from '../../helper/axios_helper.js';
import './CreateMedicalServicePage.css';
import { useNavigate } from 'react-router-dom';

const CreateMedicalServicePage = () => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: ''
  });
  const [image, setImage] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/categories')
      .then(res => setCategories(res.data))
      .catch(err => setError('Ошибка загрузки категорий: ' + err.message));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'price') {
      setForm(prev => ({ ...prev, [name]: value === '' ? '' : Number(value) }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5 MB

    if (!validTypes.includes(file.type)) {
      setError('Файл должен быть изображением (jpeg/png/webp)');
      return;
    }

    if (file.size > maxSize) {
      setError('Размер изображения не должен превышать 5 МБ');
      return;
    }

    setImage(file);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      const jsonBlob = new Blob([JSON.stringify(form)], { type: 'application/json' });

      formData.append('info', jsonBlob);
      if (image) formData.append('image', image);

      await api.post('/admin/medical_service', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // Очистка формы и переход
      setForm({ name: '', description: '', price: '', category: '' });
      setImage(null);
      navigate('/medicalservicelist');
    } catch (err) {
      setError('Ошибка при создании услуги: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-medical-service-container">
      <h2>Создание медицинской услуги</h2>
      <form onSubmit={handleSubmit} className="medical-service-form">

        <label>Название:</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />

        <label>Описание:</label>
        <textarea name="description" value={form.description} onChange={handleChange} required />

        <label>Цена (₽):</label>
        <input type="number" name="price" value={form.price} onChange={handleChange} step="0.01" min="0" required />

        <label>Категория:</label>
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="">Выберите категорию</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <label>Изображение (необязательно):</label>
        <input type="file" accept="image/*" onChange={handleFileChange} />
        {image && (
          <div className="image-preview">
            <p>Выбран файл: {image.name}</p>
            <img src={URL.createObjectURL(image)} alt="preview" style={{ maxWidth: '200px', marginTop: '10px' }} />
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Создание...' : 'Создать услугу'}
        </button>
      </form>
    </div>
  );
};

export default CreateMedicalServicePage;
