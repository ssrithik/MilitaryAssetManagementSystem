import React, { useState, useEffect } from "react";
import axios from "axios";

const ExpenditurePage = ({ currentUser }) => {
  const [formData, setFormData] = useState({
    base: "",
    equipmentType: "",
    itemName: "",
    quantity: "",
    expendedDate: "",
    reason: ""
  });
  const [expenditures, setExpenditures] = useState([]);
  const [filters, setFilters] = useState({
    base: "",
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

  const fetchExpenditures = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters);
      const res = await axios.get(`http://localhost:5000/api/expenditures?${queryParams.toString()}`);
      setExpenditures(res.data);
    } catch (err) {
      alert("Failed to fetch expenditures");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchExpenditures();
  }, [filters]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!currentUser || !currentUser._id) {
      alert("You must be logged in to record expenditures.");
      return;
    }
    if (
      !formData.base ||
      !formData.equipmentType ||
      !formData.itemName ||
      !formData.quantity ||
      !formData.expendedDate
    ) {
      alert("Please fill all required fields");
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/expenditures", {
        ...formData,
        quantity: Number(formData.quantity),
        reportedBy: currentUser._id
      });
      alert("Expenditure recorded");
      setFormData({
        base: "",
        equipmentType: "",
        itemName: "",
        quantity: "",
        expendedDate: "",
        reason: ""
      });
      fetchExpenditures();
    } catch (err) {
      alert(err.response?.data?.msg || "Error saving expenditure");
      console.error(err.response || err.message);
    }
  };

  return (
    <div style={pageStyle}>
      <h1>Expenditures</h1>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input name="base" placeholder="Base" value={formData.base} onChange={handleChange} style={inputStyle} />
        <select name="equipmentType" value={formData.equipmentType} onChange={handleChange} style={inputStyle}>
          <option value="">Select Equipment Type</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammunition">Ammunition</option>
        </select>
        <input name="itemName" placeholder="Item Name" value={formData.itemName} onChange={handleChange} style={inputStyle} />
        <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} style={inputStyle} />
        <input type="date" name="expendedDate" value={formData.expendedDate} onChange={handleChange} style={inputStyle} />
        <input name="reason" placeholder="Reason (optional)" value={formData.reason} onChange={handleChange} style={inputStyle} />
        <button type="submit" style={buttonStyle}>Add Expenditure</button>
      </form>

      <div style={filterContainerStyle}>
        <input name="base" placeholder="Filter by Base" value={filters.base} onChange={handleFilterChange} style={inputStyle} />
        <select name="equipmentType" value={filters.equipmentType} onChange={handleFilterChange} style={inputStyle}>
          <option value="">All Equipment Types</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammunition">Ammunition</option>
        </select>
        <input type="date" name="fromDate" value={filters.fromDate} onChange={handleFilterChange} style={inputStyle} />
        <input type="date" name="toDate" value={filters.toDate} onChange={handleFilterChange} style={inputStyle} />
        <button onClick={fetchExpenditures} style={buttonStyle}>Apply Filters</button>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Base</th>
            <th>Equipment Type</th>
            <th>Item Name</th>
            <th>Quantity</th>
            <th>Expended Date</th>
            <th>Reported By</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="7" style={{ textAlign: "center" }}>Loading...</td></tr>
          ) : expenditures.length === 0 ? (
            <tr><td colSpan="7" style={{ textAlign: "center" }}>No expenditures</td></tr>
          ) : (
            expenditures.map(e => (
              <tr key={e._id}>
                <td>{e.base}</td>
                <td>{e.equipmentType}</td>
                <td>{e.itemName}</td>
                <td>{e.quantity}</td>
                <td>{new Date(e.expendedDate).toLocaleDateString()}</td>
                <td>{e.reportedBy?.username || "Unknown"}</td>
                <td>{e.reason}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const pageStyle = {
  padding: 20,
  maxWidth: 900,
  margin: "auto",
  color: "#eee",
  backgroundColor: "#23272c",
  borderRadius: 8
};

const formStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12,
  marginBottom: 20,
  justifyContent: "center"
};

const inputStyle = {
  padding: 8,
  borderRadius: 6,
  border: "1px solid #444",
  backgroundColor: "#181a1b",
  color: "#eee",
  minWidth: 150,
  flexGrow: 1
};

const buttonStyle = {
  padding: "10px 20px",
  backgroundColor: "#4f8cff",
  borderRadius: 6,
  border: "none",
  fontWeight: "bold",
  color: "#fff",
  cursor: "pointer",
  flexGrow: 1,
  minWidth: 150,
  alignSelf: "center"
};

const filterContainerStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12,
  marginBottom: 20,
  justifyContent: "center"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

export default ExpenditurePage;
