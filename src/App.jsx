import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import YouTube from './pages/YouTube';
import Flagship from './pages/Flagship';
import UserData from './pages/UserData';
import VTracker from './pages/VTracker';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="youtube" element={<YouTube />} />
            <Route path="flagship" element={<Flagship />} />
            <Route path="users" element={<UserData />} />
            <Route path="v-tracker" element={<VTracker />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
