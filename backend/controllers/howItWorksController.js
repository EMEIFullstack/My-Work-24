const HowItWorks = require("../models/howItWorksModel");
const mongoose = require("mongoose");

// GET all How It Works steps
exports.getAllHowItWorks = async (req, res) => {
  try {
    const items = await HowItWorks.find({ isActive: true }).sort({ stepNumber: 1 });

    res.status(200).json({
      status: "success",
      results: items.length,
      data: { items },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch How It Works data",
      error: error.message,
    });
  }
};

// GET single step by ID
exports.getSingleHowItWorks = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid ID format",
      });
    }

    const item = await HowItWorks.findById(id);

    if (!item) {
      return res.status(404).json({
        status: "fail",
        message: "Step not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: { item },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch step details",
      error: error.message,
    });
  }
};

// POST create step (JSON body with imageUrl)
exports.createHowItWorks = async (req, res) => {
  try {
    const { stepNumber, title, description, imageUrl, service_id } = req.body;

    if (!stepNumber || !title || !description) {
      return res.status(400).json({
        status: "fail",
        message: "stepNumber, title, and description are required",
      });
    }

    const item = await HowItWorks.create({
      stepNumber: Number(stepNumber),
      title,
      description,
      imageUrl: imageUrl || "",
      service_id,
    });

    res.status(201).json({
      status: "success",
      message: "How It Works step created successfully",
      data: { item },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to create How It Works step",
      error: error.message,
    });
  }
};