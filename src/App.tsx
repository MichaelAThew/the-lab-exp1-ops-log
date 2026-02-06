import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { OpsLogProvider } from './hooks/useOpsLog';
import { Layout } from './components/layout';
import {
  Dashboard,
  LogList,
  LogDetail,
  LogForm,
  EquipmentList,
  EquipmentDetail,
  EquipmentForm,
} from './pages';

export default function App() {
  return (
    <BrowserRouter>
      <OpsLogProvider>
        <Layout>
          <Routes>
            {/* Dashboard */}
            <Route path="/" element={<Dashboard />} />

            {/* Log Entries */}
            <Route path="/logs" element={<LogList />} />
            <Route path="/logs/new" element={<LogForm />} />
            <Route path="/logs/:id" element={<LogDetail />} />
            <Route path="/logs/:id/edit" element={<LogForm />} />

            {/* Equipment */}
            <Route path="/equipment" element={<EquipmentList />} />
            <Route path="/equipment/new" element={<EquipmentForm />} />
            <Route path="/equipment/:id" element={<EquipmentDetail />} />
            <Route path="/equipment/:id/edit" element={<EquipmentForm />} />
          </Routes>
        </Layout>
      </OpsLogProvider>
    </BrowserRouter>
  );
}
