import React, { useState } from 'react';
import FunnelChart from './FunnelChart';
import './FunnelChartPage.css';

const FunnelChartPage = () => {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [error, setError] = useState(null);
  const [dates, setDates] = useState(null);

  const handleFetch = () => {
    if (!fromDate || !toDate) {
      setError('Пожалуйста, выберите обе даты');
      return;
    }
    if (fromDate > toDate) {
      setError('Дата "От" не может быть позже даты "До"');
      return;
    }
    setError(null);
    setDates({ from: fromDate, to: toDate });
  };

  return (
    <div className="funnel-page">
      <h2>Круговая диаграмма по статусам договоров</h2>

      <div className="date-controls">
        <label>
          От:
          <input
            type="date"
            value={fromDate}
            onChange={e => setFromDate(e.target.value)}
          />
        </label>
        <label>
          До:
          <input
            type="date"
            value={toDate}
            onChange={e => setToDate(e.target.value)}
          />
        </label>
        <button onClick={handleFetch}>Показать</button>
      </div>

      {error && <p className="error">{error}</p>}

      {dates && <FunnelChart from={dates.from} to={dates.to} />}
    </div>
  );
};

export default FunnelChartPage;
