import React, { useState, useEffect } from "react";
import axios from "axios";

const InventoryPage = () => {
  const [filters, setFilters] = useState({ base: "", equipmentType: "" });
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFilterChange = e => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters);
      const res = await axios.get(`http://localhost:5000/api/inventory?${queryParams.toString()}`);
      setInventory(res.data);
    } catch (err) {
      alert("Failed to fetch inventory");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchInventory();
  }, [filters]);

  return (
    <div style={pageStyle}>
      <h1 style={headerStyle}>Asset Inventory</h1>

      <div style={filterContainerStyle}>
        <input
          placeholder="Filter by Base"
          name="base"
          value={filters.base}
          onChange={handleFilterChange}
          style={inputStyle}
        />
        <select name="equipmentType" value={filters.equipmentType} onChange={handleFilterChange} style={inputStyle}>
          <option value="">All Equipment Types</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammunition">Ammunition</option>
        </select>
      </div>

      {loading ? (
        <p style={{ textAlign: "center", color: "#ccc", fontSize: 18 }}>Loading...</p>
      ) : (
        <table style={tableStyle}>
          <thead>
  <tr style={tableHeaderRowStyle}>
    <th style={tableHeaderCellStyle}>Base</th>
    <th style={tableHeaderCellStyle}>Equipment Type</th>
    <th style={tableHeaderCellStyle}>Item Name</th>
    <th style={tableHeaderCellStyle}>Total Quantity</th>
    <th style={tableHeaderCellStyle}>Assigned Quantity</th>
    <th style={tableHeaderCellStyle}>Available Quantity</th>
  </tr>
</thead>
          <tbody>
            {inventory.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: 20, color: "#aaa" }}>
                  No inventory found
                </td>
              </tr>
            ) : (
              inventory.map(item => (
  <tr key={item._id} style={tableRowStyle}>
    <td style={tableCellStyle}>{item.base}</td>
    <td style={tableCellStyle}>{item.equipmentType}</td>
    <td style={tableCellStyle}>{item.itemName}</td>
    <td style={tableCellStyle}>{item.quantity}</td>
    <td style={tableCellStyle}>{item.assignedQuantity || 0}</td>
    <td style={tableCellStyle}>{item.quantity - (item.assignedQuantity || 0)}</td>
  </tr>
))

            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

const pageStyle = {
  maxWidth: 960,
  margin: "40px auto",
  padding: "30px 25px",
  background: "#23272c",
  borderRadius: 12,
  boxShadow: "0 6px 32px rgba(0,0,0,0.25)",
  color: "#eee",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const headerStyle = {
  fontSize: "2.7rem",
  fontWeight: "bold",
  marginBottom: 30,
  textAlign: "center",
  letterSpacing: "0.8px"
};

const filterContainerStyle = {
  display: "flex",
  justifyContent: "center",
  gap: 20,
  marginBottom: 35,
  flexWrap: "wrap"
};

const inputStyle = {
  padding: "12px 15px",
  borderRadius: 8,
  border: "1px solid #444",
  background: "#181a1b",
  color: "#eee",
  fontSize: 16,
  minWidth: 180,
  outline: "none",
  transition: "border-color 0.2s",
  cursor: "pointer"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: "0 12px",
  fontSize: 16,
  fontWeight: "500",
};

const tableHeaderRowStyle = {
  backgroundColor: "#2c3037",
};

const tableHeaderCellStyle = {
  color: "#bbb",
  padding: "15px 12px",
  textAlign: "left",
  fontWeight: "bold",
  letterSpacing: "0.05em",
  borderBottom: "2px solid #444"
};

const tableRowStyle = {
  backgroundColor: "#2c3037",
  transition: "background-color 0.3s",
  cursor: "default",
};

const tableCellStyle = {
  padding: "15px 12px",
  color: "#ddd",
  userSelect: "none",
};

export default InventoryPage;
