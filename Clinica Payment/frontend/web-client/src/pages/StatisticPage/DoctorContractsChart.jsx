import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';

const DoctorContractsChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <p>Нет данных для отображения</p>;
  }

  return (
    <div style={{ width: '100%', height: 350 }}>
      <h3>Количество договоров по врачам</h3>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="doctorFullName" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#82ca9d" name="Количество договоров" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DoctorContractsChart;
