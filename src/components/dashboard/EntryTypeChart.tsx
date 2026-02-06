import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { GlassPanel } from '../ui';
import type { LogType } from '../../types';

const typeColors: Record<LogType, string> = {
  dive: '#3B82F6',      // info blue
  maintenance: '#FBBF24', // amber
  operations: '#10B981',  // success green
  incident: '#EF4444',    // error red
};

const typeLabels: Record<LogType, string> = {
  dive: 'Dive Logs',
  maintenance: 'Maintenance',
  operations: 'Operations',
  incident: 'Incidents',
};

interface EntryTypeChartProps {
  data: Record<LogType, number>;
}

export function EntryTypeChart({ data }: EntryTypeChartProps) {
  const chartData = (Object.entries(data) as [LogType, number][])
    .filter(([, count]) => count > 0)
    .map(([type, count]) => ({
      name: typeLabels[type],
      value: count,
      color: typeColors[type],
    }));

  if (chartData.length === 0) {
    return (
      <GlassPanel className="p-6">
        <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
          Entries by Type
        </h3>
        <div className="h-[200px] flex items-center justify-center text-muted text-sm">
          No entries to display
        </div>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel className="p-6">
      <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
        Entries by Type
      </h3>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={4}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#12121A',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#F5F5F5',
              }}
            />
            <Legend
              formatter={(value) => <span className="text-sm text-secondary">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </GlassPanel>
  );
}
