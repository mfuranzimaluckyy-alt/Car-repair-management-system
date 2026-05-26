const express = require("express");
const router = express.Router();
const Service = require("../models/Service");

// CREATE SERVICE
router.post("/services", async (req, res) => {
  try {
    const { serviceCode } = req.body;

    const existing = await Service.findOne({ serviceCode });
    if (existing) {
      return res.status(400).json({ message: "Service code already exists" });
    }

    const service = new Service(req.body);
    await service.save();
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL SERVICES
router.get("/services", async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET SINGLE SERVICE
router.get("/services/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;