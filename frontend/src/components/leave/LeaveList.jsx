import React, { useState, useEffect } from "react";
import axios from "axios";
import Table from "./Table";

const LeaveList = () => {
  const [leaves, setLeaves] = useState([]);
  const [filteredLeaves, setFilteredLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Pending");
  const [selectedLeave, setSelectedLeave] = useState(null);

  const fetchLeaves = async (status) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/leave?status=${status}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        const data = response.data.leaves.map((leave, index) => {
          const from = new Date(leave.fromDate);
          const to = new Date(leave.toDate);
          const days = Math.ceil((to - from) / (1000 * 60 * 60 * 24)) + 1;

          return {
            sno: index + 1,
            _id: leave._id,
            empId: leave.employeeId?.employeeId || "N/A",
            name: leave.employeeId?.userId?.name || "N/A",
            department: leave.employeeId?.department?.dep_name || "N/A",
            leaveType: leave.leaveType,
            fromDate: new Date(leave.fromDate).toLocaleDateString(),
            toDate: new Date(leave.toDate).toLocaleDateString(),
            days: days,
            status: leave.status,
            description: leave.description || "-",
            profileImage: leave.employeeId?.profileImage || null,
          };
        });
        setLeaves(data);
        setFilteredLeaves(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/leave/update/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        setSelectedLeave(null);
        fetchLeaves(activeFilter);
      }
    } catch (error) {
      alert("Failed to update leave status.");
    }
  };

  useEffect(() => {
    fetchLeaves(activeFilter);
  }, [activeFilter]);

  const filterByName = (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = leaves.filter(
      (leave) =>
        leave.name.toLowerCase().includes(query) ||
        leave.department.toLowerCase().includes(query)
    );
    setFilteredLeaves(filtered);
  };

  return (
    <div className="employee-container">
      <h3 className="department-title">Manage Leaves</h3>

      <div className="dep-header">
        <input
          type="text"
          placeholder="Search By Dep Name"
          className="search-input"
          onChange={filterByName}
        />
        <div className="action-btns">
          <button
            className={activeFilter === "Pending" ? "add-btn" : "leave-btn"}
            onClick={() => setActiveFilter("Pending")}
          >
            Pending
          </button>
          <button
            className={activeFilter === "Approved" ? "add-btn" : "edit-btn"}
            onClick={() => setActiveFilter("Approved")}
          >
            Approved
          </button>
          <button
            className={activeFilter === "Rejected" ? "add-btn" : "delete-btn"}
            onClick={() => setActiveFilter("Rejected")}
          >
            Rejected
          </button>
        </div>
      </div>

      <Table
        leaves={filteredLeaves}
        onView={(leave) => setSelectedLeave(leave)}
        loading={loading}
        filterStatus={activeFilter}
      />

      {selectedLeave && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedLeave(null)}
        >
          <div
            className="view-card modal-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={() => setSelectedLeave(null)}
            >
              ✕
            </button>

            <h3 className="department-title">Leave Details</h3>

            <div className="view-content">
              <div className="view-image">
                {selectedLeave.profileImage ? (
                  <img
                    src={`http://localhost:5000/uploads/${selectedLeave.profileImage}`}
                    alt={selectedLeave.name}
                  />
                ) : (
                  <div className="modal-no-image">👤</div>
                )}
              </div>

              <div className="view-details">
                <div className="view-row">
                  <span className="view-label">Name:</span>
                  <span className="view-value">{selectedLeave.name}</span>
                </div>
                <div className="view-row">
                  <span className="view-label">Employee ID:</span>
                  <span className="view-value">{selectedLeave.empId}</span>
                </div>
                <div className="view-row">
                  <span className="view-label">Department:</span>
                  <span className="view-value">{selectedLeave.department}</span>
                </div>
                <div className="view-row">
                  <span className="view-label">Leave Type:</span>
                  <span className="view-value">{selectedLeave.leaveType}</span>
                </div>
                <div className="view-row">
                  <span className="view-label">From Date:</span>
                  <span className="view-value">{selectedLeave.fromDate}</span>
                </div>
                <div className="view-row">
                  <span className="view-label">To Date:</span>
                  <span className="view-value">{selectedLeave.toDate}</span>
                </div>
                <div className="view-row">
                  <span className="view-label">Days:</span>
                  <span className="view-value">{selectedLeave.days}</span>
                </div>
                <div className="view-row">
                  <span className="view-label">Description:</span>
                  <span className="view-value">{selectedLeave.description}</span>
                </div>
                <div className="view-row">
                  <span className="view-label">Status:</span>
                  <span className={`status-badge status-${selectedLeave.status.toLowerCase()}`}>
                    {selectedLeave.status}
                  </span>
                </div>

                {selectedLeave.status === "Pending" && (
                  <div className="modal-action-btns">
                    <button
                      className="modal-approve-btn"
                      onClick={() => handleStatusChange(selectedLeave._id, "Approved")}
                    >
                      ✔ Approve
                    </button>
                    <button
                      className="modal-reject-btn"
                      onClick={() => handleStatusChange(selectedLeave._id, "Rejected")}
                    >
                      ✘ Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveList;

