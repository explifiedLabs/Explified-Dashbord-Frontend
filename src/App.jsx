import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import YouTube from './pages/YouTube';
import Domains from './pages/Domains';
import UserData from './pages/UserData';
import VTracker from './pages/VTracker';
import LoginPage from './pages/LoginPage';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="youtube" element={<YouTube />} />
            <Route path="domains" element={<Domains />} />
            <Route path="users" element={<UserData />} />
            <Route path="v-tracker" element={<VTracker />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
