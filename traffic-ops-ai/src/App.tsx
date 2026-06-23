import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { 
  Dashboard, 
  LiveMap, 
  Events, 
  AIPrediction, 
  ScenarioSimulator, 
  ResourceOptimization, 
  Analytics, 
  Reports, 
  AICopilot, 
  SettingsPage 
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/map" element={<LiveMap />} />
          <Route path="/events" element={<Events />} />
          <Route path="/ai-prediction" element={<AIPrediction />} />
          <Route path="/simulator" element={<ScenarioSimulator />} />
          <Route path="/resources" element={<ResourceOptimization />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/copilot" element={<AICopilot />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
