const mongoose = require("mongoose");

const ExpenditureSchema = new mongoose.Schema({
  base: { type: String, required: true },
  equipmentType: { type: String, required: true },
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true },
  expendedDate: { type: Date, required: true },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  reason: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Expenditure", ExpenditureSchema);
