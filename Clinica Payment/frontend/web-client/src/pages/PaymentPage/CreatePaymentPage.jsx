import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../helper/axios_helper';
import './CreatePaymentPage.css';

function CreatePaymentPage() {
    const { contractId } = useParams();
    const navigate = useNavigate();
    const [method, setMethod] = useState('');
    const [methods, setMethods] = useState([]);

    useEffect(() => {
        api.get('/paymentMethods')
            .then(res => {
                setMethods(res.data);
                setMethod(res.data[0] || '');
            })
            .catch(err => {
                console.error('Ошибка при загрузке методов оплаты', err);
                alert('Ошибка при загрузке методов оплаты');
            });
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/payment', {
                contract: Number(contractId),
                method,
            });
            alert('Платёж создан');
            navigate('/catalog');
        } catch (err) {
            console.error('Ошибка при создании платежа', err);
            alert('Не удалось создать платёж. Заявка на платёж уже создана');
        }
    };

      // Функция для перевода методов оплаты
    const translatePaymentMethod = (method) => {
        switch(method) {
            case 'Cash': return 'Наличные';
            case 'Card': return 'Банковская карта';
            case 'Transfer': return 'Банковский перевод';
            default: return method;
        }
    };

    return (
        <div className="create-payment-page">
            <h2>Создание платежа для договора #{contractId}</h2>
            <form onSubmit={handleSubmit}>
                <label>Метод оплаты:</label>
                <select value={method} onChange={(e) => setMethod(e.target.value)}>
                    {methods.map((m) => (
                        <option key={m} value={m}>{translatePaymentMethod(m)}</option>
                    ))}
                </select>
                <button type="submit" disabled={!method}>Создать платёж</button>
            </form>
        </div>
    );
}

export default CreatePaymentPage;
