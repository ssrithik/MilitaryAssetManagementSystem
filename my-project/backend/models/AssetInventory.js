const mongoose = require("mongoose");

const AssetInventorySchema = new mongoose.Schema({
  base: { type: String, required: true },
  equipmentType: { type: String, required: true },
  itemName: { type: String, required: true },
  quantity: { type: Number, required: true, default: 0 },       
  assignedQuantity: { type: Number, required: true, default: 0 } 
});

AssetInventorySchema.index({ base: 1, equipmentType: 1, itemName: 1 }, { unique: true });

module.exports = mongoose.model("AssetInventory", AssetInventorySchema);
