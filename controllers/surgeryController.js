const Surgery = require("../models/Surgery");

// ADD surgery (for testing)
exports.addSurgery = async (req, res) => {
  try {
    const data = new Surgery(req.body);
    await data.save();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET today's surgeries
exports.getTodaySurgeries = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    const data = await Surgery.find({
      surgeryDate: {
        $gte: new Date(today),
        $lt: new Date(today + "T23:59:59"),
      },
    }).populate("doctorId");

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE surgery time
exports.updateSurgery = async (req, res) => {
  try {
    const { id } = req.params;
    const { startTime, endTime } = req.body;

    // validation
    if (startTime >= endTime) {
      return res.status(400).json({
        message: "Start time must be less than end time",
      });
    }

    const updated = await Surgery.findByIdAndUpdate(
      id,
      { startTime, endTime },
      { new: true },
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// GET all surgeries
exports.getAllSurgeries = async (req, res) => {
  try {
    const data = await Surgery.find().populate("doctorId");
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
