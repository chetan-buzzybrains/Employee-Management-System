
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function AddEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    employeeCode: "",
    phone: "",
    email: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Employee name is required";
    }

    if (!formData.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    if (!formData.employeeCode.trim()) {
      newErrors.employeeCode = "Employee code is required";
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Connect your backend API here later.
    console.log("Employee Data:", formData);

    alert("Employee form validated successfully!");

    navigate("/dashboard");
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>EMS</h2>
        <p className="sidebar-subtitle">Employee Management</p>

        <nav>
          <button
            className="nav-item"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>

          <button className="nav-item active">
            Add Employee
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Add Employee</h1>
            <p>Enter employee details below.</p>
          </div>
        </header>

        <section className="form-section">

          <div className="form-heading">
            <h2>Employee Information</h2>
            <p>Fill in all the required employee details.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              {/* Employee Name */}
              <div className="form-group">
                <label>Employee Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter employee name"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && (
                  <small>{errors.name}</small>
                )}
              </div>

              {/* Designation */}
              <div className="form-group">
                <label>Designation *</label>
                <input
                  type="text"
                  name="designation"
                  placeholder="Enter designation"
                  value={formData.designation}
                  onChange={handleChange}
                />
                {errors.designation && (
                  <small>{errors.designation}</small>
                )}
              </div>

              {/* Employee Code */}
              <div className="form-group">
                <label>Employee Code *</label>
                <input
                  type="text"
                  name="employeeCode"
                  placeholder="Example: EMP001"
                  value={formData.employeeCode}
                  onChange={handleChange}
                />
                {errors.employeeCode && (
                  <small>{errors.employeeCode}</small>
                )}
              </div>

              {/* Phone */}
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter 10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && (
                  <small>{errors.phone}</small>
                )}
              </div>

              {/* Email */}
              <div className="form-group full-width">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter employee email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <small>{errors.email}</small>
                )}
              </div>

            </div>

            <div className="form-actions">

              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="add-btn"
              >
                Save Employee
              </button>

            </div>

          </form>
        </section>
      </main>
    </div>
  );
}

export default AddEmployee;
