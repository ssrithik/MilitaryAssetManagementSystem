const mongoose = require("mongoose");

const AssignmentSchema = new mongoose.Schema({
  base: { type: String, required: true },
  equipmentType: { type: String, required: true },
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true },
  assignedTo: { type: String, required: true }, 
  assignedDate: { type: Date, required: true },
  assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Assignment", AssignmentSchema);
