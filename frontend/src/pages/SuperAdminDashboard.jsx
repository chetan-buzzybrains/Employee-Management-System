
import { useState, useEffect } from "react";
import "./Dashboard.css";

function SuperAdminDashboard() {

  // CHANGED: Start with an empty array instead of sample employees
  const [employees, setEmployees] = useState([]);

  const [search, setSearch] = useState("");

  // Track loading and API errors
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch actual employees from backend when Dashboard opens
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/employees",
          {
            method: "GET",
            credentials: "include" // Send admin authentication cookie
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch employees");
        }

        // Store actual database records in React state
        setEmployees(data.employees);

      } catch (error) {
        console.error("Fetch employees error:", error);
        setError(error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  // Search using actual employeeCode from database
  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase()) ||
    (employee.employeeCode || "").toLowerCase().includes(search.toLowerCase())
  );

  return (

    // CHANGED: Removed dashboard-container and duplicate sidebar.
    // Shared sidebar is now rendered through App.jsx MainLayout.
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
          <h2>{loading ? "..." : employees.length}</h2>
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

          {/* Add Employee button */}
          <button
            className="add-btn"
            onClick={() => window.location.href = "/add-employee"}
          >
            + Add Employee
          </button>

          {/* CHANGED: Asset Management navigation button removed.
              Asset Management is available in the shared sidebar. */}
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search by name or employee code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        {/* Loading and error messages */}
        {loading && <p>Loading employees...</p>}

        {!loading && error && (
          <p className="error-message">{error}</p>
        )}

        {/* Table */}
        {!loading && !error && (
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
                      <td>{employee.employeeCode || "N/A"}</td>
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
        )}

      </section>

    </main>
  );
}

export default SuperAdminDashboard;
