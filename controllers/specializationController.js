const Specialization = require("../models/Specialization");

// GET all specializations
exports.getSpecializations = async (req, res) => {
  try {
    const data = await Specialization.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
