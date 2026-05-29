import mongoose from "mongoose";


const StaffSchema = mongoose.Schema(
  {
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    job_title: { type: String, required: true },
    gender: { type: String, enum: ["male", "female"], required: true },
    address: { type: String, required: true },
    phone_number: { type: Number, required: true },
    dept_id: { type: mongoose.Schema.Types.ObjectId, ref: "department" },
  },
  {
    timestamps: true,
  },
);

export const Staff = mongoose.model('staff',StaffSchema)