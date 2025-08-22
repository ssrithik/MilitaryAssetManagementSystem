const express = require("express");
const router = express.Router();
const Assignment = require("../models/Assignment");
const AssetInventory = require("../models/AssetInventory");

router.post("/", async (req, res) => {
  const { base, equipmentType, itemName, quantity, assignedTo, assignedDate, assignedBy } = req.body;

  if (!base || !equipmentType || !itemName || !quantity || !assignedTo || !assignedDate || !assignedBy) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  try {
    const inventory = await AssetInventory.findOne({ base, equipmentType, itemName });

    if (!inventory) {
      return res.status(400).json({ msg: "No inventory record found" });
    }
    
   
    const availableQuantity = inventory.quantity - inventory.assignedQuantity;
    if (availableQuantity < quantity) {
      return res.status(400).json({ msg: "Not enough unassigned stock to assign" });
    }

    
    inventory.assignedQuantity += quantity;
    await inventory.save();

    const assignment = new Assignment({
      base,
      equipmentType,
      itemName,
      quantity,
      assignedTo,
      assignedDate: new Date(assignedDate),
      assignedBy,
    });

    const saved = await assignment.save();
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
  if (fromDate || toDate) filter.assignedDate = {};
  if (fromDate) filter.assignedDate.$gte = new Date(fromDate);
  if (toDate) filter.assignedDate.$lte = new Date(toDate);

  try {
    const assignments = await Assignment.find(filter).populate("assignedBy", "username role").sort({ assignedDate: -1 });
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
