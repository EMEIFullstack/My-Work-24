
const Company = require("../Models/CompanyModel");

// GET ALL COMPANIES WITH SEARCH FILTERS
exports.getAllCompanies = async (req, res) => {
  try {
    const { search, location, period, category } = req.query;

    let filter = {};

    // Search company name
    if (search) {
      filter.companyName = {
        $regex: search,
        $options: "i",
      };
    }

    // Search location
    if (location) {
      filter.location = {
        $regex: location,
        $options: "i",
      };
    }

    // Search category
    if (category) {
      filter.category = {
        $regex: category,
        $options: "i",
      };
    }

    // Period filter
    if (period) {
      const now = new Date();
      let startDate;

      switch (period) {
        case "today":
          startDate = new Date(now);
          startDate.setHours(0, 0, 0, 0);
          break;

        case "week":
          startDate = new Date(now);
          startDate.setDate(now.getDate() - 7);
          break;

        case "month":
          startDate = new Date(now);
          startDate.setMonth(now.getMonth() - 1);
          break;

        case "year":
          startDate = new Date(now);
          startDate.setFullYear(now.getFullYear() - 1);
          break;

        default:
          return res.status(400).json({
            success: false,
            message: "Invalid period",
          });
      }

      filter.createdAt = {
        $gte: startDate,
        $lte: now,
      };
    }

    const companies = await Company.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      total: companies.length,
      data: companies,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SINGLE COMPANY
exports.getSingleCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    res.status(200).json({
      success: true,
      data: company,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// CREATE COMPANY
exports.createCompany = async (req, res) => {
  try {
    const company = await Company.create(req.body);

    res.status(201).json({
      success: true,
      message: "Company created successfully",
      data: company,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
