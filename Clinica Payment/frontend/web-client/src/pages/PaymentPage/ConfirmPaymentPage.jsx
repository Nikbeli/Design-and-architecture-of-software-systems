import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../helper/axios_helper';
import './ConfirmPaymentPage.css';

function ConfirmPaymentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return alert("Выберите файл для загрузки");

    const formData = new FormData();
    formData.append("file", file);

    api.post(`/payment/${id}/confirm`, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })
      .then(() => {
        alert("Платёж подтверждён");
        navigate("/catalog"); // обратно на список
      })
      .catch(err => {
        console.error("Ошибка при подтверждении платежа", err);
        alert("Не удалось подтвердить платёж");
      });
  };

  return (
    <div className="confirm-payment-page">
      <h2>Подтверждение платежа #{id}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Загрузите файл (чек или подтверждение):
          <input type="file" accept=".jpg,.png,.pdf" onChange={e => setFile(e.target.files[0])} />
        </label>
        <br />
        <button type="submit">Подтвердить</button>
      </form>
    </div>
  );
}

export default ConfirmPaymentPage;
