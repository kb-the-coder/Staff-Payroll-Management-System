import { Staff } from "../Models/StaffModel.js";

export const Add = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      job_title,
      gender,
      address,
      phone_number,
      dept_id,
    } = req.body;

    await Staff.create({
      first_name,
      last_name,
      job_title,
      gender,
      address,
      phone_number,
      dept_id,
    });
    return res.json({
      success: true,
      message: "Staff Member Registration Successfull",
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const Get = async (req, res) => {
  try {
    const { id } = req.params;
    if (id) {
      const member = await Staff.findById({ _id: id })
        .populate("dept_id")
        .sort({ createdAt: -1 });
      return res.json({ success: true, member });
    }

    const staff = await Staff.find()
      .populate("dept_id")
      .sort({ createdAt: -1 });
    return res.json({
      success: true,
      staff,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
