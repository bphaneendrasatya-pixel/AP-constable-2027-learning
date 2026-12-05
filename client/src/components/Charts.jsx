import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

export function PerformanceTrendChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-60 flex items-center justify-center text-sm text-slate-400 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
        Attempt your first mock test to see your score improvement graph.
      </div>
    );
  }
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F97316" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0F2557" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#0F2557" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} unit="%" />
          <Tooltip
            contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
          />
          <Legend />
          <Area type="monotone" dataKey="scorePercent" name="Score %" stroke="#F97316" strokeWidth={2.5} fill="url(#scoreGrad)" />
          <Area type="monotone" dataKey="accuracy" name="Accuracy %" stroke="#0F2557" strokeWidth={2.5} fill="url(#accGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SubjectAccuracyBarChart({ breakdown }) {
  const data = Object.entries(breakdown || {}).map(([subject, s]) => ({
    subject: subject.length > 16 ? subject.slice(0, 15) + '…' : subject,
    fullSubject: subject,
    accuracy: s.accuracy || 0,
    marks: s.marks || 0
  }));

  if (data.length === 0) return null;

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 16, left: -10, bottom: 35 }}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="subject" angle={-25} textAnchor="end" interval={0} tick={{ fontSize: 11 }} height={65} />
          <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 12 }} />
          <Tooltip
            formatter={(val, name) => [name === 'accuracy' ? `${val}%` : val, name === 'accuracy' ? 'Accuracy' : 'Marks']}
            labelFormatter={(_, payload) => payload?.[0]?.payload?.fullSubject || ''}
          />
          <Bar dataKey="accuracy" name="accuracy" fill="#0F2557" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function OutcomePieChart({ correct, incorrect, unattempted }) {
  const data = [
    { name: 'Correct', value: correct || 0, color: '#16a34a' },
    { name: 'Incorrect', value: incorrect || 0, color: '#dc2626' },
    { name: 'Unattempted', value: unattempted || 0, color: '#94a3b8' }
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={52} outerRadius={82} paddingAngle={3}>
            {data.map((entry, idx) => (
              <Cell key={idx} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
