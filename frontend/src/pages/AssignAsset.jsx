
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AssignAsset.css";

const API_URL = "http://localhost:5000/api";

function AssignAsset() {
    const navigate = useNavigate();

    // CHANGED: Store database records
    const [employees, setEmployees] = useState([]);
    const [assets, setAssets] = useState([]);
    const [assignments, setAssignments] = useState([]);

    // CHANGED: Form values
    const [employeeId, setEmployeeId] = useState("");
    const [assetId, setAssetId] = useState("");

    // CHANGED: Loading and message states
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // CHANGED: Fetch all required database data
    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");

            const [employeeResponse, assetResponse, assignmentResponse] =
                await Promise.all([
                    fetch(`${API_URL}/employees`, {
                        credentials: "include"
                    }),

                    fetch(`${API_URL}/assets`, {
                        credentials: "include"
                    }),

                    fetch(`${API_URL}/assignments`, {
                        credentials: "include"
                    })
                ]);

            // Check authentication
            if (
                employeeResponse.status === 401 ||
                assetResponse.status === 401 ||
                assignmentResponse.status === 401
            ) {
                navigate("/login", { replace: true });
                return;
            }

            const [employeeData, assetData, assignmentData] =
                await Promise.all([
                    employeeResponse.json(),
                    assetResponse.json(),
                    assignmentResponse.json()
                ]);

            if (
                !employeeResponse.ok ||
                !assetResponse.ok ||
                !assignmentResponse.ok
            ) {
                throw new Error(
                    employeeData.message ||
                    assetData.message ||
                    assignmentData.message ||
                    "Unable to fetch data"
                );
            }

            // Store database records
            setEmployees(employeeData.employees);
            setAssets(assetData.assets);
            setAssignments(assignmentData.assignments);

        } catch (err) {
            console.error("Fetch assignment data error:", err);
            setError(err.message || "Something went wrong");

        } finally {
            setLoading(false);
        }
    };

    // Fetch data when page opens
    useEffect(() => {
        fetchData();
    }, []);

    // CHANGED: Filter employees who do not have assets
    const assignedEmployeeIds = assignments.map(
        (assignment) => assignment.assignedEmployeeId
    );

    const availableEmployees = employees.filter(
        (employee) => !assignedEmployeeIds.includes(employee.id)
    );

    // CHANGED: Filter assets that are not assigned
    const availableAssets = assets.filter(
        (asset) => asset.assignedEmployeeId === null
    );

    // CHANGED: Submit assignment
    const handleAssign = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!employeeId || !assetId) {
            setError("Please select both employee and asset");
            return;
        }

        try {
            setSaving(true);

            const response = await fetch(
                `${API_URL}/assignments`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    credentials: "include",

                    body: JSON.stringify({
                        employeeId: Number(employeeId),
                        assetId: Number(assetId)
                    })
                }
            );

            if (response.status === 401) {
                navigate("/login", { replace: true });
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to assign asset"
                );
            }

            setSuccess("Asset assigned successfully!");

            // Clear selected values
            setEmployeeId("");
            setAssetId("");

            // Refresh all records from database
            await fetchData();

        } catch (err) {
            setError(err.message || "Something went wrong");

        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="assign-page">

            {/* HEADER */}
            <header className="assign-header">
                <div>
                    <h1>Assign Asset</h1>
                    <p>
                        Allocate company assets to employees
                    </p>
                </div>

                <button
                    type="button"
                    className="back-btn"
                    onClick={() => navigate("/dashboard")}
                >
                    Back to Dashboard
                </button>
            </header>

            {/* ASSIGNMENT FORM */}
            <section className="assign-form-card">

                <h2>Assign New Asset</h2>

                <p className="assign-description">
                    Select an available employee and an available asset.
                </p>

                <form onSubmit={handleAssign}>

                    {/* EMPLOYEE DROPDOWN */}
                    <div className="assign-form-group">

                        <label htmlFor="employee">
                            Select Employee *
                        </label>

                        <select
                            id="employee"
                            value={employeeId}
                            onChange={(e) =>
                                setEmployeeId(e.target.value)
                            }
                            disabled={loading || saving}
                            required
                        >
                            <option value="">
                                -- Select Employee --
                            </option>

                            {availableEmployees.map((employee) => (
                                <option
                                    key={employee.id}
                                    value={employee.id}
                                >
                                    {employee.name} ({employee.employeeCode || employee.email})
                                </option>
                            ))}
                        </select>

                        {!loading && availableEmployees.length === 0 && (
                            <small>
                                No available employees.
                            </small>
                        )}

                    </div>

                    {/* ASSET DROPDOWN */}
                    <div className="assign-form-group">

                        <label htmlFor="asset">
                            Select Asset *
                        </label>

                        <select
                            id="asset"
                            value={assetId}
                            onChange={(e) =>
                                setAssetId(e.target.value)
                            }
                            disabled={loading || saving}
                            required
                        >
                            <option value="">
                                -- Select Asset --
                            </option>

                            {availableAssets.map((asset) => (
                                <option
                                    key={asset.id}
                                    value={asset.id}
                                >
                                    {asset.name}
                                </option>
                            ))}
                        </select>

                        {!loading && availableAssets.length === 0 && (
                            <small>
                                No available assets.
                            </small>
                        )}

                    </div>

                    {/* ERROR AND SUCCESS */}
                    {error && (
                        <p className="assign-error">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p className="assign-success">
                            {success}
                        </p>
                    )}

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        className="assign-submit-btn"
                        disabled={
                            loading ||
                            saving ||
                            availableEmployees.length === 0 ||
                            availableAssets.length === 0
                        }
                    >
                        {saving ? "Assigning..." : "Assign Asset"}
                    </button>

                </form>

            </section>

            {/* ASSIGNMENT TABLE */}
            <section className="assignment-list-card">

                <div className="assignment-list-header">
                    <div>
                        <h2>Employee Asset Assignments</h2>

                        <p>
                            View which employee has which asset.
                        </p>
                    </div>

                    <span className="assignment-count">
                        Total: {assignments.length}
                    </span>
                </div>

                {loading ? (

                    <p className="assignment-empty">
                        Loading assignments...
                    </p>

                ) : assignments.length === 0 ? (

                    <p className="assignment-empty">
                        No assets have been assigned yet.
                    </p>

                ) : (

                    <div className="assignment-table-wrapper">

                        <table className="assignment-table">

                            <thead>
                                <tr>
                                    <th>Employee Code</th>
                                    <th>Employee Name</th>
                                    <th>Email</th>
                                    <th>Asset Name</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>

                                {assignments.map((assignment) => (

                                    <tr key={assignment.id}>

                                        <td>
                                            {assignment.assignedEmployee.employeeCode || "-"}
                                        </td>

                                        <td>
                                            {assignment.assignedEmployee.name}
                                        </td>

                                        <td>
                                            {assignment.assignedEmployee.email}
                                        </td>

                                        <td>
                                            {assignment.name}
                                        </td>

                                        <td>
                                            <span className="assigned-badge">
                                                Assigned
                                            </span>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

        </div>
    );
}

export default AssignAsset;
