const DoctorSpecialization = require("../models/DoctorSpecialization");

// Assign specialization to doctor
exports.addDoctorSpecialization = async (req, res) => {
  try {
    const { doctorId, specializationCode, specializationDate } = req.body;

    const data = new DoctorSpecialization({
      doctorId,
      specializationCode,
      specializationDate,
    });

    await data.save();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get doctors by specialization
exports.getBySpecialization = async (req, res) => {
  try {
    const { code } = req.params;

    const data = await DoctorSpecialization.find({
      specializationCode: code,
    }).populate("doctorId");

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
