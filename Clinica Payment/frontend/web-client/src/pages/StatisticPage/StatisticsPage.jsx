import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ContractStatisticsChart from './ContractStatisticsChart';
import api from '../../helper/axios_helper';
import './StatisticsPage.css';

const StatisticsPage = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [error, setError] = useState(null);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    const fetchStatistics = () => {
        if (!fromDate || !toDate) {
            setError('Пожалуйста, выберите обе даты');
            return;
        }

        api.get(`/report/statistics?from=${fromDate}&to=${toDate}`)
            .then((response) => {
                setStats(response.data);
                setError(null);
            })
            .catch((err) => {
                console.error('Ошибка загрузки статистики:', err);
                setError('Ошибка загрузки данных. Попробуйте позже.');
            });
    };

    return (
        <div className="statistics-container">
            <div className="statistics-header">
                <h1 className="statistics-title">Аналитика по договорам</h1>
                <button 
                    className="funnel-button"
                    onClick={() => navigate('/analysis/funnel')}
                >
                    Перейти к круговой диаграмме по статусам
                </button>
            </div>

            <div className="date-filter-container">
                <div className="date-input-group">
                    <label className="date-label">
                        От:
                        <input
                            type="date"
                            className="date-input"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                        />
                    </label>
                    <label className="date-label">
                        До:
                        <input
                            type="date"
                            className="date-input"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                        />
                    </label>
                </div>
                <button className="submit-button" onClick={fetchStatistics}>
                    Показать статистику
                </button>
            </div>

            {error && <div className="error-message">{error}</div>}
            {!stats && !error && (
                <div className="placeholder-message">
                    Введите диапазон дат и нажмите "Показать статистику"
                </div>
            )}
            {stats && (
                <div className="chart-container">
                    <ContractStatisticsChart stats={stats} />
                </div>
            )}
        </div>
    );
};

export default StatisticsPage;