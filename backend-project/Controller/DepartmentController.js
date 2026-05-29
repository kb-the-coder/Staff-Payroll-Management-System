import { Department } from "../Models/DepartmentModel.js";

export const Add = async (req, res) => {
  try {
    console.log(req.body)
    const { dept_code, dept_name, base_salary } = req.body;
    const departmentExist = await Department.findOne({dept_code})
    if(departmentExist){
        return res.json({success:false,message:"Department Already Exist"})
    } 

    await Department.create({ dept_code, dept_name, base_salary });
    return res.json({success:true,message:"Department Create Successfull"})
  } catch (error) {
    res.json({success:false,message:error.message})
  }
};

export const Get = async (req, res) => {
  try {
    const { id } = req.params;
    if (id) {
      const dept = await Department.findById({ _id: id }).sort({
        createdAt: -1,
      });
      return res.json({ success: true, dept });
    }

   const department = await Department.find().sort({ createdAt: -1 });
    return res.json({
      success: true,
      department,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


