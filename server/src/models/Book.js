import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    author: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    isbn: {
      type: String,
      unique: true,
      sparse: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    coverImage: {
      type: String,
      default: ""
    },
    totalCopies: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    availableCopies: {
      type: Number,
      required: true,
      min: 0,
      default: 1
    },
    availabilityStatus: {
      type: String,
      enum: ["available", "limited", "unavailable"],
      default: "available"
    },
    publishedYear: {
      type: Number
    }
  },
  {
    timestamps: true
  }
);

bookSchema.pre("save", function syncAvailability(next) {
  if (this.availableCopies <= 0) {
    this.availabilityStatus = "unavailable";
  } else if (this.availableCopies < this.totalCopies) {
    this.availabilityStatus = "limited";
  } else {
    this.availabilityStatus = "available";
  }

  next();
});

export const Book = mongoose.model("Book", bookSchema);
