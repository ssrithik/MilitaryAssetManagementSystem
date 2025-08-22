import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import LoginPage from "./components/LoginPage";
import RegistrationPage from "./components/RegistrationPage";
import AdminDashboard from "./components/AdminDashboard";
import BaseCommanderDashboard from "./components/BaseCommanderDashboard";
import LogisticsOfficerDashboard from "./components/LogisticsOfficerDashboard";
import PurchasesPage from "./components/PurchasesPage";
import TransfersPage from './components/TransfersPage';
import InventoryPage from "./components/InventoryPage";
import AssignmentPage from "./components/AssignmentPage";
import ExpenditurePage from "./components/ExpenditurePage";
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
  const user = localStorage.getItem("currentUser");
  console.log("Loaded user from localStorage:", user);
  return user ? JSON.parse(user) : null;
});

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem("currentUser", JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/register" element={<RegistrationPage />} />
       <Route path="/dashboard/admin" element={<AdminDashboard currentUser={currentUser} />} />
<Route path="/dashboard/base-commander" element={<BaseCommanderDashboard currentUser={currentUser} />} />
<Route path="/dashboard/logistics-officer" element={<LogisticsOfficerDashboard currentUser={currentUser} />} />
        <Route path="/purchases" element={<PurchasesPage currentUser={currentUser} />} />
        <Route path="/transfers" element={<TransfersPage currentUser={currentUser} />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/assignments" element={<AssignmentPage currentUser={currentUser} />} />
        <Route path="/expenditures" element={<ExpenditurePage currentUser={currentUser} />} />
      </Routes>
    </Router>
  );
}

export default App;
