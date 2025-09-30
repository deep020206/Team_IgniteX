import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import CodeSearch from './pages/CodeSearch';
import DiagnosisEntry from './pages/DiagnosisEntry';
import Translation from './pages/Translation';
import MedicineSuggestions from './pages/MedicineSuggestions';
import Analytics from './pages/Analytics';
import FHIRBundles from './pages/FHIRBundles';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-primary-bg">
        <Navigation />
        <main className="pt-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/search" element={<CodeSearch />} />
            <Route path="/diagnosis" element={<DiagnosisEntry />} />
            <Route path="/translate" element={<Translation />} />
            <Route path="/medicines" element={<MedicineSuggestions />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/bundles" element={<FHIRBundles />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
