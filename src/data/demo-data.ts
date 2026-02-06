import type { LogEntry, Equipment, DepthPoint } from '../types';

// Generate realistic depth profile
function generateDepthProfile(maxDepth: number, duration: number): DepthPoint[] {
  const points: DepthPoint[] = [];
  const interval = 1; // 1 minute intervals

  for (let t = 0; t <= duration; t += interval) {
    let depth: number;
    const progress = t / duration;

    if (progress < 0.1) {
      // Descent phase
      depth = (progress / 0.1) * maxDepth;
    } else if (progress < 0.7) {
      // Bottom time with slight variations
      depth = maxDepth * (0.85 + Math.random() * 0.15);
    } else if (progress < 0.85) {
      // Gradual ascent
      const ascentProgress = (progress - 0.7) / 0.15;
      depth = maxDepth * (1 - ascentProgress * 0.7);
    } else {
      // Safety stop and surface
      const finalProgress = (progress - 0.85) / 0.15;
      if (finalProgress < 0.6) {
        depth = 5; // Safety stop at 5m
      } else {
        depth = 5 * (1 - (finalProgress - 0.6) / 0.4);
      }
    }

    points.push({ time: t, depth: Math.max(0, Math.round(depth * 10) / 10) });
  }

  return points;
}

export const demoLogEntries: LogEntry[] = [
  {
    id: 'log-001',
    type: 'dive',
    date: '2026-02-04',
    time: '09:30',
    location: 'Blue Heron Bridge, FL',
    description: 'Morning dive at Blue Heron Bridge. Excellent visibility, spotted several seahorses and a juvenile batfish. Practiced buoyancy control near the pier pilings.',
    duration: 52,
    status: 'routine',
    maxDepth: 18,
    avgDepth: 12,
    visibility: '15m+',
    waterTemp: 24,
    buddy: 'Sarah Chen',
    gasMix: 'Air (21%)',
    surfaceInterval: 0,
    weather: 'Clear, light wind',
    seaState: 'Calm',
    equipmentUsed: ['Primary Reg', 'BCD-1', 'Computer', 'Camera'],
    depthProfile: generateDepthProfile(18, 52),
    createdAt: '2026-02-04T10:45:00Z',
    updatedAt: '2026-02-04T10:45:00Z',
  },
  {
    id: 'log-002',
    type: 'dive',
    date: '2026-02-03',
    time: '14:00',
    location: 'USS Oriskany, Pensacola FL',
    description: 'Deep dive to the flight deck of the Oriskany. Strong current at depth, had to cut bottom time short. Observed large schools of amberjack and several goliath groupers.',
    duration: 38,
    status: 'attention',
    maxDepth: 42,
    avgDepth: 35,
    visibility: '25m',
    waterTemp: 21,
    buddy: 'Mike Rodriguez',
    gasMix: 'Nitrox 32%',
    surfaceInterval: 180,
    weather: 'Partly cloudy',
    seaState: 'Moderate chop',
    equipmentUsed: ['Primary Reg', 'BCD-1', 'Backup Reg', 'Computer', 'SMB'],
    depthProfile: generateDepthProfile(42, 38),
    createdAt: '2026-02-03T16:30:00Z',
    updatedAt: '2026-02-03T16:30:00Z',
  },
  {
    id: 'log-003',
    type: 'maintenance',
    date: '2026-02-02',
    time: '10:00',
    location: 'Home Workshop',
    description: 'Annual regulator service completed. Replaced HP seat, LP seat, and all o-rings. Intermediate pressure adjusted to 135 PSI. Full function test passed.',
    duration: 120,
    status: 'routine',
    equipmentId: 'equip-001',
    serviceType: 'Annual Service',
    createdAt: '2026-02-02T12:30:00Z',
    updatedAt: '2026-02-02T12:30:00Z',
  },
  {
    id: 'log-004',
    type: 'operations',
    date: '2026-02-01',
    time: '08:00',
    location: 'Tampa Bay Marina',
    description: 'Hull inspection and cleaning for M/Y Serenity. Documented prop condition - minor cavitation damage noted on starboard prop, recommend monitoring. Cleaned zincs, checked thru-hulls.',
    duration: 240,
    status: 'attention',
    weather: 'Overcast',
    seaState: 'Protected marina',
    equipmentUsed: ['Surface Supply', 'Hull Brush Kit', 'Underwater Camera'],
    createdAt: '2026-02-01T14:00:00Z',
    updatedAt: '2026-02-01T14:00:00Z',
  },
  {
    id: 'log-005',
    type: 'dive',
    date: '2026-01-30',
    time: '11:15',
    location: 'Rainbow River, FL',
    description: 'Drift dive down Rainbow River. Crystal clear spring water, amazing visibility. Counted 12 manatees! Gentle current made for relaxing dive.',
    duration: 65,
    status: 'routine',
    maxDepth: 8,
    avgDepth: 4,
    visibility: '30m+',
    waterTemp: 22,
    buddy: 'Solo (recreational)',
    gasMix: 'Air (21%)',
    surfaceInterval: 0,
    weather: 'Sunny, warm',
    seaState: 'N/A - River',
    equipmentUsed: ['Primary Reg', 'BCD-1', 'Computer'],
    depthProfile: generateDepthProfile(8, 65),
    createdAt: '2026-01-30T13:00:00Z',
    updatedAt: '2026-01-30T13:00:00Z',
  },
  {
    id: 'log-006',
    type: 'incident',
    date: '2026-01-28',
    time: '15:45',
    location: 'Gulf of Mexico - 12nm offshore',
    description: 'Free-flow incident on backup regulator during safety stop. Isolated backup and completed dive on primary. Root cause: debris in second stage valve seat. Regulator serviced and cleared.',
    duration: 45,
    status: 'critical',
    severity: 'moderate',
    resolved: true,
    resolutionNotes: 'Backup regulator disassembled, cleaned, and tested. Added pre-dive purge to checklist.',
    maxDepth: 28,
    buddy: 'Team (3 divers)',
    equipmentUsed: ['Primary Reg', 'Backup Reg', 'BCD-1'],
    createdAt: '2026-01-28T18:00:00Z',
    updatedAt: '2026-01-29T10:00:00Z',
  },
  {
    id: 'log-007',
    type: 'dive',
    date: '2026-01-25',
    time: '08:45',
    location: 'Devil\'s Den, Williston FL',
    description: 'Cave orientation dive at Devil\'s Den. Practiced line following and buoyancy in overhead environment. Prehistoric bone bed clearly visible. Water temp constant at 72°F year-round.',
    duration: 48,
    status: 'routine',
    maxDepth: 16,
    avgDepth: 12,
    visibility: '20m',
    waterTemp: 22,
    buddy: 'James Park (Instructor)',
    gasMix: 'Air (21%)',
    surfaceInterval: 0,
    weather: 'N/A - Indoor',
    equipmentUsed: ['Primary Reg', 'Backup Reg', 'BCD-1', 'Primary Light', 'Backup Light', 'Reel'],
    depthProfile: generateDepthProfile(16, 48),
    createdAt: '2026-01-25T10:00:00Z',
    updatedAt: '2026-01-25T10:00:00Z',
  },
  {
    id: 'log-008',
    type: 'maintenance',
    date: '2026-01-20',
    time: '14:00',
    location: 'Dive Shop - Clearwater',
    description: 'BCD bladder inspection and inflator service. Replaced corroded dump valve on right shoulder. All seams inspected - no leaks detected. Inflator mechanism cleaned and lubricated.',
    duration: 90,
    status: 'routine',
    equipmentId: 'equip-002',
    serviceType: 'Inspection & Repair',
    createdAt: '2026-01-20T16:00:00Z',
    updatedAt: '2026-01-20T16:00:00Z',
  },
  {
    id: 'log-009',
    type: 'operations',
    date: '2026-01-18',
    time: '06:00',
    location: 'Port of Tampa',
    description: 'Commercial hull survey for insurance. Documented hull condition with video and stills. Minor osmotic blistering on port side below waterline - recommended for monitoring. Full report submitted to underwriters.',
    duration: 360,
    status: 'routine',
    weather: 'Clear',
    seaState: 'Calm - protected port',
    equipmentUsed: ['Surface Supply', 'Underwater Camera', 'Thickness Gauge'],
    createdAt: '2026-01-18T14:00:00Z',
    updatedAt: '2026-01-18T14:00:00Z',
  },
  {
    id: 'log-010',
    type: 'dive',
    date: '2026-01-15',
    time: '10:30',
    location: 'Spiegel Grove, Key Largo FL',
    description: 'Wreck penetration dive on the Spiegel Grove. Entered through helicopter deck, explored bridge section. Incredible coral growth on superstructure. Spotted a large green moray in the wheelhouse.',
    duration: 44,
    status: 'routine',
    maxDepth: 39,
    avgDepth: 30,
    visibility: '20m',
    waterTemp: 25,
    buddy: 'Dave Wilson',
    gasMix: 'Nitrox 32%',
    surfaceInterval: 120,
    weather: 'Sunny, light breeze',
    seaState: 'Light swell',
    equipmentUsed: ['Primary Reg', 'Backup Reg', 'BCD-1', 'Primary Light', 'Reel', 'Computer'],
    depthProfile: generateDepthProfile(39, 44),
    createdAt: '2026-01-15T12:30:00Z',
    updatedAt: '2026-01-15T12:30:00Z',
  },
];

export const demoEquipment: Equipment[] = [
  {
    id: 'equip-001',
    name: 'Primary Regulator',
    type: 'regulator',
    manufacturer: 'Apeks',
    model: 'XTX 200',
    serialNumber: 'APK-2024-78542',
    purchaseDate: '2024-03-15',
    lastService: '2026-02-02',
    nextServiceDue: '2027-02-02',
    status: 'ok',
    notes: 'Primary regulator for recreational and tech diving. DIN connection.',
    maintenanceHistory: [
      {
        id: 'maint-001',
        date: '2026-02-02',
        type: 'Annual Service',
        description: 'Full rebuild - HP seat, LP seat, o-rings replaced. IP set to 135 PSI.',
        cost: 175,
        technician: 'Bob\'s Dive Shop',
      },
      {
        id: 'maint-002',
        date: '2025-02-10',
        type: 'Annual Service',
        description: 'Standard annual service, all o-rings replaced.',
        cost: 150,
        technician: 'Apeks Authorized',
      },
    ],
  },
  {
    id: 'equip-002',
    name: 'Travel BCD',
    type: 'bcd',
    manufacturer: 'Scubapro',
    model: 'Hydros Pro',
    serialNumber: 'SP-HP-2023-4521',
    purchaseDate: '2023-08-20',
    lastService: '2026-01-20',
    nextServiceDue: '2027-01-20',
    status: 'ok',
    notes: 'Lightweight travel BCD. Modular design.',
    maintenanceHistory: [
      {
        id: 'maint-003',
        date: '2026-01-20',
        type: 'Inspection & Repair',
        description: 'Replaced corroded dump valve. All seams checked.',
        cost: 85,
        technician: 'Dive Shop Clearwater',
      },
    ],
  },
  {
    id: 'equip-003',
    name: 'Dive Computer',
    type: 'computer',
    manufacturer: 'Shearwater',
    model: 'Perdix 2',
    serialNumber: 'SHW-P2-89421',
    purchaseDate: '2025-01-10',
    lastService: '2025-01-10',
    nextServiceDue: '2026-01-10',
    status: 'overdue',
    notes: 'Primary dive computer. AI capable. Firmware v42.',
    maintenanceHistory: [],
  },
  {
    id: 'equip-004',
    name: 'Backup Regulator',
    type: 'regulator',
    manufacturer: 'Apeks',
    model: 'XL4+',
    serialNumber: 'APK-2022-45123',
    purchaseDate: '2022-06-01',
    lastService: '2025-06-15',
    nextServiceDue: '2026-06-15',
    status: 'ok',
    notes: 'Stage/backup regulator. Yoke connection for rentals.',
    maintenanceHistory: [
      {
        id: 'maint-004',
        date: '2025-06-15',
        type: 'Annual Service',
        description: 'Standard annual rebuild.',
        cost: 125,
        technician: 'Apeks Authorized',
      },
    ],
  },
  {
    id: 'equip-005',
    name: 'Aluminum 80 Tank',
    type: 'tank',
    manufacturer: 'Luxfer',
    model: 'AL80',
    serialNumber: 'LX-80-2021-7845',
    purchaseDate: '2021-04-01',
    lastService: '2026-01-05',
    nextServiceDue: '2027-01-05',
    status: 'ok',
    notes: 'Primary recreational tank. Yellow boot.',
    maintenanceHistory: [
      {
        id: 'maint-005',
        date: '2026-01-05',
        type: 'Visual Inspection',
        description: 'Annual VIP passed. No corrosion or damage.',
        cost: 35,
        technician: 'Local Dive Shop',
      },
      {
        id: 'maint-006',
        date: '2026-01-05',
        type: 'Hydro Test',
        description: '5-year hydro test passed.',
        cost: 45,
        technician: 'Hydro Testing Inc',
      },
    ],
  },
  {
    id: 'equip-006',
    name: 'Primary Light',
    type: 'light',
    manufacturer: 'Light & Motion',
    model: 'Sola Dive Pro 2000',
    serialNumber: 'LM-SDP-78452',
    purchaseDate: '2024-11-15',
    lastService: '2024-11-15',
    nextServiceDue: '2026-02-15',
    status: 'due',
    notes: 'Primary dive light. Check o-rings before every dive.',
    maintenanceHistory: [],
  },
  {
    id: 'equip-007',
    name: '5mm Wetsuit',
    type: 'wetsuit',
    manufacturer: 'Fourth Element',
    model: 'Xenos 5mm',
    serialNumber: 'N/A',
    purchaseDate: '2024-02-01',
    lastService: '2024-02-01',
    nextServiceDue: '2026-08-01',
    status: 'ok',
    notes: 'Full suit for Florida winter diving. Size L.',
    maintenanceHistory: [],
  },
];

export function initializeDemoData(): void {
  // Check if already initialized
  const initialized = localStorage.getItem('ops-log-initialized');
  if (initialized === 'true') return;

  // Save demo data
  localStorage.setItem('ops-log-entries', JSON.stringify(demoLogEntries));
  localStorage.setItem('ops-log-equipment', JSON.stringify(demoEquipment));
  localStorage.setItem('ops-log-initialized', 'true');
}
