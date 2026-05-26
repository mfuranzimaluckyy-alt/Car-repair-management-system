const express = require("express");
const router = express.Router();
const Car = require("../models/Car");

// CREATE CAR
router.post("/cars", async (req, res) => {
  try {
    const { plateNumber } = req.body;

    // Check for duplicate plate number
    const existing = await Car.findOne({ plateNumber });
    if (existing) {
      return res.status(400).json({ message: "A car with this plate number already exists" });
    }

    const car = new Car(req.body);
    await car.save();
    res.status(201).json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL CARS
router.get("/cars", async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET SINGLE CAR
router.get("/cars/:id", async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;