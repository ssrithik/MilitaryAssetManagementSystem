import React, { useState, useEffect } from "react";
import axios from "axios";

const AssignmentPage = ({ currentUser }) => {
  const [formData, setFormData] = useState({
    base: "",
    equipmentType: "",
    itemName: "",
    quantity: "",
    assignedTo: "",
    assignedDate: ""
  });
  const [assignments, setAssignments] = useState([]);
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

  const fetchAssignments = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters);
      const res = await axios.get(`http://localhost:5000/api/assignments?${queryParams.toString()}`);
      setAssignments(res.data);
    } catch (err) {
      alert("Failed to fetch assignments");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAssignments();
  }, [filters]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!currentUser || !currentUser._id) {
      alert("You must be logged in to assign assets.");
      return;
    }
    if (
      !formData.base ||
      !formData.equipmentType ||
      !formData.itemName ||
      !formData.quantity ||
      !formData.assignedTo ||
      !formData.assignedDate
    ) {
      alert("Please fill all fields");
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/assignments", {
        ...formData,
        quantity: Number(formData.quantity),
        assignedBy: currentUser._id
      });
      alert("Assignment recorded");
      setFormData({
        base: "",
        equipmentType: "",
        itemName: "",
        quantity: "",
        assignedTo: "",
        assignedDate: ""
      });
      fetchAssignments();
    } catch (err) {
      alert(err.response?.data?.msg || "Error saving assignment");
      console.error(err.response || err.message);
    }
  };

  return (
    <div style={pageStyle}>
      <h1>Assignments</h1>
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
        <input name="assignedTo" placeholder="Assigned To" value={formData.assignedTo} onChange={handleChange} style={inputStyle} />
        <input type="date" name="assignedDate" value={formData.assignedDate} onChange={handleChange} style={inputStyle} />
        <button type="submit" style={buttonStyle}>Add Assignment</button>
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
        <button onClick={fetchAssignments} style={buttonStyle}>Apply Filters</button>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th>Base</th>
            <th>Equipment Type</th>
            <th>Item Name</th>
            <th>Quantity</th>
            <th>Assigned To</th>
            <th>Assigned Date</th>
            <th>Assigned By</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="7" style={{ textAlign: "center" }}>Loading...</td></tr>
          ) : assignments.length === 0 ? (
            <tr><td colSpan="7" style={{ textAlign: "center" }}>No assignments</td></tr>
          ) : (
            assignments.map(a => (
              <tr key={a._id}>
                <td>{a.base}</td>
                <td>{a.equipmentType}</td>
                <td>{a.itemName}</td>
                <td>{a.quantity}</td>
                <td>{a.assignedTo}</td>
                <td>{new Date(a.assignedDate).toLocaleDateString()}</td>
                <td>{a.assignedBy?.username || "Unknown"}</td>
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

export default AssignmentPage;
