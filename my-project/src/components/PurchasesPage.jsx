import React, { useState, useEffect } from "react";
import axios from "axios";

const PurchasesPage = ({ currentUser }) => {
  const [formData, setFormData] = useState({
    base: "",
    equipmentType: "",
    itemName: "",
    quantity: "",
    purchaseDate: ""
  });
  const [purchases, setPurchases] = useState([]);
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

  const fetchPurchases = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters);
      const res = await axios.get(`http://localhost:5000/api/purchases?${queryParams.toString()}`);
      setPurchases(res.data);
    } catch (err) {
      alert("Failed to fetch purchases");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPurchases();
  }, [filters]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!currentUser || !currentUser._id) {
      alert("You must be logged in to add a purchase.");
      return;
    }
    if(!formData.base || !formData.equipmentType || !formData.itemName || !formData.quantity || !formData.purchaseDate) {
      alert("Please fill all fields");
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/purchases", {
        ...formData,
        quantity: Number(formData.quantity),
        purchasedBy: currentUser._id
      });
      alert("Purchase recorded");
      setFormData({
        base: "",
        equipmentType: "",
        itemName: "",
        quantity: "",
        purchaseDate: ""
      });
      fetchPurchases();
    } catch (err) {
      alert("Error saving purchase");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div style={pageStyle}>
      <h1 style={headerStyle}>Purchases</h1>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input name="base" placeholder="Base (e.g. Alpha)" value={formData.base} onChange={handleChange} style={inputStyle} />
        <select name="equipmentType" value={formData.equipmentType} onChange={handleChange} style={inputStyle}>
          <option value="">Select Equipment Type</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammunition">Ammunition</option>
        </select>
        <input name="itemName" placeholder="Item Name" value={formData.itemName} onChange={handleChange} style={inputStyle} />
        <input name="quantity" type="number" placeholder="Quantity" value={formData.quantity} onChange={handleChange} style={inputStyle} />
        <input name="purchaseDate" type="date" value={formData.purchaseDate} onChange={handleChange} style={inputStyle} />
        <button type="submit" style={buttonStyle}>Add Purchase</button>
      </form>

      <div style={filterContainerStyle}>
        <input name="base" placeholder="Filter by Base" value={filters.base} onChange={handleFilterChange} style={filterInputStyle} />
        <select name="equipmentType" value={filters.equipmentType} onChange={handleFilterChange} style={filterInputStyle}>
          <option value="">All Equipment Types</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammunition">Ammunition</option>
        </select>
        <input type="date" name="fromDate" value={filters.fromDate} onChange={handleFilterChange} style={filterInputStyle} />
        <input type="date" name="toDate" value={filters.toDate} onChange={handleFilterChange} style={filterInputStyle} />
        <button onClick={fetchPurchases} style={filterButtonStyle}>Apply Filters</button>
      </div>

      <div style={tableContainerStyle}>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>Base</th>
              <th>Equipment</th>
              <th>Item Name</th>
              <th>Quantity</th>
              <th>Purchase Date</th>
              <th>Purchased By</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" style={{ textAlign: "center" }}>Loading...</td></tr>
            ) : purchases.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: "center" }}>No purchases found</td></tr>
            ) : (
              purchases.map(p => (
                <tr key={p._id}>
                  <td>{p.base}</td>
                  <td>{p.equipmentType}</td>
                  <td>{p.itemName}</td>
                  <td>{p.quantity}</td>
                  <td>{new Date(p.purchaseDate).toLocaleDateString()}</td>
                  <td>{p.purchasedBy?.username || "Unknown"}</td>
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

export default PurchasesPage;
    