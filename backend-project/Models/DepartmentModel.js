import mongoose from "mongoose";


const DepartmentSchema = mongoose.Schema({
  dept_code: { type: String, required: true, unique: true },
  dept_name: { type: String, required: true },
  base_salary: { type: Number, required: true },
},{
    timestamps:true
});

export const Department = mongoose.model('department',DepartmentSchema)
