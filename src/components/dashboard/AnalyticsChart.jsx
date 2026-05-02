import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { hourlyData } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
      <p className="text-xs font-medium text-gray-500">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="mt-1 flex items-center gap-2">
          <div
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs text-gray-600">
            {entry.name}:{' '}
            <span className="font-medium text-gray-900">
              {entry.value}
              {entry.name === 'Productivity' ? '%' : 'h'}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
};

export default function AnalyticsChart() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-900">Weekly Analytics</h3>
        <p className="mt-0.5 text-xs text-gray-500">Hours recorded & productivity score</p>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={hourlyData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="day"
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280' }}
          />
          <YAxis
            yAxisId="hours"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280' }}
          />
          <YAxis
            yAxisId="productivity"
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            domain={[60, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
          />
          <Line
            yAxisId="hours"
            type="monotone"
            dataKey="hours"
            stroke="#f97316"
            strokeWidth={2}
            dot={{ r: 4, fill: '#f97316', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6 }}
            name="Hours"
          />
          <Line
            yAxisId="productivity"
            type="monotone"
            dataKey="productivity"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6 }}
            name="Productivity"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
