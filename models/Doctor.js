const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  doctorName: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Doctor", DoctorSchema);
