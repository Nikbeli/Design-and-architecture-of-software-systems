import React, { useEffect, useState } from 'react';
import api from '../../helper/axios_helper';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './FunnelChartPage.css'; // CSS общий

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f7f']; // Цвета для секторов

const FunnelChart = ({ from, to }) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!from || !to) return;

    api.get(`/report/funnel?from=${from}&to=${to}`)
      .then(response => {
        const stats = response.data;
        const chartData = [
          { name: 'Всего заявок', value: stats.total },
          { name: 'В обработке', value: stats.pending },
          { name: 'Завершено', value: stats.accepted },
          { name: 'Отклонено', value: stats.rejected },
        ];
        setData(chartData);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError('Ошибка загрузки данных');
      });
  }, [from, to]);

  if (error) return <p className="error">{error}</p>;
  if (!data) return <p>Загрузка данных...</p>;

  return (
    <div className="funnel-chart-container">
      <h3>Круговая диаграмма по статусам (Pie Chart)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FunnelChart;
