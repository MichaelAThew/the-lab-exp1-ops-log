# Ops Log — The Lab Experiment 1

Digital logbook application for tracking dives, equipment maintenance, and field operations. Part of [The Lab](https://thelab.dev) portfolio experiments.

![Dashboard](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4)

## Features

### Dashboard
- Summary statistics (total entries, dive count, bottom time, deepest dive)
- Recent entries feed
- Entry distribution chart by type
- Equipment alerts for items due or overdue for service

### Log Entry System
- **Dive Logs**: Depth profile visualization, max/avg depth, water temp, visibility, buddy, gas mix
- **Maintenance**: Equipment service records, linked to equipment inventory
- **Operations**: Hull inspections, commercial work, field ops
- **Incident Reports**: Severity levels, resolution tracking

### Equipment Tracker
- Full inventory management
- Service due date tracking with visual alerts
- Maintenance history per item
- Equipment types: regulators, BCDs, tanks, computers, lights, etc.

### Data Persistence
- localStorage-based (no backend required)
- Demo data pre-loaded on first visit
- Search and filter across all entries

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| State | React Context + useReducer |
| Charts | Recharts |
| Routing | React Router |
| Icons | Lucide React |
| Dates | date-fns |

## Design System

Dark theme matching The Lab portfolio:
- Background: `#0A0A0F` (near-black)
- Accent: `#FBBF24` (amber)
- Glassmorphism panels with backdrop blur
- Fonts: Inter (body) + JetBrains Mono (data)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── dashboard/    # StatCard, RecentEntries, Charts
│   ├── layout/       # Header, Layout
│   ├── log/          # LogEntryCard, DepthProfile
│   └── ui/           # GlassPanel, Button, Badge, Input
├── data/
│   ├── demo-data.ts  # Pre-populated sample data
│   └── storage.ts    # localStorage persistence
├── hooks/
│   └── useOpsLog.tsx # Context provider + state management
├── pages/            # Route components
└── types/            # TypeScript interfaces
```

## Connection to Background

This experiment translates Michael's physical-world logbook experience into software:

- **Navy dive logs** → Structured record keeping
- **Yacht maintenance logs** → Equipment tracking patterns
- **Oil field daily ops reports** → Incident documentation
- **Paper logbooks across careers** → Digitization of analog workflows

## License

MIT
