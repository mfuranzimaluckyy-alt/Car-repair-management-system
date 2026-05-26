const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");

// CREATE PAYMENT
router.post("/payments", async (req, res) => {
  try {
    const { paymentNumber } = req.body;

    const existing = await Payment.findOne({ paymentNumber });
    if (existing) {
      return res.status(400).json({ message: "Payment number already exists" });
    }

    const payment = new Payment(req.body);
    await payment.save();

    const populated = await payment.populate({
      path: "serviceRecord",
      populate: [{ path: "car" }, { path: "service" }],
    });

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL PAYMENTS
router.get("/payments", async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate({
        path: "serviceRecord",
        populate: [{ path: "car" }, { path: "service" }],
      })
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET SINGLE PAYMENT
router.get("/payments/:id", async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id).populate({
      path: "serviceRecord",
      populate: [{ path: "car" }, { path: "service" }],
    });
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET DAILY REPORT - payments by date
router.get("/reports/daily", async (req, res) => {
  try {
    const { date } = req.query;

    let filter = {};
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      filter.paymentDate = { $gte: start, $lte: end };
    }

    const payments = await Payment.find(filter)
      .populate({
        path: "serviceRecord",
        populate: [{ path: "car" }, { path: "service" }],
      })
      .sort({ paymentDate: -1 });

    const totalAmount = payments.reduce((sum, p) => sum + p.amountPaid, 0);

    res.json({ payments, totalAmount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;