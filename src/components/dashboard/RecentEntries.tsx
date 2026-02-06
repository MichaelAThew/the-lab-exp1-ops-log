import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ArrowRight, Waves, Wrench, Activity, AlertTriangle } from 'lucide-react';
import { GlassPanel, Badge, Button } from '../ui';
import type { LogEntry, LogType } from '../../types';

const typeConfig: Record<LogType, { icon: typeof Waves; color: string; label: string }> = {
  dive: { icon: Waves, color: 'text-info', label: 'Dive' },
  maintenance: { icon: Wrench, color: 'text-amber-400', label: 'Maintenance' },
  operations: { icon: Activity, color: 'text-success', label: 'Operations' },
  incident: { icon: AlertTriangle, color: 'text-error', label: 'Incident' },
};

interface RecentEntriesProps {
  entries: LogEntry[];
}

export function RecentEntries({ entries }: RecentEntriesProps) {
  if (entries.length === 0) {
    return (
      <GlassPanel className="p-6">
        <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
          Recent Entries
        </h3>
        <p className="text-muted text-sm">No entries yet. Create your first log entry!</p>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider">
          Recent Entries
        </h3>
        <Link to="/logs">
          <Button variant="ghost" size="sm">
            View All <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {entries.map((entry) => {
          const config = typeConfig[entry.type];
          const Icon = config.icon;

          return (
            <Link
              key={entry.id}
              to={`/logs/${entry.id}`}
              className="flex items-center gap-4 p-3 rounded-lg bg-surface/50 hover:bg-hover transition-colors"
            >
              <div className={`w-10 h-10 rounded-lg bg-surface flex items-center justify-center ${config.color}`}>
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-primary truncate">
                  {entry.location}
                </p>
                <p className="text-xs text-muted truncate">{entry.description}</p>
              </div>

              <div className="text-right">
                <p className="text-xs font-mono text-secondary">
                  {format(new Date(entry.date), 'MMM d')}
                </p>
                <Badge
                  variant={
                    entry.status === 'critical'
                      ? 'error'
                      : entry.status === 'attention'
                      ? 'warning'
                      : 'default'
                  }
                  size="sm"
                >
                  {config.label}
                </Badge>
              </div>
            </Link>
          );
        })}
      </div>
    </GlassPanel>
  );
}
