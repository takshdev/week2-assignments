
import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      required: true,
    },

    salary: {
      type: Number,
      required: true,
      min: 1,
    },

    joinDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Active", "On Leave"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;
