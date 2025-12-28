import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../helper/axios_helper';
import apiImage from '../../helper/Hooks/axios_image';
import placeholderImg from '../../assets/placeholder.jpg';
import './UpdateMedicalServicePage.css';

const UpdateMedicalServicePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '',
        description: '',
        price: '',
        category: ''
    });
    const [image, setImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState('');
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get(`/medical_service/${id}`)
            .then(res => {
                setForm({
                    name: res.data.name,
                    description: res.data.description,
                    price: res.data.price,
                    category: res.data.category
                });
                setPreviewUrl(res.data.imageUrl ? `${apiImage.defaults.baseURL}${res.data.imageUrl}` : '');

            })
            .catch(() => setError('Ошибка загрузки данных услуги'));

        api.get('/categories')
            .then(res => setCategories(res.data))
            .catch(() => setError('Ошибка загрузки категорий'));
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
        const maxSize = 5 * 1024 * 1024;

        if (!validTypes.includes(file.type)) {
            setError('Файл должен быть изображением (jpeg/png/webp)');
            return;
        }
        if (file.size > maxSize) {
            setError('Размер изображения не должен превышать 5 МБ');
            return;
        }

        setImage(file);
        setPreviewUrl(URL.createObjectURL(file));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const formData = new FormData();
            const jsonBlob = new Blob([JSON.stringify(form)], { type: 'application/json' });

            formData.append('info', jsonBlob);
            if (image) formData.append('image', image);

            await api.put(`/admin/medical_service/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            navigate('/medicalservicelist');
        } catch (err) {
            setError('Ошибка при обновлении услуги: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="update-medical-service-container">
            <h2>Обновление медицинской услуги</h2>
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

                <label>Изображение:</label>
                <input type="file" accept="image/*" onChange={handleFileChange} />
                {previewUrl && (
                    <div className="image-preview">
                        <p>Предпросмотр:</p>
                        <img src={previewUrl ? previewUrl : placeholderImg } />
                    </div>
                )}

                {error && <div className="error-message">{error}</div>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Обновление...' : 'Обновить услугу'}
                </button>
            </form>
        </div>
    );
};

export default UpdateMedicalServicePage;
