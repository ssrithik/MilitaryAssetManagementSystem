import React, { useEffect, useState } from "react";
import axios from "axios";

const LogisticsOfficerDashboard = ({ currentUser }) => {
  if (!currentUser || currentUser.role !== "Logistics Officer") {
    return <div style={unauthStyle}>Please login as a Logistics Officer to access this dashboard.</div>;
  }

  const [purchases, setPurchases] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, tRes] = await Promise.all([
          axios.get("http://localhost:5000/api/purchases"),
          axios.get("http://localhost:5000/api/transfers")
        ]);
        setPurchases(pRes.data);
        setTransfers(tRes.data);
        setLoading(false);
      } catch {
        setLoading(false);
        alert("Failed to load purchases and transfers data.");
      }
    };
    fetchData();
  }, []);

  if (loading) return <div style={loadingStyle}>Loading data...</div>;

  return (
    <div style={pageStyle}>
      <h1 style={headerStyle}>Logistics Officer Dashboard</h1>

      <section style={sectionStyle}>
        <h2 style={sectionHeaderStyle}>Purchases</h2>
        {purchases.length === 0 ? (
          <p style={noDataStyle}>No purchase records available.</p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Base</th>
                <th style={thStyle}>Equipment Type</th>
                <th style={thStyle}>Item Name</th>
                <th style={thStyle}>Quantity</th>
                <th style={thStyle}>Purchase Date</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map(({ _id, base, equipmentType, itemName, quantity, purchaseDate }) => (
                <tr key={_id} style={trStyle}>
                  <td style={tdStyle}>{base}</td>
                  <td style={tdStyle}>{equipmentType}</td>
                  <td style={tdStyle}>{itemName}</td>
                  <td style={tdStyle}>{quantity}</td>
                  <td style={tdStyle}>{new Date(purchaseDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section style={sectionStyle}>
        <h2 style={sectionHeaderStyle}>Transfers</h2>
        {transfers.length === 0 ? (
          <p style={noDataStyle}>No transfer records available.</p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>From Base</th>
                <th style={thStyle}>To Base</th>
                <th style={thStyle}>Equipment Type</th>
                <th style={thStyle}>Item Name</th>
                <th style={thStyle}>Quantity</th>
                <th style={thStyle}>Transfer Date</th>
              </tr>
            </thead>
            <tbody>
              {transfers.map(({ _id, fromBase, toBase, equipmentType, itemName, quantity, transferDate }) => (
                <tr key={_id} style={trStyle}>
                  <td style={tdStyle}>{fromBase}</td>
                  <td style={tdStyle}>{toBase}</td>
                  <td style={tdStyle}>{equipmentType}</td>
                  <td style={tdStyle}>{itemName}</td>
                  <td style={tdStyle}>{quantity}</td>
                  <td style={tdStyle}>{new Date(transferDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

const unauthStyle = {
  color: "#f77",
  fontSize: 18,
  padding: 40,
  textAlign: "center",
  fontWeight: "600",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const loadingStyle = {
  textAlign: "center",
  fontSize: 18,
  color: "#ccc",
  marginTop: 30,
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const pageStyle = {
  maxWidth: 960,
  margin: "40px auto",
  padding: 30,
  backgroundColor: "#23272c",
  borderRadius: 12,
  color: "#eee",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const headerStyle = {
  fontSize: 32,
  fontWeight: "bold",
  marginBottom: 40,
  textAlign: "center",
  letterSpacing: "1px",
};

const sectionStyle = {
  marginBottom: 50,
};

const sectionHeaderStyle = {
  fontSize: 24,
  marginBottom: 20,
  borderBottom: "2px solid #444",
  paddingBottom: 8,
  letterSpacing: "0.7px",
};

const noDataStyle = {
  fontSize: 16,
  color: "#888",
  textAlign: "center",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "separate",
  borderSpacing: "0 12px",
  fontSize: 16,
};

const thStyle = {
  textAlign: "left",
  padding: "15px 12px",
  color: "#bbb",
  fontWeight: "600",
  backgroundColor: "#2c3037",
  letterSpacing: "0.04em",
};

const tdStyle = {
  backgroundColor: "#2c3037",
  padding: "15px 12px",
  color: "#ddd",
  borderRadius: 6,
  userSelect: "none",
};

const trStyle = {
  transition: "background-color 0.3s",
};

export default LogisticsOfficerDashboard;
