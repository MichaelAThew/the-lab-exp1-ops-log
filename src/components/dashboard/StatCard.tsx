import type { ReactNode } from 'react';
import { GlassPanel } from '../ui';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  trend?: { value: number; label: string };
  variant?: 'default' | 'accent';
}

export function StatCard({ label, value, icon, trend, variant = 'default' }: StatCardProps) {
  return (
    <GlassPanel className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-secondary mb-1">{label}</p>
          <p
            className={`text-3xl font-mono font-bold ${
              variant === 'accent' ? 'text-amber-400' : 'text-primary'
            }`}
          >
            {value}
          </p>
          {trend && (
            <p className={`text-xs mt-2 ${trend.value >= 0 ? 'text-success' : 'text-error'}`}>
              {trend.value >= 0 ? '+' : ''}
              {trend.value}% {trend.label}
            </p>
          )}
        </div>
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            variant === 'accent'
              ? 'bg-amber-400/10 text-amber-400'
              : 'bg-surface text-secondary'
          }`}
        >
          {icon}
        </div>
      </div>
    </GlassPanel>
  );
}
