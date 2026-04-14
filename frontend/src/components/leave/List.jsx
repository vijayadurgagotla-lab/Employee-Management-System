
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";
import { useAuth } from "../../context/authContex.jsx";

const columns = [
  {
    name: "S No",
    selector: (row) => row.sno,
    width: "70px",
  },
  {
    name: "Leave Type",
    selector: (row) => row.leaveType,
  },
  {
    name: "From Date",
    selector: (row) => row.fromDate,
  },
  {
    name: "To Date",
    selector: (row) => row.toDate,
  },
  {
    name: "Description",
    selector: (row) => row.description,
  },
  {
    name: "Status",
    cell: (row) => (
      <span className={`status-badge ${
        row.status === "Approved"
          ? "status-approved"
          : row.status === "Rejected"
          ? "status-rejected"
          : "status-pending"
      }`}>
        {row.status}
      </span>
    ),
  },
];

const List = () => {
  const { user } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);
  const [filteredLeaves, setFilteredLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  const isAdminView = !!id;

  useEffect(() => {
    if (isAdminView) {
      fetchLeavesByEmployeeId(id);
    } else if (user && user._id) {
      fetchLeavesByUserId(user._id);
    }
  }, [id, user]);

  const fetchLeavesByUserId = async (userId) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/leave/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        mapLeaves(response.data.leaves);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeavesByEmployeeId = async (employeeId) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/leave/employee/${employeeId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        mapLeaves(response.data.leaves);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const mapLeaves = (leavesData) => {
    const data = leavesData.map((leave, index) => ({
      sno: index + 1,
      _id: leave._id,
      leaveType: leave.leaveType,
      fromDate: new Date(leave.fromDate).toLocaleDateString(),
      toDate: new Date(leave.toDate).toLocaleDateString(),
      description: leave.description || "-",
      status: leave.status,
    }));
    setLeaves(data);
    setFilteredLeaves(data);
  };

  const filterLeaves = (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = leaves.filter((leave) =>
      leave.leaveType.toLowerCase().includes(query)
    );
    setFilteredLeaves(filtered);
  };

  return (
    <div className="employee-container">
      <h3 className="department-title">
        {isAdminView ? "Employee Leave History" : "Manage Leaves"}
      </h3>

      <div className="dep-header">
        <input
          type="text"
          placeholder="Search By Leave Type"
          className="search-input"
          onChange={filterLeaves}
        />
        {!isAdminView && (
          <button
            className="add-btn"
            onClick={() => navigate("/employee-dashboard/leaves/add")}
          >
            Add New Leave
          </button>
        )}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <DataTable
          columns={columns}
          data={filteredLeaves}
          pagination
          noDataComponent={
            <p style={{ padding: "20px", color: "#6b7280" }}>
              No leave records found.
            </p>
          }
        />
      )}
    </div>
  );
};

export default List;