const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    eventName: {
      type: String,
      required: [true, "Event name is required"],
      trim: true,
      maxlength: [120, "Event name cannot exceed 120 characters"],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Technology",
        "Entertainment",
        "Sports",
        "Education",
        "Business",
        "Arts & Culture",
        "Health & Wellness",
        "Other",
      ],
    },

    eventDate: {
      type: Date,
      required: [true, "Event date is required"],
    },

    venue: {
      type: String,
      required: [true, "Venue is required"],
      trim: true,
    },

    totalSeats: {
      type: Number,
      required: [true, "Total seats is required"],
      min: [1, "Total seats must be at least 1"],
    },

    availableSeats: {
      type: Number,
      min: [0, "Available seats cannot be negative"],
      default: function () {
        return this.totalSeats;
      },
    },

    registrationFee: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Registration fee cannot be negative"],
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Creator reference is required"],
    },
  },

  { timestamps: true }
  
);

module.exports = mongoose.model("Event", eventSchema);