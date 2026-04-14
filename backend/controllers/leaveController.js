
import Leave from '../models/Leave.js';
import Employee from '../models/Employee.js';

// Apply for Leave
export const applyLeave = async (req, res) => {
  try {
    const { userId, leaveType, startDate, endDate, reason } = req.body;

    if (!userId || !leaveType || !startDate || !endDate) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const employee = await Employee.findOne({ userId: userId });
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    const newLeave = new Leave({
      employeeId: employee._id,
      leaveType,
      fromDate: startDate,
      toDate: endDate,
      description: reason
    });

    await newLeave.save();
    res.status(201).json({
      success: true,
      message: 'Leave request submitted successfully!',
      leave: newLeave
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Error submitting leave', error });
  }
};

// Get Leaves by userId (for employee dashboard)
export const getLeaves = async (req, res) => {
  try {
    const employee = await Employee.findOne({ userId: req.params.employeeId });
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }
    const leaves = await Leave.find({ employeeId: employee._id });
    res.status(200).json({ success: true, leaves });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching leaves', error });
  }
};

// Get Leaves by Employee _id (for admin view)
export const getLeavesByEmployeeId = async (req, res) => {
  try {
    const leaves = await Leave.find({ employeeId: req.params.employeeId });
    res.status(200).json({ success: true, leaves });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching leaves', error });
  }
};

// Get All Leaves for Admin (with optional status filter)
export const getAllLeaves = async (req, res) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};

    const leaves = await Leave.find(query)
      .populate({
        path: "employeeId",
        populate: [
          { path: "department" },
          { path: "userId", select: "name" }
        ],
      });

    res.status(200).json({ success: true, leaves });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching leaves", error });
  }
};

// Update Leave Status (Admin)
export const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.status(200).json({ success: true, message: 'Leave status updated!', leave });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating leave', error });
  }
};

// Delete Leave
export const deleteLeave = async (req, res) => {
  try {
    await Leave.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Leave deleted successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting leave', error });
  }
};