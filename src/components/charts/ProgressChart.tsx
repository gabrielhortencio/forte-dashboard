'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const progressData = [
  { month: 'Jan', previsto: 400, executado: 380 },
  { month: 'Fev', previsto: 500, executado: 520 },
  { month: 'Mar', previsto: 600, executado: 580 },
  { month: 'Abr', previsto: 450, executado: 470 },
  { month: 'Mai', previsto: 700, executado: 650 },
  { month: 'Jun', previsto: 550, executado: 580 },
  { month: 'Jul', previsto: 800, executado: 750 },
  { month: 'Ago', previsto: 650, executado: 680 },
  { month: 'Set', previsto: 750, executado: 720 },
];

interface ProgressChartProps {
  type?: 'bar' | 'line';
}

export default function ProgressChart({ type = 'bar' }: ProgressChartProps) {
  if (type === 'line') {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={progressData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip 
            formatter={(value, name) => [
              `${value}m`, 
              name === 'previsto' ? 'Previsto' : 'Executado'
            ]}
          />
          <Line 
            type="monotone" 
            dataKey="previsto" 
            stroke="#94a3b8" 
            strokeWidth={2}
            name="previsto"
          />
          <Line 
            type="monotone" 
            dataKey="executado" 
            stroke="#F59E0B" 
            strokeWidth={2}
            name="executado"
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={progressData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip 
          formatter={(value, name) => [
            `${value}m`, 
            name === 'previsto' ? 'Previsto' : 'Executado'
          ]}
        />
        <Bar dataKey="previsto" fill="#94a3b8" name="previsto" />
        <Bar dataKey="executado" fill="#F59E0B" name="executado" />
      </BarChart>
    </ResponsiveContainer>
  );
}

