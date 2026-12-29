
const express = require("express");

const router = express.Router();

const {
  getAllCompanies,
  getSingleCompany,
  createCompany,
} = require("../Controllers/CompanyController");

router.get("/", getAllCompanies);

router.get("/:id", getSingleCompany);

router.post("/", createCompany);

module.exports = router;
