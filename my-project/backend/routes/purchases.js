const express = require("express");
const router = express.Router();
const Purchase = require("../models/Purchase");
const AssetInventory = require("../models/AssetInventory");


router.post("/", async (req, res) => {
  const { base, equipmentType, itemName, quantity, purchaseDate, purchasedBy } = req.body;

  if (!base || !equipmentType || !itemName || !quantity || !purchaseDate || !purchasedBy)
    return res.status(400).json({ msg: "All fields are required" });

  try {
    const purchase = new Purchase({
      base, equipmentType, itemName, quantity,
      purchaseDate: new Date(purchaseDate),
      purchasedBy
    });
    const saved = await purchase.save();
    
const filter = {
  base,
  equipmentType,
  itemName
};
const existing = await AssetInventory.findOne(filter);
if (existing) {
  existing.quantity += quantity;
  await existing.save();
} else {
  await AssetInventory.create({
    ...filter,
    quantity
  });
}

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


router.get("/", async (req, res) => {
  const { base, equipmentType, fromDate, toDate } = req.query;
  let filter = {};

  if(base) filter.base = base;
  if(equipmentType) filter.equipmentType = equipmentType;
  if(fromDate || toDate) filter.purchaseDate = {};
  if(fromDate) filter.purchaseDate.$gte = new Date(fromDate);
  if(toDate) filter.purchaseDate.$lte = new Date(toDate);

  try {
    const purchases = await Purchase.find(filter).populate("purchasedBy", "username role").sort({ purchaseDate: -1 });
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
