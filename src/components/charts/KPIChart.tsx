'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';

const jobStatusData = [
  { name: 'Em Andamento', value: 45, color: '#3B82F6' },
  { name: 'Concluído', value: 32, color: '#10B981' },
  { name: 'Pendente', value: 18, color: '#F59E0B' },
  { name: 'Bloqueado', value: 5, color: '#EF4444' },
];

const slaData = [
  { day: 'Seg', sla: 88 },
  { day: 'Ter', sla: 85 },
  { day: 'Qua', sla: 92 },
  { day: 'Qui', sla: 87 },
  { day: 'Sex', sla: 90 },
  { day: 'Sáb', sla: 85 },
  { day: 'Dom', sla: 83 },
];

interface KPIChartProps {
  type: 'jobs-status' | 'sla-trend';
}

export default function KPIChart({ type }: KPIChartProps) {
  if (type === 'jobs-status') {
    return (
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={jobStatusData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {jobStatusData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${value} jobs`, 'Quantidade']} />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (type === 'sla-trend') {
    return (
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={slaData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis domain={[70, 100]} />
          <Tooltip formatter={(value) => [`${value}%`, 'SLA']} />
          <Area 
            type="monotone" 
            dataKey="sla" 
            stroke="#F59E0B" 
            fill="#F59E0B" 
            fillOpacity={0.3}
          />
        </AreaChart>
      </ResponsiveContainer>
    );
  }

  return null;
}

