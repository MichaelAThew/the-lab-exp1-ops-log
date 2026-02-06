import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, ReferenceLine } from 'recharts';
import { GlassPanel } from '../ui';
import type { DepthPoint } from '../../types';

interface DepthProfileProps {
  data: DepthPoint[];
  maxDepth: number;
}

export function DepthProfile({ data, maxDepth }: DepthProfileProps) {
  // Invert depth values for visualization (depth increases downward)
  const chartData = data.map((point) => ({
    time: point.time,
    depth: -point.depth, // Negative so chart goes down
  }));

  return (
    <GlassPanel className="p-6">
      <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
        Depth Profile
      </h3>
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="depthGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.1} />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              stroke="#71717A"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}m`}
            />
            <YAxis
              stroke="#71717A"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${Math.abs(value)}m`}
              domain={[-maxDepth - 5, 0]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#12121A',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#F5F5F5',
              }}
              formatter={(value) => [`${Math.abs(value as number)}m`, 'Depth']}
              labelFormatter={(label) => `Time: ${label} min`}
            />
            {/* Safety stop reference line at 5m */}
            <ReferenceLine y={-5} stroke="#FBBF24" strokeDasharray="3 3" />
            <Area
              type="monotone"
              dataKey="depth"
              stroke="#3B82F6"
              strokeWidth={2}
              fill="url(#depthGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-info rounded" />
          Depth
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-amber-400 rounded border-dashed" style={{ borderTop: '1px dashed #FBBF24' }} />
          Safety Stop (5m)
        </span>
      </div>
    </GlassPanel>
  );
}
