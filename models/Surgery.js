const mongoose = require("mongoose");

const SurgerySchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true,
  },
  surgeryDate: {
    type: Date,
    required: true,
  },
  startTime: {
    type: Number,
    required: true,
  },
  endTime: {
    type: Number,
    required: true,
  },
  surgeryCategory: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Surgery", SurgerySchema);
