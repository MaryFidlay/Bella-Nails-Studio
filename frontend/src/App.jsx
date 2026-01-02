import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginUser from './pages/LoginUser';
import LoginCompany from './pages/LoginCompany';
import DashboardUser from './pages/DashboardUser';
import DashboardCompany from './pages/DashboardCompany';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginUser />} />
        <Route path="/login-company" element={<LoginCompany />} />
        <Route path="/dashboard-user" element={<DashboardUser />} />
        <Route path="/dashboard-company" element={<DashboardCompany />} />
      </Routes>
    </Router>
  );
}

export default App;