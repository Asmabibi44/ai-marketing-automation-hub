import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ContentMaker from './pages/ContentMaker.jsx';
import Drafts from './pages/Drafts.jsx';
import Leads from './pages/Leads.jsx';
import Reports from './pages/Reports.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create" element={<ContentMaker />} />
        <Route path="/drafts" element={<Drafts />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}
