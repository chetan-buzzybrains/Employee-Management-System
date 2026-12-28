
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
  // NEW: Track API request status
const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // CHANGED: Phone can contain only digits and a maximum of 10.
    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData({
      ...formData,
      [name]: updatedValue
    });

    // CHANGED: Clear the field's old error when the user edits it.
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ""
    }));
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

    // Existing validation: exactly 10 digits required.
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // CHANGED: Save employee details in MySQL through backend API
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  try {
    setIsSaving(true);

    const response = await fetch(
      "http://localhost:5000/api/employees/add",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include", // NEW: Send authentication cookie
        body: JSON.stringify({
          ...formData,
          employeeCode: formData.employeeCode.trim().toUpperCase()
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to add employee");
    }

    alert("Employee added successfully!");

    // NEW: Navigate only after backend confirms successful saving
    navigate("/dashboard");

  } catch (error) {
    console.error("Add employee error:", error);
    alert(error.message || "Unable to add employee. Please try again.");
  } finally {
    setIsSaving(false);
  }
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
                  maxLength={10}       // CHANGED: Maximum 10 characters
                  inputMode="numeric"  // CHANGED: Numeric mobile keyboard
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
                disabled={isSaving} // NEW
              >
                {isSaving ? "Saving..." : "Save Employee"} {/* NEW */}
              </button>

            </div>

          </form>
        </section>
      </main>
    </div>
  );
}

export default AddEmployee;
