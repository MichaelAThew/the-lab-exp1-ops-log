import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useOpsLog } from '../hooks/useOpsLog';
import { GlassPanel, Button, Input, Select, Textarea } from '../components/ui';
import type { LogEntry } from '../types';

const typeOptions = [
  { value: 'dive', label: 'Dive Log' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'operations', label: 'Operations' },
  { value: 'incident', label: 'Incident Report' },
];

const statusOptions = [
  { value: 'routine', label: 'Routine' },
  { value: 'attention', label: 'Attention Needed' },
  { value: 'critical', label: 'Critical' },
];

export function LogForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getEntry, addEntry, updateEntry, equipment } = useOpsLog();

  const isEditing = Boolean(id);
  const existingEntry = id ? getEntry(id) : undefined;

  const [formData, setFormData] = useState<Partial<LogEntry>>({
    type: 'dive',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    location: '',
    description: '',
    status: 'routine',
    duration: undefined,
    maxDepth: undefined,
    avgDepth: undefined,
    visibility: '',
    waterTemp: undefined,
    buddy: '',
    gasMix: 'Air (21%)',
    weather: '',
    seaState: '',
    equipmentId: '',
    serviceType: '',
    severity: undefined,
    resolved: false,
    resolutionNotes: '',
  });

  useEffect(() => {
    if (existingEntry) {
      setFormData(existingEntry);
    }
  }, [existingEntry]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? (value ? Number(value) : undefined) : value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isEditing && id) {
      updateEntry(id, formData);
    } else {
      addEntry(formData as Omit<LogEntry, 'id' | 'createdAt' | 'updatedAt'>);
    }

    navigate('/logs');
  };

  const equipmentOptions = [
    { value: '', label: 'None' },
    ...equipment.map((e) => ({ value: e.id, label: e.name })),
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/logs">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-primary">
          {isEditing ? 'Edit Entry' : 'New Log Entry'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <GlassPanel className="p-6">
          <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
            Basic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Entry Type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              options={typeOptions}
            />
            <Select
              label="Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              options={statusOptions}
            />
            <Input
              label="Date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <Input
              label="Time"
              name="time"
              type="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
            <Input
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Blue Heron Bridge, FL"
              required
              className="md:col-span-2"
            />
            <Input
              label="Duration (minutes)"
              name="duration"
              type="number"
              value={formData.duration || ''}
              onChange={handleChange}
              placeholder="45"
            />
          </div>
        </GlassPanel>

        {/* Dive Specifics */}
        {formData.type === 'dive' && (
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Dive Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Max Depth (m)"
                name="maxDepth"
                type="number"
                value={formData.maxDepth || ''}
                onChange={handleChange}
                placeholder="18"
              />
              <Input
                label="Avg Depth (m)"
                name="avgDepth"
                type="number"
                value={formData.avgDepth || ''}
                onChange={handleChange}
                placeholder="12"
              />
              <Input
                label="Water Temp (°C)"
                name="waterTemp"
                type="number"
                value={formData.waterTemp || ''}
                onChange={handleChange}
                placeholder="24"
              />
              <Input
                label="Visibility"
                name="visibility"
                value={formData.visibility}
                onChange={handleChange}
                placeholder="15m+"
              />
              <Input
                label="Buddy"
                name="buddy"
                value={formData.buddy}
                onChange={handleChange}
                placeholder="Name"
              />
              <Input
                label="Gas Mix"
                name="gasMix"
                value={formData.gasMix}
                onChange={handleChange}
                placeholder="Air (21%)"
              />
            </div>
          </GlassPanel>
        )}

        {/* Maintenance Specifics */}
        {formData.type === 'maintenance' && (
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Maintenance Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Equipment"
                name="equipmentId"
                value={formData.equipmentId}
                onChange={handleChange}
                options={equipmentOptions}
              />
              <Input
                label="Service Type"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                placeholder="e.g., Annual Service"
              />
            </div>
          </GlassPanel>
        )}

        {/* Incident Specifics */}
        {formData.type === 'incident' && (
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Incident Details
            </h3>
            <div className="space-y-4">
              <Select
                label="Severity"
                name="severity"
                value={formData.severity || ''}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select severity' },
                  { value: 'minor', label: 'Minor' },
                  { value: 'moderate', label: 'Moderate' },
                  { value: 'major', label: 'Major' },
                ]}
              />
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="resolved"
                  name="resolved"
                  checked={formData.resolved || false}
                  onChange={handleCheckboxChange}
                  className="w-4 h-4 rounded border-border-default bg-surface"
                />
                <label htmlFor="resolved" className="text-sm text-secondary">
                  Incident Resolved
                </label>
              </div>
              {formData.resolved && (
                <Textarea
                  label="Resolution Notes"
                  name="resolutionNotes"
                  value={formData.resolutionNotes}
                  onChange={handleChange}
                  placeholder="Describe how the incident was resolved..."
                />
              )}
            </div>
          </GlassPanel>
        )}

        {/* Conditions */}
        {(formData.type === 'dive' || formData.type === 'operations') && (
          <GlassPanel className="p-6">
            <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
              Conditions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Weather"
                name="weather"
                value={formData.weather}
                onChange={handleChange}
                placeholder="Clear, light wind"
              />
              <Input
                label="Sea State"
                name="seaState"
                value={formData.seaState}
                onChange={handleChange}
                placeholder="Calm"
              />
            </div>
          </GlassPanel>
        )}

        {/* Description */}
        <GlassPanel className="p-6">
          <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
            Description
          </h3>
          <Textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the dive, maintenance, operation, or incident..."
            required
            className="min-h-[150px]"
          />
        </GlassPanel>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Link to="/logs">
            <Button variant="secondary" type="button">
              Cancel
            </Button>
          </Link>
          <Button type="submit">
            <Save className="w-4 h-4" />
            {isEditing ? 'Save Changes' : 'Create Entry'}
          </Button>
        </div>
      </form>
    </div>
  );
}
