const express = require("express");
const router = express.Router();
const faqController = require("../Controllers/faqController");

router.post("/", faqController.createFaq);
router.get("/", faqController.getAllFaqs);
router.get("/:id", faqController.getSingleFaq);
router.put("/:id", faqController.updateFaq);
router.delete("/:id", faqController.deleteFaq);

module.exports = router;