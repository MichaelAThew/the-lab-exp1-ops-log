import { useParams, useNavigate, Link } from 'react-router-dom';
import { format, isPast, differenceInDays } from 'date-fns';
import {
  ArrowLeft, Edit, Trash2, Calendar, Clock, AlertCircle, CheckCircle, Wrench,
} from 'lucide-react';
import { useOpsLog } from '../hooks/useOpsLog';
import { GlassPanel, Button, Badge } from '../components/ui';
import type { EquipmentType } from '../types';

const typeLabels: Record<EquipmentType, string> = {
  regulator: 'Regulator',
  bcd: 'BCD',
  tank: 'Tank',
  wetsuit: 'Wetsuit',
  drysuit: 'Drysuit',
  computer: 'Computer',
  mask: 'Mask',
  fins: 'Fins',
  light: 'Light',
  camera: 'Camera',
  tool: 'Tool',
  safety: 'Safety',
  other: 'Other',
};

export function EquipmentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getEquipment, deleteEquipment, entries } = useOpsLog();

  const item = id ? getEquipment(id) : undefined;

  if (!item) {
    return (
      <div className="text-center py-12">
        <p className="text-muted">Equipment not found</p>
        <Link to="/equipment">
          <Button variant="ghost" className="mt-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Equipment
          </Button>
        </Link>
      </div>
    );
  }

  const dueDate = new Date(item.nextServiceDue);
  const isOverdue = isPast(dueDate);
  const daysUntil = differenceInDays(dueDate, new Date());

  // Find related log entries
  const relatedEntries = entries.filter(
    (e) => e.equipmentId === item.id || e.equipmentUsed?.includes(item.name)
  );

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this equipment?')) {
      deleteEquipment(item.id);
      navigate('/equipment');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <Link to="/equipment">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="accent">{typeLabels[item.type]}</Badge>
              {item.status === 'overdue' ? (
                <Badge variant="error">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Overdue
                </Badge>
              ) : item.status === 'due' ? (
                <Badge variant="warning">Due Soon</Badge>
              ) : (
                <Badge variant="success">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  OK
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold text-primary">{item.name}</h1>
            {item.manufacturer && item.model && (
              <p className="text-secondary mt-1">
                {item.manufacturer} {item.model}
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <Link to={`/equipment/${item.id}/edit`}>
            <Button variant="secondary" size="sm">
              <Edit className="w-4 h-4" />
              Edit
            </Button>
          </Link>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Service Status */}
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Service Status
            </h3>
            <div
              className={`p-4 rounded-lg ${
                isOverdue
                  ? 'bg-error/10 border border-error/20'
                  : daysUntil <= 30
                  ? 'bg-warning/10 border border-warning/20'
                  : 'bg-success/10 border border-success/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-secondary">Next Service Due</p>
                  <p className="text-xl font-mono font-bold text-primary">
                    {format(dueDate, 'MMMM d, yyyy')}
                  </p>
                </div>
                <div className="text-right">
                  {isOverdue ? (
                    <p className="text-error font-medium">
                      {Math.abs(daysUntil)} days overdue
                    </p>
                  ) : (
                    <p
                      className={`font-medium ${
                        daysUntil <= 30 ? 'text-warning' : 'text-success'
                      }`}
                    >
                      {daysUntil} days remaining
                    </p>
                  )}
                </div>
              </div>
            </div>
          </GlassPanel>

          {/* Maintenance History */}
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Maintenance History
            </h3>
            {item.maintenanceHistory.length === 0 ? (
              <p className="text-muted text-sm">No maintenance records yet</p>
            ) : (
              <div className="space-y-4">
                {item.maintenanceHistory.map((record) => (
                  <div
                    key={record.id}
                    className="p-4 bg-surface/50 rounded-lg border-l-2 border-amber-400"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-primary">{record.type}</p>
                        <p className="text-sm text-secondary mt-1">{record.description}</p>
                        {record.technician && (
                          <p className="text-xs text-muted mt-2">By: {record.technician}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-mono text-secondary">
                          {format(new Date(record.date), 'MMM d, yyyy')}
                        </p>
                        {record.cost && (
                          <p className="text-sm font-mono text-amber-400">${record.cost}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassPanel>

          {/* Related Entries */}
          {relatedEntries.length > 0 && (
            <GlassPanel className="p-6">
              <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                Related Log Entries
              </h3>
              <div className="space-y-2">
                {relatedEntries.slice(0, 5).map((entry) => (
                  <Link
                    key={entry.id}
                    to={`/logs/${entry.id}`}
                    className="flex items-center gap-3 p-3 bg-surface/50 rounded-lg hover:bg-hover transition-colors"
                  >
                    <Wrench className="w-4 h-4 text-amber-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-primary truncate">{entry.location}</p>
                      <p className="text-xs text-muted capitalize">{entry.type}</p>
                    </div>
                    <p className="text-xs font-mono text-secondary">
                      {format(new Date(entry.date), 'MMM d')}
                    </p>
                  </Link>
                ))}
              </div>
            </GlassPanel>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Details */}
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Details
            </h3>
            <div className="space-y-4">
              {item.serialNumber && (
                <div>
                  <p className="text-xs text-muted">Serial Number</p>
                  <p className="text-sm font-mono text-primary">{item.serialNumber}</p>
                </div>
              )}
              {item.manufacturer && (
                <div>
                  <p className="text-xs text-muted">Manufacturer</p>
                  <p className="text-sm text-primary">{item.manufacturer}</p>
                </div>
              )}
              {item.model && (
                <div>
                  <p className="text-xs text-muted">Model</p>
                  <p className="text-sm text-primary">{item.model}</p>
                </div>
              )}
              {item.purchaseDate && (
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted" />
                  <div>
                    <p className="text-xs text-muted">Purchase Date</p>
                    <p className="text-sm font-mono text-primary">
                      {format(new Date(item.purchaseDate), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted" />
                <div>
                  <p className="text-xs text-muted">Last Service</p>
                  <p className="text-sm font-mono text-primary">
                    {format(new Date(item.lastService), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
            </div>
          </GlassPanel>

          {/* Notes */}
          {item.notes && (
            <GlassPanel className="p-6">
              <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                Notes
              </h3>
              <p className="text-sm text-secondary">{item.notes}</p>
            </GlassPanel>
          )}
        </div>
      </div>
    </div>
  );
}
