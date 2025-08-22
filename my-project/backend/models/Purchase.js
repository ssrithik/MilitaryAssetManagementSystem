const mongoose = require("mongoose");

const PurchaseSchema = new mongoose.Schema({
  base: { type: String, required: true },              
  equipmentType: { type: String, required: true },     
  itemName: { type: String, required: true },          
  quantity: { type: Number, required: true },
  purchaseDate: { type: Date, required: true },
  purchasedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, 
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Purchase", PurchaseSchema);
