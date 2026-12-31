const Faq = require("../Models/faqModel");
const mongoose = require("mongoose");

// Create FAQ
exports.createFaq = async (req, res) => {
  try {
    const { question, answer, category, order, isPublished } = req.body;

    if (!question || !answer) {
      return res.status(400).json({
        status: "fail",
        message: "Question and answer are required",
      });
    }

    const faq = await Faq.create({
      question,
      answer,
      category,
      order,
      isPublished,
    });

    res.status(201).json({
      status: "success",
      message: "FAQ created successfully",
      data: { faq },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "FAQ creation failed",
      error: error.message,
    });
  }
};

// Get all FAQs
exports.getAllFaqs = async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = req.query.category;
    }

    const faqs = await Faq.find(filter).sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: faqs.length,
      data: { faqs },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch FAQs",
      error: error.message,
    });
  }
};

// Get single FAQ by ID
exports.getSingleFaq = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid FAQ ID format",
      });
    }

    const faq = await Faq.findById(id);

    if (!faq) {
      return res.status(404).json({
        status: "fail",
        message: "FAQ not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: { faq },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch FAQ details",
      error: error.message,
    });
  }
};

// Update FAQ
exports.updateFaq = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid FAQ ID format",
      });
    }

    const updatedFaq = await Faq.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedFaq) {
      return res.status(404).json({
        status: "fail",
        message: "FAQ not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "FAQ updated successfully",
      data: { faq: updatedFaq },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "FAQ update failed",
      error: error.message,
    });
  }
};

// Delete FAQ
exports.deleteFaq = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid FAQ ID format",
      });
    }

    const deletedFaq = await Faq.findByIdAndDelete(id);

    if (!deletedFaq) {
      return res.status(404).json({
        status: "fail",
        message: "FAQ not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "FAQ deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "FAQ deletion failed",
      error: error.message,
    });
  }
};