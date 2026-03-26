const express = require("express");
const router = express.Router();
const controller = require("../controllers/doctorSpecializationController");

router.post("/", controller.addDoctorSpecialization);
router.get("/:code", controller.getBySpecialization);

module.exports = router;
