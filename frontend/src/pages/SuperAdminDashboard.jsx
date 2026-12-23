
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function SuperAdminDashboard() {
  const navigate = useNavigate();

  // Temporary sample data.
  // Replace this with your backend API data.
  const [employees] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      code: "EMP001",
      designation: "Software Developer",
      email: "rahul@gmail.com",
      phone: "9876543210"
    },
    {
      id: 2,
      name: "Priya Patil",
      code: "EMP002",
      designation: "HR Manager",
      email: "priya@gmail.com",
      phone: "9876543211"
    },
    {
      id: 3,
      name: "Amit Verma",
      code: "EMP003",
      designation: "UI Designer",
      email: "amit@gmail.com",
      phone: "9876543212"
    }
  ]);

  const [search, setSearch] = useState("");

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()) ||
    employee.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>EMS</h2>
        <p className="sidebar-subtitle">Employee Management</p>

        <nav>
          <button
            className="nav-item active"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>

          <button
            className="nav-item"
            onClick={() => navigate("/add-employee")}
          >
            Add Employee
          </button>
        </nav>

        <button className="logout-btn">
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, Super Admin!</p>
          </div>

          <div className="admin-profile">
            <div className="profile-circle">SA</div>
            <span>Super Admin</span>
          </div>
        </header>

        {/* Employee Count */}
        <section className="stats-container">
          <div className="stat-card">
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
            <span>Registered employees</span>
          </div>
        </section>

        {/* Employee List */}
        <section className="employee-section">

          <div className="employee-heading">
            <div>
              <h2>Employee List</h2>
              <p>Manage all your employees here.</p>
            </div>

            <button
              className="add-btn"
              onClick={() => navigate("/add-employee")}
            >
              + Add Employee
            </button>
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="Search by name or employee code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />

          {/* Table */}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Employee Code</th>
                  <th>Name</th>
                  <th>Designation</th>
                  <th>Email</th>
                  <th>Phone</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.code}</td>
                      <td>{employee.name}</td>
                      <td>{employee.designation}</td>
                      <td>{employee.email}</td>
                      <td>{employee.phone}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>
      </main>
    </div>
  );
}

export default SuperAdminDashboard;