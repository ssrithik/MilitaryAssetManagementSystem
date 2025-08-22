const mongoose = require("mongoose");

const TransferSchema = new mongoose.Schema({
  fromBase: { type: String, required: true },
  toBase: { type: String, required: true },
  equipmentType: { type: String, required: true },
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true },
  transferDate: { type: Date, required: true },
  transferredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, 
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Transfer", TransferSchema);
