const mongoose = require("mongoose");

const DoctorSpecializationSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true,
  },
  specializationCode: {
    type: String,
    required: true,
  },
  specializationDate: {
    type: Date,
    required: true,
  },
});

module.exports = mongoose.model(
  "DoctorSpecialization",
  DoctorSpecializationSchema,
);
