const Doctor = require("../models/Doctor");

// GET all doctors
exports.getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ADD doctor
exports.addDoctor = async (req, res) => {
  try {
    const { doctorName } = req.body;

    if (!doctorName) {
      return res.status(400).json({ message: "Doctor name is required" });
    }

    const doctor = new Doctor({ doctorName });
    await doctor.save();

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE doctor
exports.updateDoctor = async (req, res) => {
  try {
    const { id } = req.params;
    const { doctorName } = req.body;

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      id,
      { doctorName },
      { new: true },
    );

    res.json(updatedDoctor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE doctor
exports.deleteDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    await Doctor.findByIdAndDelete(id);

    res.json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
