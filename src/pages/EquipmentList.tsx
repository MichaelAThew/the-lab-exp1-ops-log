import { useState } from 'react';
import { Link } from 'react-router-dom';
import { format, isPast, differenceInDays } from 'date-fns';
import { Plus, Search, AlertCircle, CheckCircle } from 'lucide-react';
import { useOpsLog } from '../hooks/useOpsLog';
import { GlassPanel, Button, Input, Badge } from '../components/ui';
import type { Equipment, EquipmentType, EquipmentStatus } from '../types';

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

function EquipmentCard({ item }: { item: Equipment }) {
  const dueDate = new Date(item.nextServiceDue);
  const isOverdue = isPast(dueDate);
  const daysUntil = differenceInDays(dueDate, new Date());

  return (
    <Link to={`/equipment/${item.id}`}>
      <GlassPanel hoverable className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="accent" size="sm">
                {typeLabels[item.type]}
              </Badge>
              {item.status === 'overdue' ? (
                <Badge variant="error" size="sm">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Overdue
                </Badge>
              ) : item.status === 'due' ? (
                <Badge variant="warning" size="sm">
                  Due Soon
                </Badge>
              ) : (
                <Badge variant="success" size="sm">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  OK
                </Badge>
              )}
            </div>
            <h3 className="text-primary font-medium">{item.name}</h3>
            {item.manufacturer && item.model && (
              <p className="text-sm text-muted">
                {item.manufacturer} {item.model}
              </p>
            )}
            {item.serialNumber && (
              <p className="text-xs font-mono text-muted mt-1">
                S/N: {item.serialNumber}
              </p>
            )}
          </div>

          <div className="text-right">
            <p className="text-xs text-muted">Next Service</p>
            <p
              className={`text-sm font-mono ${
                isOverdue ? 'text-error' : daysUntil <= 30 ? 'text-warning' : 'text-secondary'
              }`}
            >
              {format(dueDate, 'MMM d, yyyy')}
            </p>
            {!isOverdue && daysUntil <= 60 && (
              <p className="text-xs text-muted">{daysUntil} days</p>
            )}
          </div>
        </div>
      </GlassPanel>
    </Link>
  );
}

export function EquipmentList() {
  const { equipment, isLoading } = useOpsLog();
  const [search, setSearch] = useState('');

  const filteredEquipment = equipment.filter((item) => {
    if (!search) return true;
    const searchLower = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(searchLower) ||
      item.type.toLowerCase().includes(searchLower) ||
      item.manufacturer?.toLowerCase().includes(searchLower) ||
      item.model?.toLowerCase().includes(searchLower)
    );
  });

  // Sort: overdue first, then due, then ok
  const sortedEquipment = [...filteredEquipment].sort((a, b) => {
    const statusOrder: Record<EquipmentStatus, number> = { overdue: 0, due: 1, ok: 2 };
    return statusOrder[a.status] - statusOrder[b.status];
  });

  const overdueCount = equipment.filter((e) => e.status === 'overdue').length;
  const dueCount = equipment.filter((e) => e.status === 'due').length;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">Equipment</h1>
          <p className="text-secondary mt-1">
            {equipment.length} items
            {overdueCount > 0 && (
              <span className="text-error ml-2">({overdueCount} overdue)</span>
            )}
            {dueCount > 0 && <span className="text-warning ml-2">({dueCount} due soon)</span>}
          </p>
        </div>
        <Link to="/equipment/new">
          <Button>
            <Plus className="w-4 h-4" />
            Add Equipment
          </Button>
        </Link>
      </div>

      {/* Search */}
      <GlassPanel className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <Input
            placeholder="Search equipment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </GlassPanel>

      {/* Equipment Grid */}
      {sortedEquipment.length === 0 ? (
        <GlassPanel className="p-8 text-center">
          <p className="text-muted">No equipment found</p>
          {search && (
            <Button variant="ghost" className="mt-4" onClick={() => setSearch('')}>
              Clear Search
            </Button>
          )}
        </GlassPanel>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedEquipment.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
