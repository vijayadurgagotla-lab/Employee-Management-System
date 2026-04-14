
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import DataTable from 'react-data-table-component';
import { columns, DepartmentButtons } from "../../utils/DepartmentHelper";

const DepartmentList = () => {
  const [departments, setDepartments] = useState([]);
  const [filteredDepartments, setFilteredDepartments] = useState([]);  // ✅ add this
  const [depLoading, setDepLoading] = useState(true);

  const onDepartmentDelete = (id) => {
    setDepartments(prev => prev.filter(dep => dep._id !== id))
    setFilteredDepartments(prev => prev.filter(dep => dep._id !== id))  // ✅ also filter
  }

  useEffect(() => {
    const fetchDepartments = async () => {
      setDepLoading(true);
      try {
        const response = await axios.get("http://localhost:5000/api/department", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        if (response.data.success) {
          let sno = 1;
          const data = response.data.departments.map((dep) => ({
            _id: dep._id,
            sno: sno++,
            dep_name: dep.dep_name,
          }));
          setDepartments(data);
          setFilteredDepartments(data);  // ✅ set both on load
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      } finally {
        setDepLoading(false);
      }
    };
    fetchDepartments();
  }, []);

  //filter function
  const filterDepartments = (e) => {
    const query = e.target.value.toLowerCase()
    const filtered = departments.filter(dep =>
      dep.dep_name.toLowerCase().includes(query)
    )
    setFilteredDepartments(filtered)
  }

  //build table rows from filteredDepartments
  const tableData = filteredDepartments.map((dep, index) => ({
    ...dep,
    sno: index + 1,
    action: (
      <DepartmentButtons
        _id={dep._id}
        onDepartmentDelete={onDepartmentDelete}
      />
    )
  }))

  return (
    <div className="employee-container">
      <h3 className="department-title">Manage Departments</h3>
      <div className="dep-header">
        <input
          type="text"
          placeholder="Search By Dep Name"
          className="search-input"
          onChange={filterDepartments}  // ✅ now works
        />
        <Link to="/admin-dashboard/add-department" className="add-btn">
          Add New Department
        </Link>
      </div>
      <div>
        {depLoading ? (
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

export default DepartmentList;