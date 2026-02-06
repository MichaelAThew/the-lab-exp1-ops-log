import { Link } from 'react-router-dom';
import { format, isPast, differenceInDays } from 'date-fns';
import { AlertCircle, ArrowRight, Clock } from 'lucide-react';
import { GlassPanel, Badge, Button } from '../ui';
import type { Equipment } from '../../types';

interface EquipmentAlertsProps {
  equipment: Equipment[];
}

export function EquipmentAlerts({ equipment }: EquipmentAlertsProps) {
  if (equipment.length === 0) {
    return (
      <GlassPanel className="p-6">
        <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
          Equipment Alerts
        </h3>
        <div className="flex items-center gap-3 text-success">
          <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <p className="text-sm">All equipment is up to date!</p>
        </div>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-warning" />
          <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider">
            Equipment Alerts
          </h3>
        </div>
        <Link to="/equipment">
          <Button variant="ghost" size="sm">
            Manage <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {equipment.map((item) => {
          const dueDate = new Date(item.nextServiceDue);
          const isOverdue = isPast(dueDate);
          const daysUntil = differenceInDays(dueDate, new Date());

          return (
            <Link
              key={item.id}
              to={`/equipment/${item.id}`}
              className="flex items-center gap-4 p-3 rounded-lg bg-surface/50 hover:bg-hover transition-colors"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  isOverdue ? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
                }`}
              >
                <AlertCircle className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-primary truncate">{item.name}</p>
                <p className="text-xs text-muted capitalize">{item.type}</p>
              </div>

              <div className="text-right">
                <Badge variant={isOverdue ? 'error' : 'warning'} size="sm">
                  {isOverdue ? 'Overdue' : `${daysUntil}d`}
                </Badge>
                <p className="text-xs font-mono text-muted mt-1">
                  {format(dueDate, 'MMM d, yyyy')}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </GlassPanel>
  );
}
