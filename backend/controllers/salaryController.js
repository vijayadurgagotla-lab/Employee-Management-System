
import Salary from "../models/Salary.js";
import Employee from "../models/Employee.js";

// ADD salary
export const addSalary = async (req, res) => {
  try {
    const { employeeId, basicSalary, allowances, deductions, payDate } = req.body;
    const netSalary = Number(basicSalary) + Number(allowances) - Number(deductions);
    const newSalary = new Salary({
      employeeId,
      basicSalary,
      allowances,
      deductions,
      netSalary,
      payDate
    });
    await newSalary.save();
    return res.status(201).json({ success: true, message: "Salary added successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Add salary server error" });
  }
};

// GET salary by employee
export const getSalary = async (req, res) => {
  try {
    const { id } = req.params;

    let salary = await Salary.find({ employeeId: id })
      .populate("employeeId", "employeeId");

    if (!salary || salary.length === 0) {
      const employee = await Employee.findOne({ userId: id });
      if (employee) {
        salary = await Salary.find({ employeeId: employee._id })
          .populate("employeeId", "employeeId");
      }
    }

    return res.status(200).json({ success: true, salary });
  } catch (error) {
    console.log("Error:", error);
    return res.status(500).json({ success: false, error: "Get salary server error" });
  }
};

// GET all salaries (for admin dashboard)
export const getAllSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find();
    return res.status(200).json({ success: true, salaries });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get all salaries server error" });
  }
};