const express = require("express");
const router = express.Router();
const Transfer = require("../models/Transfer");
const AssetInventory = require("../models/AssetInventory");


router.post("/", async (req, res) => {
  const { fromBase, toBase, equipmentType, itemName, quantity, transferDate, transferredBy } = req.body;

  if (!fromBase || !toBase || !equipmentType || !itemName || !quantity || !transferDate || !transferredBy)
    return res.status(400).json({ msg: "All fields are required" });

  try {
    const transfer = new Transfer({
      fromBase, toBase, equipmentType, itemName, quantity,
      transferDate: new Date(transferDate),
      transferredBy
    });
    const saved = await transfer.save();
    
let fromInventory = await AssetInventory.findOne({
  base: fromBase,
  equipmentType,
  itemName
});
if (fromInventory) {
  if (fromInventory.quantity < quantity) {
    return res.status(400).json({ msg: "Not enough stock at source base" });
  }
  fromInventory.quantity -= quantity;
  await fromInventory.save();
} else {
  return res.status(400).json({ msg: "No inventory at source base" });
}


let toInventory = await AssetInventory.findOne({
  base: toBase,
  equipmentType,
  itemName
});
if (toInventory) {
  toInventory.quantity += quantity;
  await toInventory.save();
} else {
  await AssetInventory.create({
    base: toBase,
    equipmentType,
    itemName,
    quantity
  });
}

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


router.get("/", async (req, res) => {
  const { fromBase, toBase, equipmentType, fromDate, toDate } = req.query;
  let filter = {};

  if(fromBase) filter.fromBase = fromBase;
  if(toBase) filter.toBase = toBase;
  if(equipmentType) filter.equipmentType = equipmentType;
  if(fromDate || toDate) filter.transferDate = {};
  if(fromDate) filter.transferDate.$gte = new Date(fromDate);
  if(toDate) filter.transferDate.$lte = new Date(toDate);

  try {
    const transfers = await Transfer.find(filter).populate("transferredBy", "username role").sort({ transferDate: -1 });
    res.json(transfers);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
