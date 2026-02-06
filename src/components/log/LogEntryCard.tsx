import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Waves, Wrench, Activity, AlertTriangle, MapPin, Clock, ChevronRight } from 'lucide-react';
import { GlassPanel, Badge } from '../ui';
import type { LogEntry, LogType } from '../../types';

const typeConfig: Record<LogType, { icon: typeof Waves; color: string; bgColor: string; label: string }> = {
  dive: { icon: Waves, color: 'text-info', bgColor: 'bg-info/10', label: 'Dive' },
  maintenance: { icon: Wrench, color: 'text-amber-400', bgColor: 'bg-amber-400/10', label: 'Maintenance' },
  operations: { icon: Activity, color: 'text-success', bgColor: 'bg-success/10', label: 'Operations' },
  incident: { icon: AlertTriangle, color: 'text-error', bgColor: 'bg-error/10', label: 'Incident' },
};

interface LogEntryCardProps {
  entry: LogEntry;
}

export function LogEntryCard({ entry }: LogEntryCardProps) {
  const config = typeConfig[entry.type];
  const Icon = config.icon;

  return (
    <Link to={`/logs/${entry.id}`}>
      <GlassPanel hoverable className="p-4">
        <div className="flex items-start gap-4">
          {/* Type Icon */}
          <div className={`w-12 h-12 rounded-lg ${config.bgColor} flex items-center justify-center flex-shrink-0`}>
            <Icon className={`w-6 h-6 ${config.color}`} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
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
                  {entry.type === 'dive' && entry.maxDepth && (
                    <span className="text-xs font-mono text-muted">{entry.maxDepth}m max</span>
                  )}
                </div>
                <h3 className="text-primary font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-muted" />
                  {entry.location}
                </h3>
              </div>
              <ChevronRight className="w-5 h-5 text-muted flex-shrink-0" />
            </div>

            <p className="text-sm text-secondary mt-2 line-clamp-2">{entry.description}</p>

            {/* Meta */}
            <div className="flex items-center gap-4 mt-3 text-xs text-muted font-mono">
              <span>{format(new Date(entry.date), 'MMM d, yyyy')}</span>
              <span>{entry.time}</span>
              {entry.duration && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {entry.duration}min
                </span>
              )}
              {entry.buddy && <span>w/ {entry.buddy}</span>}
            </div>
          </div>
        </div>
      </GlassPanel>
    </Link>
  );
}
