import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = [
  '#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28EFF',
  '#FF6666', '#66CC99', '#9966FF', '#FF99CC', '#33CCCC'
];

export const DoctorContractsPieChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <p>Нет данных для отображения</p>;
  }

  return (
    <div style={{ width: '100%', height: 400 }}>
      <h3>Доля договоров по врачам</h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="doctorFullName"
            outerRadius={130}
            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend layout="vertical" align="right" verticalAlign="middle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DoctorContractsPieChart;
