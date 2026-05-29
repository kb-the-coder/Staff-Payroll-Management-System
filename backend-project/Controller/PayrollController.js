import { Department } from "../Models/DepartmentModel.js";
import { Payroll } from "../Models/PayrollModel.js";

export const Add = async (req, res) => {
  try {
    const {
      staff_id,
      dept_id,
      gloss_salary,
      total_deduction,
      month,
    } = req.body;

    const baseSalary = await Department.findById({_id:dept_id})

    const netSalary = (parseInt(baseSalary.base_salary) + parseInt(gloss_salary)) - parseInt(total_deduction)

    await Payroll.create({
      staff_id,
      dept_id,
      gloss_salary,
      total_deduction,
      net_salary:netSalary,
      month,
    });
    return res.json({
      success: true,
      message: "Payroll Declare Successfull",
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const Get = async (req, res) => {
  try {
    const { id } = req.params;
    if (id) {
      const pay = await Payroll.findById({ _id: id }).populate([
        "staff_id",
        "dept_id",
      ]).sort({createdAt:-1});
      return res.json({ success: true, pay });
    }

    const payroll = await Payroll.find()
      .populate(["staff_id", "dept_id"])
      .sort({ createdAt: -1 });
    return res.json({
      success: true,
      payroll,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const Edit = async (req, res) => {
  try {
    const {id} = req.params
    const { staff_id, dept_id, gloss_salary, total_deduction, month } =
      req.body;
    const baseSalary = await Department.findById({ _id: dept_id });

    const netSalary =
      parseInt(baseSalary.base_salary) +
      parseInt(gloss_salary) -
      parseInt(total_deduction);

    await Payroll.findByIdAndUpdate({
        _id:id
    },{
      staff_id,
      dept_id,
      gloss_salary,
      total_deduction,
      net_salary: netSalary,
      month,
    });
    return res.json({
      success: true,
      message: "Payroll Update Successfull",
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const Remove = async (req, res) => {
  try {
    const { id } = req.params;
    await Payroll.findByIdAndDelete({_id:id})
    return res.json({
      success: true,
      message: "Department Delete Successfull",
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


