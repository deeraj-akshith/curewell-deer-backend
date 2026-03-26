const connectDB = require("./config/db");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express(); // app define

connectDB();

app.use(cors());
app.use(express.json());

const doctorRoutes = require("./routes/doctorRoutes");
app.use("/doctors", doctorRoutes);
app.get("/", (req, res) => {
  res.send("CureWell Backend Running");
});
const specializationRoutes = require("./routes/specializationRoutes");
app.use("/specializations", specializationRoutes);

const dsRoutes = require("./routes/doctorSpecializationRoutes");
app.use("/doctor-specializations", dsRoutes);

const surgeryRoutes = require("./routes/surgeryRoutes");
app.use("/surgeries", surgeryRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
