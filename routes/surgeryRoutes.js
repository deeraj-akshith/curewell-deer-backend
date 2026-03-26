const express = require("express");
const router = express.Router();
const controller = require("../controllers/surgeryController");

router.post("/", controller.addSurgery);
router.get("/", controller.getAllSurgeries);
router.get("/today", controller.getTodaySurgeries);
router.put("/:id", controller.updateSurgery);
module.exports = router;
