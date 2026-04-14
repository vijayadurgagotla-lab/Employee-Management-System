import React from "react";

export const LeaveButtons = ({ id, onStatusChange }) => {
  return (
    <div className="action-btns">
      <button
        className="edit-btn"
        onClick={() => onStatusChange(id, "Approved")}
      >
        Approve
      </button>
      <button
        className="delete-btn"
        onClick={() => onStatusChange(id, "Rejected")}
      >
        Reject
      </button>
    </div>
  );
};

export const leaveColumns = (onView) => [
  {
    name: "S No",
    selector: (row) => row.sno,
    width: "70px",
  },
  {
    name: "Emp ID",
    selector: (row) => row.empId,
    sortable: true,
  },
  {
    name: "Name",
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: "Leave Type",
    selector: (row) => row.leaveType,
  },
  {
    name: "Department",
    selector: (row) => row.department,
  },
  {
    name: "Days",
    selector: (row) => row.days,
  },
  {
    name: "Status",
    cell: (row) => (
      <span className={`status-badge status-${row.status.toLowerCase()}`}>
        {row.status}
      </span>
    ),
  },
  {
    name: "Action",
    cell: (row) => (
      <button className="view-btn" onClick={() => onView(row)}>
        View
      </button>
    ),
  },
];