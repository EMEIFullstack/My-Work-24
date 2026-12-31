
const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    phone: {
      type: String,
    },

    email: {
      type: String,
    },

    image: {
      type: String,
    },

    establishedYear: {
      type: Number,
    },

    services: [{
      type: String,
    }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);
