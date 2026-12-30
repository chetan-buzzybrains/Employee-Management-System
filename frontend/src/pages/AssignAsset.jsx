
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AssignAsset.css";

const API_URL = "http://localhost:5000/api";

function AssignAsset() {
    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);
    const [assets, setAssets] = useState([]);
    const [assignments, setAssignments] = useState([]);

    const [employeeId, setEmployeeId] = useState("");
    const [assetId, setAssetId] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // CHANGED: useCallback keeps fetchData stable for useEffect
    const fetchData = useCallback(async () => {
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

            setEmployees(employeeData.employees || []);
            setAssets(assetData.assets || []);
            setAssignments(assignmentData.assignments || []);

        } catch (err) {
            console.error("Fetch assignment data error:", err);
            setError(err.message || "Something went wrong");

        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Employees who do not currently have an assigned asset
    const assignedEmployeeIds = assignments
        .map((assignment) => assignment.assignedEmployeeId)
        .filter((id) => id !== null && id !== undefined);

    const availableEmployees = employees.filter(
        (employee) => !assignedEmployeeIds.includes(employee.id)
    );

    // Assets that are not currently assigned
    const availableAssets = assets.filter(
        (asset) => asset.assignedEmployeeId == null
    );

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

            setEmployeeId("");
            setAssetId("");

            await fetchData();

        } catch (err) {
            setError(err.message || "Something went wrong");

        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="assign-page">

            {/* CHANGED: Centered page heading; sidebar handles navigation */}
            <header className="assign-header">
                <div>
                    <h1>Assign Asset</h1>
                    <p>Allocate company assets to employees</p>
                </div>
            </header>

            {/* ASSIGNMENT FORM */}
            <section className="assign-form-card">

                <h2>Assign New Asset</h2>

                <p className="assign-description">
                    Select an available employee and an available asset.
                </p>

                <form onSubmit={handleAssign}>

                    <div className="assign-form-group">
                        <label htmlFor="employee">
                            Select Employee *
                        </label>

                        <select
                            id="employee"
                            value={employeeId}
                            onChange={(e) => setEmployeeId(e.target.value)}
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
                            <small>No available employees.</small>
                        )}
                    </div>

                    <div className="assign-form-group">
                        <label htmlFor="asset">
                            Select Asset *
                        </label>

                        <select
                            id="asset"
                            value={assetId}
                            onChange={(e) => setAssetId(e.target.value)}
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
                            <small>No available assets.</small>
                        )}
                    </div>

                    {error && (
                        <p className="assign-error">{error}</p>
                    )}

                    {success && (
                        <p className="assign-success">{success}</p>
                    )}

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
                        <p>View which employee has which asset.</p>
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
                                            {assignment.assignedEmployee?.employeeCode || "-"}
                                        </td>

                                        <td>
                                            {assignment.assignedEmployee?.name || "-"}
                                        </td>

                                        <td>
                                            {assignment.assignedEmployee?.email || "-"}
                                        </td>

                                        <td>{assignment.name}</td>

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
