export type LogType = 'dive' | 'maintenance' | 'operations' | 'incident';
export type LogStatus = 'routine' | 'attention' | 'critical';
export type EquipmentStatus = 'ok' | 'due' | 'overdue';

export interface LogEntry {
  id: string;
  type: LogType;
  date: string; // ISO date string
  time: string; // HH:MM format
  location: string;
  description: string;
  duration?: number; // minutes
  status: LogStatus;
  createdAt: string;
  updatedAt: string;

  // Dive-specific fields
  maxDepth?: number; // meters
  avgDepth?: number; // meters
  visibility?: string;
  waterTemp?: number; // celsius
  buddy?: string;
  gasMix?: string;
  surfaceInterval?: number; // minutes since last dive
  depthProfile?: DepthPoint[]; // for visualization

  // Equipment/Maintenance specific
  equipmentId?: string;
  serviceType?: string;

  // Conditions (for dives/operations)
  weather?: string;
  seaState?: string;
  equipmentUsed?: string[];

  // Incident specific
  severity?: 'minor' | 'moderate' | 'major';
  resolved?: boolean;
  resolutionNotes?: string;
}

export interface DepthPoint {
  time: number; // minutes into dive
  depth: number; // meters
}

export interface Equipment {
  id: string;
  name: string;
  type: EquipmentType;
  serialNumber?: string;
  manufacturer?: string;
  model?: string;
  purchaseDate?: string;
  lastService: string;
  nextServiceDue: string;
  status: EquipmentStatus;
  notes?: string;
  maintenanceHistory: MaintenanceRecord[];
}

export type EquipmentType =
  | 'regulator'
  | 'bcd'
  | 'tank'
  | 'wetsuit'
  | 'drysuit'
  | 'computer'
  | 'mask'
  | 'fins'
  | 'light'
  | 'camera'
  | 'tool'
  | 'safety'
  | 'other';

export interface MaintenanceRecord {
  id: string;
  date: string;
  type: string;
  description: string;
  cost?: number;
  technician?: string;
}

// Dashboard stats
export interface DashboardStats {
  totalEntries: number;
  entriesByType: Record<LogType, number>;
  recentEntries: LogEntry[];
  equipmentDueSoon: Equipment[];
  totalDiveTime: number; // minutes
  averageDepth: number;
  deepestDive: number;
}
