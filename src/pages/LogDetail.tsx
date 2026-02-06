import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import {
  ArrowLeft, Edit, Trash2, MapPin, Clock, Calendar, Waves, Wrench,
  Activity, AlertTriangle, Thermometer, Eye, User, Wind
} from 'lucide-react';
import { useOpsLog } from '../hooks/useOpsLog';
import { GlassPanel, Button, Badge } from '../components/ui';
import { DepthProfile } from '../components/log';
import type { LogType } from '../types';

const typeConfig: Record<LogType, { icon: typeof Waves; color: string; bgColor: string; label: string }> = {
  dive: { icon: Waves, color: 'text-info', bgColor: 'bg-info/10', label: 'Dive Log' },
  maintenance: { icon: Wrench, color: 'text-amber-400', bgColor: 'bg-amber-400/10', label: 'Maintenance' },
  operations: { icon: Activity, color: 'text-success', bgColor: 'bg-success/10', label: 'Operations' },
  incident: { icon: AlertTriangle, color: 'text-error', bgColor: 'bg-error/10', label: 'Incident Report' },
};

export function LogDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getEntry, deleteEntry, equipment } = useOpsLog();

  const entry = id ? getEntry(id) : undefined;

  if (!entry) {
    return (
      <div className="text-center py-12">
        <p className="text-muted">Entry not found</p>
        <Link to="/logs">
          <Button variant="ghost" className="mt-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Logs
          </Button>
        </Link>
      </div>
    );
  }

  const config = typeConfig[entry.type];
  // Icon available in typeConfig if needed for future use
  const relatedEquipment = entry.equipmentId
    ? equipment.find((e) => e.id === entry.equipmentId)
    : undefined;

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this entry?')) {
      deleteEntry(entry.id);
      navigate('/logs');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <Link to="/logs">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant={
                  entry.status === 'critical'
                    ? 'error'
                    : entry.status === 'attention'
                    ? 'warning'
                    : 'accent'
                }
              >
                {config.label}
              </Badge>
              <Badge
                variant={
                  entry.status === 'critical'
                    ? 'error'
                    : entry.status === 'attention'
                    ? 'warning'
                    : 'default'
                }
              >
                {entry.status}
              </Badge>
            </div>
            <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
              <MapPin className="w-5 h-5 text-muted" />
              {entry.location}
            </h1>
          </div>
        </div>

        <div className="flex gap-2">
          <Link to={`/logs/${entry.id}/edit`}>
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
          {/* Description */}
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Description
            </h3>
            <p className="text-primary whitespace-pre-wrap">{entry.description}</p>
          </GlassPanel>

          {/* Depth Profile for Dives */}
          {entry.type === 'dive' && entry.depthProfile && entry.depthProfile.length > 0 && (
            <DepthProfile data={entry.depthProfile} maxDepth={entry.maxDepth || 30} />
          )}

          {/* Incident Resolution */}
          {entry.type === 'incident' && entry.resolutionNotes && (
            <GlassPanel className="p-6">
              <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                Resolution
              </h3>
              <Badge variant={entry.resolved ? 'success' : 'warning'} className="mb-3">
                {entry.resolved ? 'Resolved' : 'Unresolved'}
              </Badge>
              <p className="text-primary">{entry.resolutionNotes}</p>
            </GlassPanel>
          )}

          {/* Equipment Used */}
          {entry.equipmentUsed && entry.equipmentUsed.length > 0 && (
            <GlassPanel className="p-6">
              <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                Equipment Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {entry.equipmentUsed.map((item, i) => (
                  <Badge key={i} variant="default">
                    {item}
                  </Badge>
                ))}
              </div>
            </GlassPanel>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Metadata */}
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Details
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-muted" />
                <div>
                  <p className="text-xs text-muted">Date</p>
                  <p className="text-sm text-primary font-mono">
                    {format(new Date(entry.date), 'MMMM d, yyyy')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-muted" />
                <div>
                  <p className="text-xs text-muted">Time</p>
                  <p className="text-sm text-primary font-mono">{entry.time}</p>
                </div>
              </div>
              {entry.duration && (
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-muted" />
                  <div>
                    <p className="text-xs text-muted">Duration</p>
                    <p className="text-sm text-primary font-mono">{entry.duration} minutes</p>
                  </div>
                </div>
              )}
            </div>
          </GlassPanel>

          {/* Dive Specifics */}
          {entry.type === 'dive' && (
            <GlassPanel className="p-6">
              <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                Dive Data
              </h3>
              <div className="space-y-4">
                {entry.maxDepth && (
                  <div className="flex items-center gap-3">
                    <Waves className="w-4 h-4 text-info" />
                    <div>
                      <p className="text-xs text-muted">Max Depth</p>
                      <p className="text-sm text-primary font-mono">{entry.maxDepth}m</p>
                    </div>
                  </div>
                )}
                {entry.avgDepth && (
                  <div className="flex items-center gap-3">
                    <Waves className="w-4 h-4 text-info" />
                    <div>
                      <p className="text-xs text-muted">Avg Depth</p>
                      <p className="text-sm text-primary font-mono">{entry.avgDepth}m</p>
                    </div>
                  </div>
                )}
                {entry.waterTemp && (
                  <div className="flex items-center gap-3">
                    <Thermometer className="w-4 h-4 text-muted" />
                    <div>
                      <p className="text-xs text-muted">Water Temp</p>
                      <p className="text-sm text-primary font-mono">{entry.waterTemp}°C</p>
                    </div>
                  </div>
                )}
                {entry.visibility && (
                  <div className="flex items-center gap-3">
                    <Eye className="w-4 h-4 text-muted" />
                    <div>
                      <p className="text-xs text-muted">Visibility</p>
                      <p className="text-sm text-primary font-mono">{entry.visibility}</p>
                    </div>
                  </div>
                )}
                {entry.buddy && (
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-muted" />
                    <div>
                      <p className="text-xs text-muted">Buddy</p>
                      <p className="text-sm text-primary">{entry.buddy}</p>
                    </div>
                  </div>
                )}
                {entry.gasMix && (
                  <div className="flex items-center gap-3">
                    <Wind className="w-4 h-4 text-muted" />
                    <div>
                      <p className="text-xs text-muted">Gas Mix</p>
                      <p className="text-sm text-primary font-mono">{entry.gasMix}</p>
                    </div>
                  </div>
                )}
              </div>
            </GlassPanel>
          )}

          {/* Conditions */}
          {(entry.weather || entry.seaState) && (
            <GlassPanel className="p-6">
              <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                Conditions
              </h3>
              <div className="space-y-4">
                {entry.weather && (
                  <div>
                    <p className="text-xs text-muted">Weather</p>
                    <p className="text-sm text-primary">{entry.weather}</p>
                  </div>
                )}
                {entry.seaState && (
                  <div>
                    <p className="text-xs text-muted">Sea State</p>
                    <p className="text-sm text-primary">{entry.seaState}</p>
                  </div>
                )}
              </div>
            </GlassPanel>
          )}

          {/* Related Equipment */}
          {relatedEquipment && (
            <GlassPanel className="p-6">
              <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
                Related Equipment
              </h3>
              <Link
                to={`/equipment/${relatedEquipment.id}`}
                className="block p-3 bg-surface/50 rounded-lg hover:bg-hover transition-colors"
              >
                <p className="text-primary font-medium">{relatedEquipment.name}</p>
                <p className="text-xs text-muted capitalize">{relatedEquipment.type}</p>
              </Link>
            </GlassPanel>
          )}
        </div>
      </div>
    </div>
  );
}
