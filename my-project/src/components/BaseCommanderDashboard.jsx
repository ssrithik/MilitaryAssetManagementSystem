import React, { useEffect, useState } from "react";
import axios from "axios";

const BaseCommanderDashboard = ({ currentUser }) => {
  if (!currentUser || currentUser.role !== "Base Commander" || !currentUser.base) {
    return <div style={unauthStyle}>Please login as a Base Commander to access this dashboard.</div>;
  }

  const base = currentUser.base;

  const [metrics, setMetrics] = useState({});
  const [loadingMetrics, setLoadingMetrics] = useState(true);

  const [inventory, setInventory] = useState([]);
  const [loadingInventory, setLoadingInventory] = useState(true);

  const [assignForm, setAssignForm] = useState({
    equipmentType: "",
    itemName: "",
    quantity: "",
    assignedTo: ""
  });

  const [expendForm, setExpendForm] = useState({
    equipmentType: "",
    itemName: "",
    quantity: "",
    reason: ""
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/dashboard/metrics?base=${encodeURIComponent(base)}`)
      .then(res => {
        setMetrics(res.data);
        setLoadingMetrics(false);
      })
      .catch(() => {
        setMetrics({});
        setLoadingMetrics(false);
      });

    axios.get(`http://localhost:5000/api/inventory?base=${encodeURIComponent(base)}`)
      .then(res => {
        setInventory(res.data);
        setLoadingInventory(false);
      })
      .catch(() => {
        setInventory([]);
        setLoadingInventory(false);
      });
  }, [base]);

  const handleAssignChange = e =>
    setAssignForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleExpendChange = e =>
    setExpendForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleAssignSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/assignments", {
        base,
        ...assignForm,
        quantity: Number(assignForm.quantity),
        assignedDate: new Date().toISOString(),
      });
      alert("Assignment recorded successfully!");
      setAssignForm({
        equipmentType: "",
        itemName: "",
        quantity: "",
        assignedTo: ""
      });
    } catch {
      alert("Failed to record assignment.");
    }
  };

  const handleExpendSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/expenditures", {
        base,
        ...expendForm,
        quantity: Number(expendForm.quantity),
        expendedDate: new Date().toISOString(),
        reportedBy: currentUser._id,
      });
      alert("Expenditure recorded successfully!");
      setExpendForm({
        equipmentType: "",
        itemName: "",
        quantity: "",
        reason: ""
      });
    } catch {
      alert("Failed to record expenditure.");
    }
  };

  return (
    <div style={pageStyle}>
      <h1 style={headerStyle}>Base Commander Dashboard - {base}</h1>

      {loadingMetrics ? <p style={loadingStyle}>Loading metrics...</p> : (
        <div style={metricsContainerStyle}>
          <Metric label="Opening Balance" value={metrics.openingBalance || 0} />
          <Metric label="Closing Balance" value={metrics.closingBalance || 0} />
          <Metric label="Net Movement" value={metrics.netMovement || 0} />
          <Metric label="Assigned Assets" value={metrics.assigned || 0} />
          <Metric label="Expended Assets" value={metrics.expended || 0} />
        </div>
      )}

      <h2 style={sectionHeaderStyle}>Asset Inventory</h2>
      {loadingInventory ? <p style={loadingStyle}>Loading inventory...</p> : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Equipment Type</th>
              <th style={thStyle}>Item Name</th>
              <th style={thStyle}>Quantity</th>
              <th style={thStyle}>Assigned Quantity</th>
            </tr>
          </thead>
          <tbody>
            {inventory.length === 0 ? (
              <tr><td colSpan="4" style={noDataStyle}>No inventory found</td></tr>
            ) : (
              inventory.map(({ _id, equipmentType, itemName, quantity, assignedQuantity }) => (
                <tr key={_id} style={trStyle}>
                  <td style={tdStyle}>{equipmentType}</td>
                  <td style={tdStyle}>{itemName}</td>
                  <td style={tdStyle}>{quantity}</td>
                  <td style={tdStyle}>{assignedQuantity}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      <h2 style={sectionHeaderStyle}>Assign Asset</h2>
      <form onSubmit={handleAssignSubmit} style={formStyle}>
        <select
          name="equipmentType"
          value={assignForm.equipmentType}
          onChange={handleAssignChange}
          style={inputStyle}
          required
        >
          <option value="">Select Type</option>
          <option>Vehicle</option>
          <option>Weapon</option>
          <option>Ammunition</option>
        </select>
        <input
          type="text"
          name="itemName"
          placeholder="Item Name"
          value={assignForm.itemName}
          onChange={handleAssignChange}
          style={inputStyle}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={assignForm.quantity}
          onChange={handleAssignChange}
          min="1"
          style={inputStyle}
          required
        />
        <input
          type="text"
          name="assignedTo"
          placeholder="Assigned To (Personnel)"
          value={assignForm.assignedTo}
          onChange={handleAssignChange}
          style={inputStyle}
          required
        />
        <button type="submit" style={buttonStyle}>Record Assignment</button>
      </form>

      <h2 style={sectionHeaderStyle}>Record Expenditure</h2>
      <form onSubmit={handleExpendSubmit} style={formStyle}>
        <select
          name="equipmentType"
          value={expendForm.equipmentType}
          onChange={handleExpendChange}
          style={inputStyle}
          required
        >
          <option value="">Select Type</option>
          <option>Vehicle</option>
          <option>Weapon</option>
          <option>Ammunition</option>
        </select>
        <input
          type="text"
          name="itemName"
          placeholder="Item Name"
          value={expendForm.itemName}
          onChange={handleExpendChange}
          style={inputStyle}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={expendForm.quantity}
          onChange={handleExpendChange}
          min="1"
          style={inputStyle}
          required
        />
        <input
          type="text"
          name="reason"
          placeholder="Reason (optional)"
          value={expendForm.reason}
          onChange={handleExpendChange}
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>Record Expenditure</button>
      </form>
    </div>
  );
};

const Metric = ({ label, value }) => (
  <div style={metricStyle}>
    <div style={metricLabelStyle}>{label}</div>
    <div style={metricValueStyle}>{value}</div>
  </div>
);

const unauthStyle = {
  color: "#f66",
  fontSize: "1.2rem",
  padding: 30,
  textAlign: "center"
};

const pageStyle = {
  maxWidth: 900,
  margin: "auto",
  padding: 30,
  backgroundColor: "#23272c",
  borderRadius: 10,
  color: "#eee",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
};

const headerStyle = {
  fontSize: 32,
  fontWeight: "bold",
  marginBottom: 35,
  textAlign: "center",
  letterSpacing: 0.5
};

const metricsContainerStyle = {
  display: "flex",
  justifyContent: "space-around",
  flexWrap: "wrap",
  marginBottom: 50,
  gap: 20
};

const metricStyle = {
  backgroundColor: "#2c3037",
  padding: 25,
  borderRadius: 12,
  flex: "1 1 150px",
  textAlign: "center",
  boxShadow: "0 5px 16px rgba(0,0,0,0.3)",
  userSelect: "none"
};

const metricLabelStyle = {
  fontSize: 14,
  color: "#bbb",
  marginBottom: 8,
  fontWeight: "600",
  letterSpacing: 0.5
};

const metricValueStyle = {
  fontSize: 22,
  fontWeight: "bold"
};

const sectionHeaderStyle = {
  fontSize: 24,
  marginBottom: 18,
  borderBottom: "2px solid #444",
  paddingBottom: 6,
  letterSpacing: 0.6
};

const formStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: 15,
  marginBottom: 40,
  alignItems: "center"
};

const inputStyle = {
  flex: "1 1 180px",
  padding: "10px 14px",
  borderRadius: 8,
  border: "1px solid #444",
  backgroundColor: "#181a1b",
  color: "#eee",
  fontSize: 16,
  outline: "none",
  transition: "border-color 0.2s",
  cursor: "pointer"
};

const buttonStyle = {
  padding: "12px 28px",
  backgroundColor: "#4f8cff",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: 16,
  boxShadow: "0 5px 15px rgba(0,157,247,0.6)",
  transition: "background-color 0.3s ease"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginBottom: 30,
  fontSize: 16,
  color: "#eee"
};

const thStyle = {
  borderBottom: "2px solid #444",
  padding: 12,
  textAlign: "left",
  backgroundColor: "#2c3037"
};

const tdStyle = {
  padding: 12,
  borderBottom: "1px solid #333"
};

const trStyle = {
  backgroundColor: "#23272c",
  transition: "background-color 0.3s"
};

const loadingStyle = {
  textAlign: "center",
  color: "#ccc",
  fontSize: 18,
  marginBottom: 30
};

const noDataStyle = {
  padding: 20,
  textAlign: "center",
  color: "#888"
};

export default BaseCommanderDashboard;
