import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import DataTable from "react-data-table-component";

const columns = [
  {
    name: "S No",
    selector: (row) => row.sno,
    width: "70px",
  },
  {
    name: "Emp ID",
    selector: (row) => row.employeeId,
  },
  {
    name: "Salary",
    selector: (row) => row.basicSalary,
  },
  {
    name: "Allowance",
    selector: (row) => row.allowances,
  },
  {
    name: "Deduction",
    selector: (row) => row.deductions,
  },
  {
    name: "Total",
    selector: (row) => row.netSalary,
  },
  {
    name: "Pay Date",
    selector: (row) => row.payDate,
  },
];

const View = () => {
  const { id } = useParams();
  const [salaries, setSalaries] = useState([]);
  const [filteredSalaries, setFilteredSalaries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSalaries = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `http://localhost:5000/api/salary/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          const data = response.data.salary.map((sal) => ({
            _id: sal._id,
            employeeId: sal.employeeId.employeeId,
            basicSalary: sal.basicSalary,
            allowances: sal.allowances,
            deductions: sal.deductions,
            netSalary: sal.netSalary,
            payDate: new Date(sal.payDate).toLocaleDateString(),
          }));
          setSalaries(data);
          setFilteredSalaries(data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSalaries();
  }, [id]);

  const filterSalaries = (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = salaries.filter((sal) =>
      sal.employeeId.toLowerCase().includes(query)
    );
    setFilteredSalaries(filtered);
  };

  const tableData = filteredSalaries.map((sal, index) => ({
    ...sal,
    sno: index + 1,
  }));

  return (
    <div className="employee-container">
      <h3 className="department-title">Salary History</h3>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Search By Emp ID"
          className="search-input"
          onChange={filterSalaries}
          style={{ width: "200px" }}
        />
      </div>
      <div>
        {loading ? (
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

export default View;