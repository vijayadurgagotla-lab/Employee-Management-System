
import multer from "multer";
import path from "path";
import Employee from "../models/Employee.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";

// multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

export const upload = multer({ storage });

// ADD employee
export const addEmployee = async (req, res) => {
  try {
    const {
      name, email, employeeId, dob,
      gender, maritalStatus, designation,
      department, salary, password, role
    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, error: "User already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashPassword,
      role,
      profileImage: req.file ? req.file.filename : ""
    });
    const savedUser = await newUser.save();

    const newEmployee = new Employee({
      userId: savedUser._id,
      employeeId,
      dob,
      gender,
      maritalStatus,
      designation,
      department,
      salary,
      profileImage: req.file ? req.file.filename : ""
    });
    await newEmployee.save();

    return res.status(201).json({ success: true, message: "Employee created successfully" });

  } catch (error) {
    return res.status(500).json({ success: false, error: "Add employee server error" });
  }
};

// GET all employees
export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find()
      .populate("userId", "name email profileImage")
      .populate("department", "dep_name");
    return res.status(200).json({ success: true, employees });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get employees server error" });
  }
};

// GET single employee by employee _id
export const getEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id)
      .populate("userId", "name email profileImage")
      .populate("department", "dep_name");
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    return res.status(200).json({ success: true, employee });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get employee server error" });
  }
};

// GET employee by userId (for Employee My Profile page) ✅ added
export const getEmployeeByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const employee = await Employee.findOne({ userId })
      .populate("userId", "name email profileImage")
      .populate("department", "dep_name");
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    return res.status(200).json({ success: true, employee });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get employee by userId server error" });
  }
};

// GET employees by department
export const getEmployeesByDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const employees = await Employee.find({ department: id })
      .populate("userId", "name");
    return res.status(200).json({ success: true, employees });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get employees by department error" });
  }
};

// UPDATE employee
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, maritalStatus, designation, salary, department } = req.body;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }

    await User.findByIdAndUpdate(employee.userId, { name });

    const updatedEmployee = await Employee.findByIdAndUpdate(
      id,
      { maritalStatus, designation, salary, department },
      { new: true }
    );

    return res.status(200).json({ success: true, updatedEmployee });

  } catch (error) {
    return res.status(500).json({ success: false, error: "Update employee server error" });
  }
};

// DELETE employee
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    await User.findByIdAndDelete(employee.userId);
    await Employee.findByIdAndDelete(id);
    return res.status(200).json({ success: true, message: "Employee deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Delete employee server error" });
  }
};