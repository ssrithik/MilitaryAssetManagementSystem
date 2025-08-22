import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {
  const [filters, setFilters] = useState({
    dateFrom: "",
    dateTo: "",
    base: "",
    equipmentType: ""
  });
  const [keyMetrics, setKeyMetrics] = useState({
    openingBalance: 0,
    closingBalance: 0,
    purchases: 0,
    transfersIn: 0,
    transfersOut: 0,
    assigned: 0,
    expended: 0
  });
  const [showNetMovementDetails, setShowNetMovementDetails] = useState(false);

  const navigate = useNavigate();

  const handleFilterChange = (e) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const fetchMetrics = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (filters.dateFrom) queryParams.append("fromDate", filters.dateFrom);
      if (filters.dateTo) queryParams.append("toDate", filters.dateTo);
      if (filters.base) queryParams.append("base", filters.base);
      if (filters.equipmentType) queryParams.append("equipmentType", filters.equipmentType);

      const res = await axios.get(`http://localhost:5000/api/dashboard/metrics?${queryParams.toString()}`);
      setKeyMetrics(res.data);
    } catch (err) {
      console.error("Failed to fetch dashboard metrics:", err);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, [filters]);

  return (
    <div style={pageStyle}>
      <h1 style={headerStyle}>Admin Dashboard</h1>

      <div style={filterContainerStyle}>
        <div style={filterGroupStyle}>
          <label style={labelStyle}>Date From:</label>
          <input type="date" name="dateFrom" value={filters.dateFrom} onChange={handleFilterChange} style={inputStyle} />
        </div>
        <div style={filterGroupStyle}>
          <label style={labelStyle}>Date To:</label>
          <input type="date" name="dateTo" value={filters.dateTo} onChange={handleFilterChange} style={inputStyle} />
        </div>
        <div style={filterGroupStyle}>
          <label style={labelStyle}>Base:</label>
          <select name="base" value={filters.base} onChange={handleFilterChange} style={inputStyle}>
            <option value="">All</option>
            <option value="Base Alpha">Base Alpha</option>
            <option value="Base Bravo">Base Bravo</option>
            <option value="Base Charlie">Base Charlie</option> 
  <option value="Base Delta">Base Delta</option>
  <option value="Base Echo">Base Echo</option>
          </select>
        </div>
        <div style={filterGroupStyle}>
          <label style={labelStyle}>Equipment Type:</label>
          <select name="equipmentType" value={filters.equipmentType} onChange={handleFilterChange} style={inputStyle}>
            <option value="">All</option>
            <option value="Vehicle">Vehicle</option>
            <option value="Weapon">Weapon</option>
            <option value="Ammunition">Ammunition</option>
          </select>
        </div>
      </div>

      <div style={metricsContainerStyle}>
        <MetricCard label="Opening Balance" value={keyMetrics.openingBalance} />
        <MetricCard
  label="Net Movement"
  value={
    (Number(keyMetrics.purchases) || 0) +
    (Number(keyMetrics.transfersIn) || 0) -
    (Number(keyMetrics.transfersOut) || 0)
  }
  clickable
  onClick={() => setShowNetMovementDetails(true)}
/>
        <MetricCard label="Closing Balance" value={keyMetrics.closingBalance} />
        <MetricCard label="Assigned Assets" value={keyMetrics.assigned} />
        <MetricCard label="Expended Assets" value={keyMetrics.expended} />
      </div>

      {showNetMovementDetails && (
        <div style={popupOverlayStyle} onClick={() => setShowNetMovementDetails(false)}>
          <div style={popupContentStyle} onClick={e => e.stopPropagation()}>
            <h2>Net Movement Details</h2>
            <ul>
              <li>Purchases: {keyMetrics.purchases}</li>
              <li>Transfers In: {keyMetrics.transfersIn}</li>
              <li>Transfers Out: {keyMetrics.transfersOut}</li>
            </ul>
            <button style={popupCloseButtonStyle} onClick={() => setShowNetMovementDetails(false)}>Close</button>
          </div>
        </div>
      )}

      <div style={navButtonsContainerStyle}>
        <button style={buttonStyle} onClick={() => navigate('/purchases')}>Go to Purchases</button>
        <button style={buttonStyle} onClick={() => navigate('/transfers')}>Go to Transfers</button>
        <button style={buttonStyle} onClick={() => navigate('/inventory')}>Go to Inventory</button>
        <button style={buttonStyle} onClick={() => navigate('/expenditures')}>Go to Expenditures</button>
        <button style={buttonStyle} onClick={() => navigate('/assignments')}>Go to Assignments</button>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, clickable, onClick }) => (
  <div
    style={{
      ...metricCardStyle,
      cursor: clickable ? "pointer" : "default",
      backgroundColor: clickable ? "#4f8cff" : "#23272c",
      boxShadow: clickable ? "0 4px 14px rgba(79,140,255,0.7)" : "0 6px 32px rgba(0,0,0,0.15)"
    }}
    onClick={onClick}
  >
    <h3>{label}</h3>
    <p style={{ fontSize: "1.7rem", fontWeight: "bold", marginTop: 6 }}>{value}</p>
  </div>
);

const pageStyle = {
  minHeight: "100vh",
  padding: "50px 30px",
  background: "linear-gradient(120deg, #1e2125, #31343a 65%, #484c54)",
  color: "#fff",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const headerStyle = {
  fontSize: "3rem",
  fontWeight: "bold",
  marginBottom: 50,
  textAlign: "center",
  letterSpacing: "1px",
};

const filterContainerStyle = {
  display: "flex",
  gap: 25,
  flexWrap: "wrap",
  justifyContent: "center",
  marginBottom: 50,
};

const filterGroupStyle = {
  display: "flex",
  flexDirection: "column",
  minWidth: 180,
};

const labelStyle = {
  marginBottom: 8,
  fontWeight: "600",
  letterSpacing: "0.7px",
  color: "#ccc",
};

const inputStyle = {
  padding: "12px 15px",
  borderRadius: 8,
  border: "1px solid #444",
  background: "#181a1b",
  color: "#eee",
  fontSize: 16,
  outline: "none",
  transition: "border-color 0.2s",
  cursor: "pointer",
};

const metricsContainerStyle = {
  display: "flex",
  gap: 30,
  flexWrap: "wrap",
  justifyContent: "center",
  marginBottom: 50,
};

const metricCardStyle = {
  backgroundColor: "#23272c",
  borderRadius: 14,
  padding: 28,
  width: 200,
  textAlign: "center",
  boxShadow: "0 6px 32px rgba(0,0,0,0.15)",
  userSelect: "none",
  transition: "transform 0.2s",
};

const navButtonsContainerStyle = {
  display: "flex",
  gap: 20,
  flexWrap: "wrap",
  justifyContent: "center",
};

const buttonStyle = {
  padding: "14px 28px",
  fontSize: 16,
  fontWeight: "600",
  background: "linear-gradient(90deg, #4f8cff 70%, #009df7)",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  cursor: "pointer",
  boxShadow: "0 5px 15px rgba(0,157,247,0.5)",
  transition: "background 0.3s ease",
  userSelect: "none",
};

const popupOverlayStyle = {
  position: "fixed",
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const popupContentStyle = {
  backgroundColor: "#23272c",
  padding: 35,
  borderRadius: 14,
  color: "#fff",
  minWidth: 320,
  boxShadow: "0 8px 40px rgba(0,0,0,0.9)",
  textAlign: "center",
};

const popupCloseButtonStyle = {
  marginTop: 25,
  padding: "10px 26px",
  borderRadius: 8,
  border: "none",
  backgroundColor: "#4f8cff",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  userSelect: "none",
};

export default AdminDashboard;
