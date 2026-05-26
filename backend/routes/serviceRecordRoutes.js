const express = require("express");
const router = express.Router();
const ServiceRecord = require("../models/ServiceRecord");

// CREATE SERVICE RECORD
router.post("/service-records", async (req, res) => {
  try {
    const { recordNumber } = req.body;

    const existing = await ServiceRecord.findOne({ recordNumber });
    if (existing) {
      return res.status(400).json({ message: "Record number already exists" });
    }

    const record = new ServiceRecord(req.body);
    await record.save();

    const populated = await record.populate(["car", "service"]);
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL SERVICE RECORDS
router.get("/service-records", async (req, res) => {
  try {
    const records = await ServiceRecord.find()
      .populate("car")
      .populate("service")
      .sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET SINGLE SERVICE RECORD
router.get("/service-records/:id", async (req, res) => {
  try {
    const record = await ServiceRecord.findById(req.params.id)
      .populate("car")
      .populate("service");
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE SERVICE RECORD
router.put("/service-records/:id", async (req, res) => {
  try {
    const record = await ServiceRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("car").populate("service");

    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE SERVICE RECORD
router.delete("/service-records/:id", async (req, res) => {
  try {
    const record = await ServiceRecord.findByIdAndDelete(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Service record deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;