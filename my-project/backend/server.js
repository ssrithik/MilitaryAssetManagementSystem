const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);
const purchaseRoutes = require("./routes/purchases");
app.use("/api/purchases", purchaseRoutes);
const transferRoutes = require("./routes/transfers");
app.use("/api/transfers", transferRoutes);
const assetInventoryRoutes = require("./routes/assetInventory");
app.use("/api/inventory", assetInventoryRoutes);
const assignmentRoutes = require("./routes/assignments");
const expenditureRoutes = require("./routes/expenditures");

app.use("/api/assignments", assignmentRoutes);
app.use("/api/expenditures", expenditureRoutes);
const dashboardRoutes = require("./routes/dashboard");
app.use("/api/dashboard", dashboardRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.get("/", (req, res) => {
  res.send("Backend server is running");
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
