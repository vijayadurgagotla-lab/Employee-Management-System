
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/authContex.jsx";
import Login from './pages/Login.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import EmployeeDashboard from "./pages/EmployeeDashboard.jsx";
import DepartmentList from "./components/department/DepartmentList.jsx";
import AdminSummary from "./components/dashboard/Adminsummary.jsx";
import AddDepartment from "./components/department/AddDepartment.jsx";
import EditDepartment from "./components/department/EditDepartment.jsx";
import EmployeeList from "./components/employee/List.jsx";
import AddEmployee from "./components/employee/Add.jsx";
import ViewEmployee from "./components/employee/View.jsx";
import EditEmployee from "./components/employee/Edit.jsx";
import AddSalary from "./components/salary/Add.jsx";
import ViewSalary from "./components/salary/View.jsx";
import PrivateRoutes from "./utils/PrivateRoutes.jsx";
import EmployeeSummary from "./components/EmployeeDashboard/Summary.jsx";
import LeaveList from "./components/leave/List.jsx";
import AdminLeaves from "./components/leave/LeaveList.jsx";
import LeaveAdd from "./components/leave/Add.jsx";
import Settings from "./components/EmployeeDashboard/Settings.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />

          <Route path="/admin-dashboard" element={
            <PrivateRoutes requiredRole="admin">
              <AdminDashboard />
            </PrivateRoutes>
          }>
            <Route index element={<AdminSummary />} />
            <Route path="departments" element={<DepartmentList />} />
            <Route path="add-department" element={<AddDepartment />} />
            <Route path="department/:id" element={<EditDepartment />} />
            <Route path="employees" element={<EmployeeList />} />
            <Route path="add-employee" element={<AddEmployee />} />
            <Route path="employee/:id" element={<ViewEmployee />} />
            <Route path="employee-edit/:id" element={<EditEmployee />} />
            <Route path="salary" element={<AddSalary />} />
            <Route path="employee-salary/:id" element={<ViewSalary />} />
            <Route path="leaves" element={<AdminLeaves />} />
            <Route path="employee-leave/:id" element={<LeaveList />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="/employee-dashboard" element={
            <PrivateRoutes requiredRole="employee">
              <EmployeeDashboard />
            </PrivateRoutes>
          }>
            <Route index element={<EmployeeSummary />} />
            <Route path="profile/:id" element={<ViewEmployee />} />
            <Route path="leaves" element={<LeaveList />} />
            <Route path="leaves/add" element={<LeaveAdd />} />
            <Route path="salary/:id" element={<ViewSalary />} />
            <Route path="settings" element={<Settings />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;