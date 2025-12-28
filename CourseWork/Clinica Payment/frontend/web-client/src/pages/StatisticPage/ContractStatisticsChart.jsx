import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const ContractStatisticsChart = ({ stats }) => {
  if (!stats) {
    return <p>Нет данных для отображения</p>;
  }

  const data = [
    { name: 'Всего', value: stats.totalContracts },
    { name: 'Завершено', value: stats.completedContracts },
    { name: 'В ожидании', value: stats.pendingContracts },
    { name: 'Отклонено', value: stats.rejectedContracts },
  ];

  return (
    <div style={{ width: '100%', height: 350 }}>
      <h3>Статистика договоров</h3>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" fill="#8884d8" name="Количество" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ContractStatisticsChart;
