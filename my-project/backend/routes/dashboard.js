const express = require("express");
const router = express.Router();

const Purchase = require("../models/Purchase");
const Transfer = require("../models/Transfer");
const Assignment = require("../models/Assignment");
const Expenditure = require("../models/Expenditure");
const AssetInventory = require("../models/AssetInventory");

const parseDateFilters = (fromDate, toDate) => {
    let filter = {};
    if (fromDate) filter.$gte = new Date(fromDate);
    if (toDate) filter.$lte = new Date(toDate);
    return Object.keys(filter).length ? filter : null;
};

const getTotalFromAggregate = (aggResult) =>
    aggResult.length ? aggResult[0].total : 0;

router.get("/metrics", async (req, res) => {
    try {
        const { fromDate, toDate, base, equipmentType } = req.query;

        const from = fromDate ? new Date(fromDate) : null;
        const to = toDate ? new Date(toDate) : null;

        const baseFilter = base ? { base } : {};
        const equipmentFilter = equipmentType ? { equipmentType } : {};

        const inventories = await AssetInventory.find(baseFilter);
        const totalInventory = inventories.reduce((acc, item) => acc + item.quantity, 0);

        const beforeDateFilter = from ? { $lt: from } : {};

        const createFilter = (dateField, extraDateFilter) => ({
            ...baseFilter,
            ...equipmentFilter,
            ...(extraDateFilter && { [dateField]: extraDateFilter }),
        });

        const purchasesBefore = await Purchase.aggregate([
            { $match: createFilter("purchaseDate", beforeDateFilter) },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const transfersInBefore = await Transfer.aggregate([
            { $match: createFilter("transferDate", beforeDateFilter) },
            { $match: { toBase: base } },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const transfersOutBefore = await Transfer.aggregate([
            { $match: createFilter("transferDate", beforeDateFilter) },
            { $match: { fromBase: base } },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const assignedBefore = await Assignment.aggregate([
            { $match: createFilter("assignedDate", beforeDateFilter) },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const expendedBefore = await Expenditure.aggregate([
            { $match: createFilter("expendedDate", beforeDateFilter) },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const periodDateFilter = from && to ? { $gte: from, $lte: to } : null;

        const purchasesPeriod = await Purchase.aggregate([
            { $match: createFilter("purchaseDate", periodDateFilter) },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const transfersInPeriod = await Transfer.aggregate([
            { $match: createFilter("transferDate", periodDateFilter) },
            { $match: { toBase: base } },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const transfersOutPeriod = await Transfer.aggregate([
            { $match: createFilter("transferDate", periodDateFilter) },
            { $match: { fromBase: base } },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const assignedPeriod = await Assignment.aggregate([
            { $match: createFilter("assignedDate", periodDateFilter) },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const expendedPeriod = await Expenditure.aggregate([
            { $match: createFilter("expendedDate", periodDateFilter) },
            { $group: { _id: null, total: { $sum: "$quantity" } } },
        ]);

        const purchasesBeforeTotal = getTotalFromAggregate(purchasesBefore);
        const transfersInBeforeTotal = getTotalFromAggregate(transfersInBefore);
        const transfersOutBeforeTotal = getTotalFromAggregate(transfersOutBefore);
        const assignedBeforeTotal = getTotalFromAggregate(assignedBefore);
        const expendedBeforeTotal = getTotalFromAggregate(expendedBefore);

        const purchasesPeriodTotal = getTotalFromAggregate(purchasesPeriod);
        const transfersInPeriodTotal = getTotalFromAggregate(transfersInPeriod);
        const transfersOutPeriodTotal = getTotalFromAggregate(transfersOutPeriod);
        const assignedPeriodTotal = getTotalFromAggregate(assignedPeriod);
        const expendedPeriodTotal = getTotalFromAggregate(expendedPeriod);
        const closingBalance = totalInventory;
          const assigned = assignedPeriodTotal;
        const expended = expendedPeriodTotal;
        const purchases = purchasesPeriodTotal;
        const transfersIn = transfersInPeriodTotal;
        const transfersOut = transfersOutPeriodTotal;
        const netMovement = purchases + transfersIn - transfersOut;

        let openingBalance = closingBalance - netMovement - expended - assigned;
openingBalance = typeof openingBalance === "number" && !isNaN(openingBalance) ? openingBalance : 0;

        
        

      

        return res.json({
            openingBalance,
            closingBalance,
            netMovement,
            assigned,
            expended,
            purchases,
            transfersIn,
            transfersOut,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ msg: "Failed to fetch dashboard metrics", error: err.message });
    }
});

module.exports = router;
