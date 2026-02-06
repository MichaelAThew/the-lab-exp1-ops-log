import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter } from 'lucide-react';
import { useOpsLog } from '../hooks/useOpsLog';
import { Button, Input, GlassPanel } from '../components/ui';
import { LogEntryCard } from '../components/log';
import type { LogType, LogStatus } from '../types';

const typeFilters: { value: LogType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'dive', label: 'Dive Logs' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'operations', label: 'Operations' },
  { value: 'incident', label: 'Incidents' },
];

const statusFilters: { value: LogStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Status' },
  { value: 'routine', label: 'Routine' },
  { value: 'attention', label: 'Attention' },
  { value: 'critical', label: 'Critical' },
];

export function LogList() {
  const { entries, isLoading } = useOpsLog();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<LogType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<LogStatus | 'all'>('all');

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      // Type filter
      if (typeFilter !== 'all' && entry.type !== typeFilter) return false;

      // Status filter
      if (statusFilter !== 'all' && entry.status !== statusFilter) return false;

      // Search
      if (search) {
        const searchLower = search.toLowerCase();
        return (
          entry.location.toLowerCase().includes(searchLower) ||
          entry.description.toLowerCase().includes(searchLower) ||
          entry.buddy?.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  }, [entries, search, typeFilter, statusFilter]);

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
          <h1 className="text-2xl font-bold text-primary">Log Entries</h1>
          <p className="text-secondary mt-1">{entries.length} total entries</p>
        </div>
        <Link to="/logs/new">
          <Button>
            <Plus className="w-4 h-4" />
            New Entry
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <GlassPanel className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <Input
              placeholder="Search entries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Type Filter */}
          <div className="flex gap-2">
            <Filter className="w-4 h-4 text-muted self-center" />
            <div className="flex flex-wrap gap-2">
              {typeFilters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setTypeFilter(filter.value)}
                  className={`px-3 py-1.5 text-sm rounded-full transition-all ${
                    typeFilter === filter.value
                      ? 'bg-amber-400/20 text-amber-400 border border-amber-400/30'
                      : 'bg-surface text-secondary border border-border-default hover:border-border-strong'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 mt-4">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setStatusFilter(filter.value)}
              className={`px-3 py-1.5 text-sm rounded-full transition-all ${
                statusFilter === filter.value
                  ? 'bg-amber-400/20 text-amber-400 border border-amber-400/30'
                  : 'bg-surface text-secondary border border-border-default hover:border-border-strong'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </GlassPanel>

      {/* Results */}
      {filteredEntries.length === 0 ? (
        <GlassPanel className="p-8 text-center">
          <p className="text-muted">No entries match your filters</p>
          <Button variant="ghost" className="mt-4" onClick={() => {
            setSearch('');
            setTypeFilter('all');
            setStatusFilter('all');
          }}>
            Clear Filters
          </Button>
        </GlassPanel>
      ) : (
        <div className="space-y-4">
          {filteredEntries.map((entry) => (
            <LogEntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
