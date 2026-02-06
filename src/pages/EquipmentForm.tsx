import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useOpsLog } from '../hooks/useOpsLog';
import { GlassPanel, Button, Input, Select, Textarea } from '../components/ui';
import type { Equipment, EquipmentType, EquipmentStatus } from '../types';

const typeOptions: { value: EquipmentType; label: string }[] = [
  { value: 'regulator', label: 'Regulator' },
  { value: 'bcd', label: 'BCD' },
  { value: 'tank', label: 'Tank' },
  { value: 'wetsuit', label: 'Wetsuit' },
  { value: 'drysuit', label: 'Drysuit' },
  { value: 'computer', label: 'Dive Computer' },
  { value: 'mask', label: 'Mask' },
  { value: 'fins', label: 'Fins' },
  { value: 'light', label: 'Light' },
  { value: 'camera', label: 'Camera' },
  { value: 'tool', label: 'Tool' },
  { value: 'safety', label: 'Safety Equipment' },
  { value: 'other', label: 'Other' },
];

const statusOptions: { value: EquipmentStatus; label: string }[] = [
  { value: 'ok', label: 'OK' },
  { value: 'due', label: 'Service Due Soon' },
  { value: 'overdue', label: 'Service Overdue' },
];

export function EquipmentForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getEquipment, addEquipment, updateEquipment } = useOpsLog();

  const isEditing = Boolean(id);
  const existingItem = id ? getEquipment(id) : undefined;

  const [formData, setFormData] = useState<Partial<Equipment>>({
    name: '',
    type: 'regulator',
    serialNumber: '',
    manufacturer: '',
    model: '',
    purchaseDate: '',
    lastService: new Date().toISOString().split('T')[0],
    nextServiceDue: '',
    status: 'ok',
    notes: '',
  });

  useEffect(() => {
    if (existingItem) {
      setFormData(existingItem);
    }
  }, [existingItem]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isEditing && id) {
      updateEquipment(id, formData);
    } else {
      addEquipment(formData as Omit<Equipment, 'id' | 'maintenanceHistory'>);
    }

    navigate('/equipment');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/equipment">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-primary">
          {isEditing ? 'Edit Equipment' : 'Add Equipment'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <GlassPanel className="p-6">
          <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
            Equipment Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Primary Regulator"
              required
              className="md:col-span-2"
            />
            <Select
              label="Type"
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
              label="Manufacturer"
              name="manufacturer"
              value={formData.manufacturer}
              onChange={handleChange}
              placeholder="e.g., Apeks"
            />
            <Input
              label="Model"
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="e.g., XTX 200"
            />
            <Input
              label="Serial Number"
              name="serialNumber"
              value={formData.serialNumber}
              onChange={handleChange}
              placeholder="e.g., APK-2024-78542"
              className="md:col-span-2"
            />
          </div>
        </GlassPanel>

        {/* Service Info */}
        <GlassPanel className="p-6">
          <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
            Service Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Purchase Date"
              name="purchaseDate"
              type="date"
              value={formData.purchaseDate}
              onChange={handleChange}
            />
            <Input
              label="Last Service"
              name="lastService"
              type="date"
              value={formData.lastService}
              onChange={handleChange}
              required
            />
            <Input
              label="Next Service Due"
              name="nextServiceDue"
              type="date"
              value={formData.nextServiceDue}
              onChange={handleChange}
              required
            />
          </div>
        </GlassPanel>

        {/* Notes */}
        <GlassPanel className="p-6">
          <h3 className="font-mono text-sm font-bold text-secondary uppercase tracking-wider mb-4">
            Notes
          </h3>
          <Textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes about this equipment..."
          />
        </GlassPanel>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Link to="/equipment">
            <Button variant="secondary" type="button">
              Cancel
            </Button>
          </Link>
          <Button type="submit">
            <Save className="w-4 h-4" />
            {isEditing ? 'Save Changes' : 'Add Equipment'}
          </Button>
        </div>
      </form>
    </div>
  );
}
