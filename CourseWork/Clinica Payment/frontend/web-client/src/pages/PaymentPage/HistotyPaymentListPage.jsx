import React, { useEffect, useState } from 'react';
import api from '../../helper/axios_helper.js';
import useAuth from '../../helper/Hooks/useAuth.js';

function HistoryPaymentListPage() {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/payments/history', {
      params: {
        patientId: user.id,
        page: 0,
        size: 20
      }
    }).then(res => {
      setPayments(res.data.content);
      setLoading(false);
    }).catch(err => {
      console.error('Ошибка при загрузке текущих платежей', err);
      alert('Не удалось загрузить текущие платежи');
      setLoading(false);
    });
  }, [user.id]);

    // Функция для перевода методов оплаты
    const translatePaymentMethod = (method) => {
        switch(method) {
            case 'Cash': return 'Наличные';
            case 'Card': return 'Банковская карта';
            case 'Transfer': return 'Банковский перевод';
            default: return method;
        }
    };

    const translateStatus = (status) => {
        switch(status) {
            case 'Pending': return 'В ожидании';
            case 'Confirmed': return 'Подтверждён';
            case 'Rejected': return 'Отклонён';
            default: return status;
        }
    };

  return (
    <div className="payments-page">
      <h2>Текущие платежи</h2>
      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <table className="payments-table">
          <thead>
            <tr>
              <th>№</th>
              <th>Метод</th>
              <th>Статус</th>
              <th>Дата</th>
              <th>Сумма</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, i) => (
              <tr key={p.id}>
                <td>{i + 1}</td>
                <td>{translatePaymentMethod(p.method)}</td>
                <td>{translateStatus(p.status)}</td>
                <td>{new Date(p.paidAt).toLocaleString()}</td>
                <td>{p.amount} ₽</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default HistoryPaymentListPage;
