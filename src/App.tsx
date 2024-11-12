import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Comparison from './pages/Comparison';
import Trends from './pages/Trends'; // Corrected import path
import Calculator from './pages/Calculator';
import Stations from './pages/Stations';
import Alerts from './pages/Alerts';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex">
        <Sidebar />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/comparison" element={<Comparison />} />
              <Route path="/trends" element={<Trends />} />
              <Route path="/calculator" element={<Calculator />} />
              <Route path="/stations" element={<Stations />} />
              <Route path="/alerts" element={<Alerts />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;