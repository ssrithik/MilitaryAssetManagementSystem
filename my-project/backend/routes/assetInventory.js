const express = require("express");
const router = express.Router();
const AssetInventory = require("../models/AssetInventory");

router.get("/", async (req, res) => {
  const { base, equipmentType } = req.query;
  let filter = {};
  if (base) filter.base = base;
  if (equipmentType) filter.equipmentType = equipmentType;

  try {
    const inventories = await AssetInventory.find(filter).sort({ base: 1, equipmentType: 1, itemName: 1 });
    res.json(inventories);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
