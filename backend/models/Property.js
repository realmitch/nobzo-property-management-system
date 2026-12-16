const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Property title is required"],
      trim: true,
      maxlength: 150,
    },

    description: {
      type: String,
      required: [true, "Property description is required"],
      trim: true,
      maxlength: 2000,
    },

    price: {
      type: Number,
      required: [true, "Property price is required"],
      min: [0, "Price cannot be negative"],
    },

    location: {
      address: {
        type: String,
        required: [true, "Property address is required"],
        trim: true,
      },

      city: {
        type: String,
        required: [true, "City is required"],
        trim: true,
      },

      state: {
        type: String,
        required: [true, "State is required"],
        trim: true,
      },

      country: {
        type: String,
        default: "Nigeria",
        trim: true,
      },
    },

    images: {
      type: [String],
      default: [],
    },

    bedrooms: {
      type: Number,
      min: 0,
      default: 0,
    },

    bathrooms: {
      type: Number,
      min: 0,
      default: 0,
    },

    propertyType: {
      type: String,
      enum: ["apartment", "house", "land", "commercial", "other"],
      required: [true, "Property type is required"],
    },

    listingType: {
      type: String,
      enum: ["rent", "sale"],
      required: [true, "Listing type is required"],
    },

    status: {
      type: String,
      enum: ["available", "rented", "sold"],
      default: "available",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Property = mongoose.model("Property", propertySchema);

module.exports = Property;