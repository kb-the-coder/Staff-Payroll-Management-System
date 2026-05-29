import mongoose from "mongoose";


const PayrollSchema = mongoose.Schema(
  {
    staff_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "staff",
      required: true,
    },
    dept_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "department",
      required: true,
    },
    gloss_salary: { type: Number, required: true },
    total_deduction: { type: String, required: true },
    net_salary: { type: Number, required: true },
    month: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

export const Payroll = mongoose.model('payroll',PayrollSchema)