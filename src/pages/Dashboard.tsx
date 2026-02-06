import { Link } from 'react-router-dom';
import { Waves, Clock, Gauge, Plus } from 'lucide-react';
import { useOpsLog } from '../hooks/useOpsLog';
import { Button } from '../components/ui';
import { StatCard, RecentEntries, EquipmentAlerts, EntryTypeChart } from '../components/dashboard';

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  return `${hours}h ${mins}m`;
}

export function Dashboard() {
  const { stats, isLoading } = useOpsLog();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full" />
      </div>
    );
  }

  const diveCount = stats.entriesByType.dive || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
          <p className="text-secondary mt-1">Overview of your dive and operations logs</p>
        </div>
        <Link to="/logs/new">
          <Button>
            <Plus className="w-4 h-4" />
            New Entry
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Entries"
          value={stats.totalEntries}
          icon={<Clock className="w-6 h-6" />}
          variant="accent"
        />
        <StatCard
          label="Total Dives"
          value={diveCount}
          icon={<Waves className="w-6 h-6" />}
        />
        <StatCard
          label="Bottom Time"
          value={formatDuration(stats.totalDiveTime)}
          icon={<Clock className="w-6 h-6" />}
        />
        <StatCard
          label="Deepest Dive"
          value={`${stats.deepestDive}m`}
          icon={<Gauge className="w-6 h-6" />}
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentEntries entries={stats.recentEntries} />
        </div>
        <div className="space-y-6">
          <EntryTypeChart data={stats.entriesByType} />
          <EquipmentAlerts equipment={stats.equipmentDueSoon} />
        </div>
      </div>
    </div>
  );
}
