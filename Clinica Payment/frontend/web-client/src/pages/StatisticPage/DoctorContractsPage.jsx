import React, { useState } from 'react';
import DoctorContractsChart from './DoctorContractsChart';
import api from '../../helper/axios_helper';
import { DoctorContractsPieChart } from './DoctorContractsPieChart';

const DoctorContractsPage = () => {
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);

    const fetchData = () => {
        if (!fromDate || !toDate) {
            setError('Выберите обе даты');
            return;
        }
        if (fromDate > toDate) {
            setError('Дата "От" не может быть позже даты "До"');
            return;
        }

        api.get(`/report/by-doctor?from=${fromDate}&to=${toDate}`)
            .then((response) => {
                setData(response.data);
                setError(null);
            })
            .catch((err) => {
                console.error(err);
                setError('Ошибка загрузки данных');
            });
    };

    return (
        <div className="funnel-page">
            <h2>Статистика договоров по врачам</h2>

            <div className="date-controls">
                <label>
                    От:
                    <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                </label>
                <label>
                    До:
                    <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
                </label>
                <button onClick={fetchData}>Показать</button>
            </div>

            {error && <p className="error">{error}</p>}

            <div style={{ marginBottom: '40px' }}>
                <DoctorContractsChart data={data} />
            </div>
            <div>
                <DoctorContractsPieChart data={data} />
            </div>
        </div>
    );
};

export default DoctorContractsPage;
