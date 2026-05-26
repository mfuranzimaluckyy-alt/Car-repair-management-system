const dotenv = require("dotenv");
dotenv.config(); // MUST be first before other imports that use env vars

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const carRoutes = require("./routes/carRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const serviceRecordRoutes = require("./routes/serviceRecordRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", carRoutes);
app.use("/api", serviceRoutes);
app.use("/api", serviceRecordRoutes);
app.use("/api", paymentRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("CRPMS Backend Running ✅");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});