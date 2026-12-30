
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function SuperAdminDashboard() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // CHANGED: Existing API request and authentication are preserved.
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/employees",
          {
            method: "GET",
            credentials: "include"
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch employees");
        }

        setEmployees(data.employees || []);
      } catch (error) {
        console.error("Fetch employees error:", error);
        setError(error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  // Existing search functionality.
  const filteredEmployees = employees.filter((employee) =>
    (employee.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (employee.employeeCode || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="dashboard-main">

      {/* CHANGED: Modern dashboard heading */}
      <header className="dashboard-header">
        <div className="dashboard-heading-text">
          <span className="dashboard-eyebrow">OVERVIEW</span>
          <h1>Dashboard</h1>
          <p>Welcome back, Super Admin! Here's what's happening today.</p>
        </div>

        <div className="admin-profile">
          <div className="profile-circle">SA</div>
          <div className="admin-profile-details">
            <strong>Super Admin</strong>
            <span>Administrator</span>
          </div>
        </div>
      </header>

      {/* CHANGED: Employee statistics card */}
      <section className="stats-container">
        <div className="stat-card">
          <div className="stat-card-top">
            <div>
              <p className="stat-label">Total Employees</p>
              <h2>{loading ? "..." : employees.length}</h2>
              <span className="stat-description">
                Registered employees
              </span>
            </div>

            <div className="stat-icon">
              <span>♙</span>
            </div>
          </div>
        </div>
      </section>

      {/* Employee list */}
      <section className="employee-section">

        <div className="employee-heading">
          <div>
            <span className="dashboard-eyebrow">TEAM DIRECTORY</span>
            <h2>Employee List</h2>
            <p>View and search your registered employees.</p>
          </div>

          <button
            className="add-btn"
            onClick={() => navigate("/add-employee")}
          >
            <span>+</span> Add Employee
          </button>
        </div>

        {/* CHANGED: Search field with icon */}
        <div className="dashboard-search-wrapper">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search by name or employee code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="employee-table-info">
          <span>
            {loading
              ? "Loading employee records..."
              : `Showing ${filteredEmployees.length} of ${employees.length} employees`}
          </span>
        </div>

        {loading && (
          <div className="dashboard-message">
            <div className="loading-spinner"></div>
            <p>Loading employees...</p>
          </div>
        )}

        {!loading && error && (
          <div className="dashboard-message dashboard-error">
            <strong>Unable to load employees</strong>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Employee Code</th>
                  <th>Name</th>
                  <th>Designation</th>
                  <th>Email Address</th>
                  <th>Phone Number</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <span className="employee-code">
                          {employee.employeeCode || "N/A"}
                        </span>
                      </td>
                      <td className="employee-name">{employee.name}</td>
                      <td>{employee.designation || "N/A"}</td>
                      <td>{employee.email}</td>
                      <td>{employee.phone || "N/A"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-table-message">
                      {search
                        ? "No employees match your search."
                        : "No employees have been added yet."}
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
