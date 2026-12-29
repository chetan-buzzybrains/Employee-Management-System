
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function AssignAsset() {
    const navigate = useNavigate();

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <h2>EMS</h2>
                    <p className="sidebar-subtitle">Employee Management</p>
                </div>

                <nav className="sidebar-nav">
                    <button
                        className="nav-item"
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

                    <button
                        className="nav-item"
                        onClick={() => navigate("/assets")}
                    >
                        Add Asset
                    </button>

                    <button className="nav-item active">
                        Assign Asset
                    </button>
                </nav>

                <button
                    className="logout-btn"
                    onClick={() => navigate("/login")}
                >
                    Logout
                </button>
            </aside>

            <main className="dashboard-main assign-asset-main">
                <header className="dashboard-header">
                    <div>
                        <h1>Assign Asset</h1>
                        <p>Assign company assets to employees</p>
                    </div>
                </header>

                <section className="assign-asset-card">
                    <h2>Assign New Asset</h2>
                    <p className="assign-asset-description">
                        Select an employee and an available asset.
                    </p>

                    <form className="assign-asset-form">
                        <div className="assign-form-group">
                            <label htmlFor="employee">
                                Select Employee
                            </label>
                            <select id="employee" defaultValue="">
                                <option value="" disabled>
                                    Select an employee
                                </option>
                            </select>
                        </div>

                        <div className="assign-form-group">
                            <label htmlFor="asset">
                                Select Asset
                            </label>
                            <select id="asset" defaultValue="">
                                <option value="" disabled>
                                    Select an asset
                                </option>
                            </select>
                        </div>

                        <button type="button" disabled>
                            Assign Asset
                        </button>

                        <p className="assign-coming-soon">
                            Assignment functionality will be connected next.
                        </p>
                    </form>
                </section>
            </main>
        </div>
    );
}

export default AssignAsset;
