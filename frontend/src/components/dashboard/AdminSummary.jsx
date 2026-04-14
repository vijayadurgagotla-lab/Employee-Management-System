
import React, { useState, useEffect } from 'react';
import SummaryCard from './SummaryCard';
import axios from 'axios';
import {
  FaBuilding,
  FaCheckCircle,
  FaFileAlt,
  FaHourglassHalf,
  FaMoneyBill,
  FaTimesCircle,
  FaUsers
} from 'react-icons/fa';

const AdminSummary = () => {
  const [summary, setSummary] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalSalary: 0,
    leaveApplied: 0,
    leaveApproved: 0,
    leavePending: 0,
    leaveRejected: 0,
  });

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const headers = {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      };

      const [empRes, depRes, salaryRes, leaveRes] = await Promise.all([
        axios.get("http://localhost:5000/api/employee", { headers }),
        axios.get("http://localhost:5000/api/department", { headers }),
        axios.get("http://localhost:5000/api/salary", { headers }),
        axios.get("http://localhost:5000/api/leave", { headers }),
      ]);

      const totalEmployees = empRes.data.success
        ? empRes.data.employees.length
        : 0;

      const totalDepartments = depRes.data.success
        ? depRes.data.departments.length
        : 0;

      const totalSalary = salaryRes.data.success
        ? salaryRes.data.salaries.reduce(
            (sum, s) => sum + (s.netSalary || 0), 0
          )
        : 0;

      const leaves = leaveRes.data.success ? leaveRes.data.leaves : [];
      const leaveApplied = leaves.length;
      const leaveApproved = leaves.filter((l) => l.status === "Approved").length;
      const leavePending = leaves.filter((l) => l.status === "Pending").length;
      const leaveRejected = leaves.filter((l) => l.status === "Rejected").length;

      setSummary({
        totalEmployees,
        totalDepartments,
        totalSalary,
        leaveApplied,
        leaveApproved,
        leavePending,
        leaveRejected,
      });

    } catch (error) {
      console.error("Error fetching summary:", error);
    }
  };

  return (
    <div className="dashboard">
      <h3 className="dashboard-title">Dashboard Overview</h3>

      <div className="dashboard-grid">
        <SummaryCard
          icon={<FaUsers />}
          text="Total Employees"
          number={summary.totalEmployees}
          color="blue"
        />
        <SummaryCard
          icon={<FaBuilding />}
          text="Total Departments"
          number={summary.totalDepartments}
          color="yellow"
        />
        <SummaryCard
          icon={<FaMoneyBill />}
          text="Monthly Salary"
          number={`$${summary.totalSalary}`}
          color="red"
        />
      </div>

      <div>
        <h4 className="leave-heading">Leave Details</h4>
        <div className="leave-container">
          <SummaryCard
            icon={<FaFileAlt />}
            text="Leave Applied"
            number={summary.leaveApplied}
            color="blue"
          />
          <SummaryCard
            icon={<FaCheckCircle />}
            text="Leave Approved"
            number={summary.leaveApproved}
            color="green"
          />
          <SummaryCard
            icon={<FaHourglassHalf />}
            text="Leave Pending"
            number={summary.leavePending}
            color="yellow"
          />
          <SummaryCard
            icon={<FaTimesCircle />}
            text="Leave Rejected"
            number={summary.leaveRejected}
            color="red"
          />
        </div>
      </div>
    </div>
  );
};

export default AdminSummary;
