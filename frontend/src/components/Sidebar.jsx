
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
    const navigate = useNavigate();

    // Existing logout navigation preserved.
    const handleLogout = () => {
        navigate("/login", { replace: true });
    };

    return (
        <aside className="app-sidebar">

            <div className="sidebar-brand">
                <h2>EMS</h2>
                <p>Employee Management</p>
            </div>

            <nav className="sidebar-nav">

                {/* CHANGED: end prevents Dashboard from matching other routes */}
                <NavLink
                    to="/dashboard"
                    end
                    className={({ isActive }) =>
                        `nav-item ${isActive ? "active" : ""}`
                    }
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/add-employee"
                    className={({ isActive }) =>
                        `nav-item ${isActive ? "active" : ""}`
                    }
                >
                    Add Employee
                </NavLink>

                <NavLink
                    to="/assets"
                    className={({ isActive }) =>
                        `nav-item ${isActive ? "active" : ""}`
                    }
                >
                    Add Asset
                </NavLink>

                <NavLink
                    to="/assign-assets"
                    className={({ isActive }) =>
                        `nav-item ${isActive ? "active" : ""}`
                    }
                >
                    Assign Asset
                </NavLink>

            </nav>

            <button
                className="logout-btn"
                onClick={handleLogout}
            >
                Logout
            </button>

        </aside>
    );
}

export default Sidebar;
