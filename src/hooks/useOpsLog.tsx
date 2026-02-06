import type { ReactNode } from 'react';
import { createContext, useContext, useReducer, useEffect } from 'react';
import type { LogEntry, Equipment, DashboardStats, LogType } from '../types';
import * as storage from '../data/storage';
import { initializeDemoData } from '../data/demo-data';

interface State {
  entries: LogEntry[];
  equipment: Equipment[];
  isLoading: boolean;
}

type Action =
  | { type: 'SET_ENTRIES'; payload: LogEntry[] }
  | { type: 'ADD_ENTRY'; payload: LogEntry }
  | { type: 'UPDATE_ENTRY'; payload: { id: string; updates: Partial<LogEntry> } }
  | { type: 'DELETE_ENTRY'; payload: string }
  | { type: 'SET_EQUIPMENT'; payload: Equipment[] }
  | { type: 'ADD_EQUIPMENT'; payload: Equipment }
  | { type: 'UPDATE_EQUIPMENT'; payload: { id: string; updates: Partial<Equipment> } }
  | { type: 'DELETE_EQUIPMENT'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_ENTRIES':
      return { ...state, entries: action.payload };
    case 'ADD_ENTRY':
      return { ...state, entries: [action.payload, ...state.entries] };
    case 'UPDATE_ENTRY':
      return {
        ...state,
        entries: state.entries.map((e) =>
          e.id === action.payload.id
            ? { ...e, ...action.payload.updates, updatedAt: new Date().toISOString() }
            : e
        ),
      };
    case 'DELETE_ENTRY':
      return { ...state, entries: state.entries.filter((e) => e.id !== action.payload) };
    case 'SET_EQUIPMENT':
      return { ...state, equipment: action.payload };
    case 'ADD_EQUIPMENT':
      return { ...state, equipment: [...state.equipment, action.payload] };
    case 'UPDATE_EQUIPMENT':
      return {
        ...state,
        equipment: state.equipment.map((e) =>
          e.id === action.payload.id ? { ...e, ...action.payload.updates } : e
        ),
      };
    case 'DELETE_EQUIPMENT':
      return { ...state, equipment: state.equipment.filter((e) => e.id !== action.payload) };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

interface OpsLogContextValue {
  entries: LogEntry[];
  equipment: Equipment[];
  isLoading: boolean;
  stats: DashboardStats;
  addEntry: (entry: Omit<LogEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateEntry: (id: string, updates: Partial<LogEntry>) => void;
  deleteEntry: (id: string) => void;
  getEntry: (id: string) => LogEntry | undefined;
  addEquipment: (item: Omit<Equipment, 'id' | 'maintenanceHistory'>) => void;
  updateEquipment: (id: string, updates: Partial<Equipment>) => void;
  deleteEquipment: (id: string) => void;
  getEquipment: (id: string) => Equipment | undefined;
}

const OpsLogContext = createContext<OpsLogContextValue | null>(null);

export function OpsLogProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    entries: [],
    equipment: [],
    isLoading: true,
  });

  // Initialize data on mount
  useEffect(() => {
    initializeDemoData();
    dispatch({ type: 'SET_ENTRIES', payload: storage.getLogEntries() });
    dispatch({ type: 'SET_EQUIPMENT', payload: storage.getEquipment() });
    dispatch({ type: 'SET_LOADING', payload: false });
  }, []);

  // Calculate dashboard stats
  const stats: DashboardStats = {
    totalEntries: state.entries.length,
    entriesByType: state.entries.reduce(
      (acc, entry) => {
        acc[entry.type] = (acc[entry.type] || 0) + 1;
        return acc;
      },
      {} as Record<LogType, number>
    ),
    recentEntries: state.entries.slice(0, 5),
    equipmentDueSoon: state.equipment.filter(
      (e) => e.status === 'due' || e.status === 'overdue'
    ),
    totalDiveTime: state.entries
      .filter((e) => e.type === 'dive' && e.duration)
      .reduce((sum, e) => sum + (e.duration || 0), 0),
    averageDepth:
      state.entries.filter((e) => e.type === 'dive' && e.avgDepth).length > 0
        ? state.entries
            .filter((e) => e.type === 'dive' && e.avgDepth)
            .reduce((sum, e) => sum + (e.avgDepth || 0), 0) /
          state.entries.filter((e) => e.type === 'dive' && e.avgDepth).length
        : 0,
    deepestDive: Math.max(
      0,
      ...state.entries.filter((e) => e.type === 'dive').map((e) => e.maxDepth || 0)
    ),
  };

  const addEntry = (entry: Omit<LogEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newEntry: LogEntry = {
      ...entry,
      id: `log-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    storage.addLogEntry(newEntry);
    dispatch({ type: 'ADD_ENTRY', payload: newEntry });
  };

  const updateEntry = (id: string, updates: Partial<LogEntry>) => {
    storage.updateLogEntry(id, updates);
    dispatch({ type: 'UPDATE_ENTRY', payload: { id, updates } });
  };

  const deleteEntry = (id: string) => {
    storage.deleteLogEntry(id);
    dispatch({ type: 'DELETE_ENTRY', payload: id });
  };

  const getEntry = (id: string) => state.entries.find((e) => e.id === id);

  const addEquipment = (item: Omit<Equipment, 'id' | 'maintenanceHistory'>) => {
    const newItem: Equipment = {
      ...item,
      id: `equip-${Date.now()}`,
      maintenanceHistory: [],
    };
    storage.addEquipmentItem(newItem);
    dispatch({ type: 'ADD_EQUIPMENT', payload: newItem });
  };

  const updateEquipment = (id: string, updates: Partial<Equipment>) => {
    storage.updateEquipmentItem(id, updates);
    dispatch({ type: 'UPDATE_EQUIPMENT', payload: { id, updates } });
  };

  const deleteEquipment = (id: string) => {
    storage.deleteEquipmentItem(id);
    dispatch({ type: 'DELETE_EQUIPMENT', payload: id });
  };

  const getEquipment = (id: string) => state.equipment.find((e) => e.id === id);

  return (
    <OpsLogContext.Provider
      value={{
        entries: state.entries,
        equipment: state.equipment,
        isLoading: state.isLoading,
        stats,
        addEntry,
        updateEntry,
        deleteEntry,
        getEntry,
        addEquipment,
        updateEquipment,
        deleteEquipment,
        getEquipment,
      }}
    >
      {children}
    </OpsLogContext.Provider>
  );
}

export function useOpsLog() {
  const context = useContext(OpsLogContext);
  if (!context) {
    throw new Error('useOpsLog must be used within an OpsLogProvider');
  }
  return context;
}
