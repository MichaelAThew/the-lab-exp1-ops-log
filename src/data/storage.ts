import type { LogEntry, Equipment } from '../types';

const LOGS_KEY = 'ops-log-entries';
const EQUIPMENT_KEY = 'ops-log-equipment';
const INITIALIZED_KEY = 'ops-log-initialized';

export function getLogEntries(): LogEntry[] {
  const data = localStorage.getItem(LOGS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveLogEntries(entries: LogEntry[]): void {
  localStorage.setItem(LOGS_KEY, JSON.stringify(entries));
}

export function addLogEntry(entry: LogEntry): void {
  const entries = getLogEntries();
  entries.unshift(entry); // Add to beginning (newest first)
  saveLogEntries(entries);
}

export function updateLogEntry(id: string, updates: Partial<LogEntry>): void {
  const entries = getLogEntries();
  const index = entries.findIndex(e => e.id === id);
  if (index !== -1) {
    entries[index] = { ...entries[index], ...updates, updatedAt: new Date().toISOString() };
    saveLogEntries(entries);
  }
}

export function deleteLogEntry(id: string): void {
  const entries = getLogEntries().filter(e => e.id !== id);
  saveLogEntries(entries);
}

export function getEquipment(): Equipment[] {
  const data = localStorage.getItem(EQUIPMENT_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveEquipment(equipment: Equipment[]): void {
  localStorage.setItem(EQUIPMENT_KEY, JSON.stringify(equipment));
}

export function addEquipmentItem(item: Equipment): void {
  const equipment = getEquipment();
  equipment.push(item);
  saveEquipment(equipment);
}

export function updateEquipmentItem(id: string, updates: Partial<Equipment>): void {
  const equipment = getEquipment();
  const index = equipment.findIndex(e => e.id === id);
  if (index !== -1) {
    equipment[index] = { ...equipment[index], ...updates };
    saveEquipment(equipment);
  }
}

export function deleteEquipmentItem(id: string): void {
  const equipment = getEquipment().filter(e => e.id !== id);
  saveEquipment(equipment);
}

export function isInitialized(): boolean {
  return localStorage.getItem(INITIALIZED_KEY) === 'true';
}

export function markInitialized(): void {
  localStorage.setItem(INITIALIZED_KEY, 'true');
}

export function clearAllData(): void {
  localStorage.removeItem(LOGS_KEY);
  localStorage.removeItem(EQUIPMENT_KEY);
  localStorage.removeItem(INITIALIZED_KEY);
}
