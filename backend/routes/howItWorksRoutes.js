const express = require("express");
const router = express.Router();
const howItWorksController = require("../controllers/howItWorksController");

router.get("/", howItWorksController.getAllHowItWorks);
router.get("/:id", howItWorksController.getSingleHowItWorks);
router.post("/", howItWorksController.createHowItWorks);

module.exports = router;