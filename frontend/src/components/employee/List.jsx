
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";
const columns = [
  {
    name: "S No",
    selector: (row) => row.sno,
    width: "70px",
  },
  {
    name: "Image",
    selector: (row) => row.profileImage,
    width: "80px",
  },
  {
    name: "Name",
    selector: (row) => row.name,
  },
  {
    name: "DOB",
    selector: (row) => row.dob,
  },
  {
    name: "Department",
    selector: (row) => row.department,
  },
  {
    name: "Action",
    selector: (row) => row.action,
    width: "280px",  // ✅ enough space for all 4 buttons
    center:"true"
  },
];

const List = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [empLoading, setEmpLoading] = useState(true);

  const onEmployeeDelete = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp._id !== id));
    setFilteredEmployees((prev) => prev.filter((emp) => emp._id !== id));
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      setEmpLoading(true);
      try {
        const response = await axios.get("http://localhost:5000/api/employee", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (response.data.success) {
          const data = response.data.employees.map((emp) => ({
            _id: emp._id,
            name: emp.userId.name,
            department: emp.department.dep_name,
            dob: new Date(emp.dob).toLocaleDateString(),
            profileImage: (
              <img
                src={`http://localhost:5000/uploads/${emp.profileImage}`}
                alt={emp.userId.name}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
            ),
          }));
          setEmployees(data);
          setFilteredEmployees(data);
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      } finally {
        setEmpLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const filterEmployees = (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = employees.filter((emp) =>
      emp.name.toLowerCase().includes(query)
    );
    setFilteredEmployees(filtered);
  };

  const tableData = filteredEmployees.map((emp, index) => ({
    ...emp,
    sno: index + 1,
    action: (
      <div className="action-btns">
        <Link
          to={`/admin-dashboard/employee/${emp._id}`}
          className="view-btn"
        >View</Link>
        <Link
          to={`/admin-dashboard/employee-edit/${emp._id}`}
          className="edit-btn"
        >Edit</Link>
        <Link
          to={`/admin-dashboard/employee-salary/${emp._id}`}
          className="salary-btn"
        >Salary</Link>
        <Link
          to={`/admin-dashboard/employee-leave/${emp._id}`}
          className="leave-btn"
        >Leave</Link>
      </div>
    ),
  }));

  return (
    <div className="employee-container">
      <h3 className="department-title">Manage Employees</h3>
      <div className="dep-header">
        <input
          type="text"
          placeholder="Search By Employee Name"
          className="search-input"
          onChange={filterEmployees}
        />
        <Link to="/admin-dashboard/add-employee" className="add-btn">
          Add New Employee
        </Link>
      </div>
      <div>
        {empLoading ? (
          <p>Loading...</p>
        ) : (
          <DataTable
            columns={columns}
            data={tableData}
            pagination
          />
        )}
      </div>
    </div>
  );
};

export default List;