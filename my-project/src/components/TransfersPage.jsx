import React, { useState, useEffect } from "react";
import axios from "axios";

const TransfersPage = ({ currentUser }) => {
  const [formData, setFormData] = useState({
    fromBase: "",
    toBase: "",
    equipmentType: "",
    itemName: "",
    quantity: "",
    transferDate: ""
  });
  const [transfers, setTransfers] = useState([]);
  const [filters, setFilters] = useState({
    fromBase: "",
    toBase: "",
    equipmentType: "",
    fromDate: "",
    toDate: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFilterChange = e => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const fetchTransfers = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters);
      const res = await axios.get(`http://localhost:5000/api/transfers?${queryParams.toString()}`);
      setTransfers(res.data);
    } catch (err) {
      alert("Failed to fetch transfers");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTransfers();
  }, [filters]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!currentUser || !currentUser._id) {
      alert("You must be logged in to add a transfer.");
      return;
    }
    if (
      !formData.fromBase ||
      !formData.toBase ||
      !formData.equipmentType ||
      !formData.itemName ||
      !formData.quantity ||
      !formData.transferDate
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/transfers", {
        ...formData,
        quantity: Number(formData.quantity),
        transferredBy: currentUser._id
      });
      alert("Transfer recorded");
      setFormData({
        fromBase: "",
        toBase: "",
        equipmentType: "",
        itemName: "",
        quantity: "",
        transferDate: ""
      });
      fetchTransfers();
    } catch (err) {
      alert("Error saving transfer");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div style={pageStyle}>
      <h1 style={headerStyle}>Transfers</h1>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input name="fromBase" placeholder="From Base" value={formData.fromBase} onChange={handleChange} style={inputStyle} />
        <input name="toBase" placeholder="To Base" value={formData.toBase} onChange={handleChange} style={inputStyle} />
        <select name="equipmentType" value={formData.equipmentType} onChange={handleChange} style={inputStyle}>
          <option value="">Select Equipment Type</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammunition">Ammunition</option>
        </select>
        <input name="itemName" placeholder="Item Name" value={formData.itemName} onChange={handleChange} style={inputStyle} />
        <input name="quantity" type="number" placeholder="Quantity" value={formData.quantity} onChange={handleChange} style={inputStyle} />
        <input name="transferDate" type="date" value={formData.transferDate} onChange={handleChange} style={inputStyle} />
        <button type="submit" style={buttonStyle}>Add Transfer</button>
      </form>

      <div style={filterContainerStyle}>
        <input name="fromBase" placeholder="Filter by From Base" value={filters.fromBase} onChange={handleFilterChange} style={filterInputStyle} />
        <input name="toBase" placeholder="Filter by To Base" value={filters.toBase} onChange={handleFilterChange} style={filterInputStyle} />
        <select name="equipmentType" value={filters.equipmentType} onChange={handleFilterChange} style={filterInputStyle}>
          <option value="">All Equipment Types</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammunition">Ammunition</option>
        </select>
        <input type="date" name="fromDate" value={filters.fromDate} onChange={handleFilterChange} style={filterInputStyle} />
        <input type="date" name="toDate" value={filters.toDate} onChange={handleFilterChange} style={filterInputStyle} />
        <button onClick={fetchTransfers} style={filterButtonStyle}>Apply Filters</button>
      </div>

      <div style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>From Base</th>
              <th>To Base</th>
              <th>Equipment</th>
              <th>Item Name</th>
              <th>Quantity</th>
              <th>Transfer Date</th>
              <th>Transferred By</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" style={{ textAlign: "center" }}>Loading...</td></tr>
            ) : transfers.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: "center" }}>No transfers found</td></tr>
            ) : (
              transfers.map(t => (
                <tr key={t._id}>
                  <td>{t.fromBase}</td>
                  <td>{t.toBase}</td>
                  <td>{t.equipmentType}</td>
                  <td>{t.itemName}</td>
                  <td>{t.quantity}</td>
                  <td>{new Date(t.transferDate).toLocaleDateString()}</td>
                  <td>{t.transferredBy?.username || "Unknown"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const pageStyle = {
  minHeight: "100vh",
  padding: 20,
  background: "linear-gradient(120deg, #1e2125, #31343a 65%, #484c54)",
  color: "#f0f0f0",
  fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif"
};

const headerStyle = {
  fontSize: 28,
  marginBottom: 20,
  textAlign: "center"
};

const formStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12,
  justifyContent: "center",
  marginBottom: 30
};

const inputStyle = {
  padding: 10,
  borderRadius: 6,
  border: "1px solid #444",
  background: "#181a1b",
  color: "#eee",
  minWidth: 180,
  flexGrow: 1
};

const buttonStyle = {
  padding: "10px 20px",
  background: "#4f8cff",
  border: "none",
  borderRadius: 6,
  fontWeight: "bold",
  color: "white",
  cursor: "pointer",
  flexGrow: 1,
  minWidth: 150,
  alignSelf: "center"
};

const filterContainerStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12,
  justifyContent: "center",
  marginBottom: 20
};

const filterInputStyle = {
  padding: 8,
  borderRadius: 6,
  border: "1px solid #444",
  background: "#181a1b",
  color: "#eee",
  minWidth: 130,
  flexGrow: 1
};

const filterButtonStyle = {
  padding: "8px 16px",
  background: "#4f8cff",
  borderRadius: 6,
  border: "none",
  fontWeight: "bold",
  color: "#fff",
  cursor: "pointer",
  alignSelf: "center"
};

const tableContainerStyle = {
  overflowX: "auto",
  borderRadius: 6,
  background: "#23272c",
  padding: 10
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse"
};

export default TransfersPage;
