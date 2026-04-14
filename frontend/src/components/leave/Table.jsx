import React from "react";
import DataTable from "react-data-table-component";
import { leaveColumns } from "../../utils/LeaveHelper";

const Table = ({ leaves, onView, loading, filterStatus }) => {
  if (loading) return <p>Loading...</p>;

  return (
    <DataTable
      columns={leaveColumns(onView)}
      data={leaves}
      pagination
      noDataComponent={
        <p style={{ padding: "20px", color: "#6b7280" }}>
          No {filterStatus} leaves found.
        </p>
      }
    />
  );
};

export default Table;