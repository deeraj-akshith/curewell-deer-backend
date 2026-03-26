const mongoose = require("mongoose");

const SpecializationSchema = new mongoose.Schema({
  specializationCode: {
    type: String,
    required: true,
  },
  specializationName: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Specialization", SpecializationSchema);
