
const express = require("express");

const router = express.Router();

const {
  createNews,
  getAllNews,
  getSingleNews,
  updateNews,
  deleteNews,
} = require("../Controllers/NewsController");

router.post("/create", createNews);

router.get("/all", getAllNews);

router.get("/all/:id", getSingleNews);

router.put("/all/:id", updateNews);

router.delete("/all/:id", deleteNews);

module.exports = router;