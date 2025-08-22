const express = require("express");
const router = express.Router();
const Expenditure = require("../models/Expenditure");
const AssetInventory = require("../models/AssetInventory");

router.post("/", async (req, res) => {
  const { base, equipmentType, itemName, quantity, expendedDate, reportedBy, reason } = req.body;

  if (!base || !equipmentType || !itemName || !quantity || !expendedDate || !reportedBy) {
    return res.status(400).json({ msg: "All fields except reason are required" });
  }

  try {
    const inventory = await AssetInventory.findOne({ base, equipmentType, itemName });

    if (!inventory) {
      return res.status(400).json({ msg: "No inventory record found" });
    }

    
    const availableQuantity = inventory.quantity - inventory.assignedQuantity;
    if (availableQuantity < quantity) {
      return res.status(400).json({ msg: "Not enough available stock to record expenditure" });
    }

    
    inventory.quantity -= quantity;

    
    if (inventory.assignedQuantity > inventory.quantity) {
      inventory.assignedQuantity = inventory.quantity;
    }

    await inventory.save();

    const expenditure = new Expenditure({
      base,
      equipmentType,
      itemName,
      quantity,
      expendedDate: new Date(expendedDate),
      reportedBy,
      reason: reason || "",
    });

    const saved = await expenditure.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});




router.get("/", async (req, res) => {
  const { base, equipmentType, fromDate, toDate } = req.query;
  let filter = {};
  if (base) filter.base = base;
  if (equipmentType) filter.equipmentType = equipmentType;
  if (fromDate || toDate) filter.expendedDate = {};
  if (fromDate) filter.expendedDate.$gte = new Date(fromDate);
  if (toDate) filter.expendedDate.$lte = new Date(toDate);

  try {
    const expenditures = await Expenditure.find(filter).populate("reportedBy", "username role").sort({ expendedDate: -1 });
    res.json(expenditures);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
