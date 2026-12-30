
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// CHANGED: Use dedicated Add Employee CSS
import "./AddEmployee.css";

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
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData({
      ...formData,
      [name]: updatedValue
    });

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

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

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
          credentials: "include",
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

      navigate("/dashboard");

    } catch (error) {
      console.error("Add employee error:", error);
      alert(error.message || "Unable to add employee. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    // CHANGED: Removed old sidebar and dashboard-container.
    // The shared sidebar comes from App.jsx.
    <main className="add-employee-page">

      <header className="add-employee-header">
        <h1>Add Employee</h1>
        <p>Enter employee details below.</p>
      </header>

      <section className="employee-form-section">

        <div className="employee-form-heading">
          <h2>Employee Information</h2>
          <p>Fill in all the required employee details.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="employee-form-grid">

            <div className="employee-form-group">
              <label>Employee Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter employee name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <small>{errors.name}</small>}
            </div>

            <div className="employee-form-group">
              <label>Designation *</label>
              <input
                type="text"
                name="designation"
                placeholder="Enter designation"
                value={formData.designation}
                onChange={handleChange}
              />
              {errors.designation && <small>{errors.designation}</small>}
            </div>

            <div className="employee-form-group">
              <label>Employee Code *</label>
              <input
                type="text"
                name="employeeCode"
                placeholder="Example: EMP001"
                value={formData.employeeCode}
                onChange={handleChange}
              />
              {errors.employeeCode && <small>{errors.employeeCode}</small>}
            </div>

            <div className="employee-form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter 10-digit phone number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                inputMode="numeric"
              />
              {errors.phone && <small>{errors.phone}</small>}
            </div>

            <div className="employee-form-group full-width">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="Enter employee email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <small>{errors.email}</small>}
            </div>

          </div>

          <div className="employee-form-actions">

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
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save Employee"}
            </button>

          </div>

        </form>
      </section>

    </main>
  );
}

export default AddEmployee;
