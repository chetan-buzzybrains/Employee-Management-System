
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet // CHANGED: Render the selected page inside shared layout
} from "react-router-dom";

import Login from "./pages/Login";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import AddEmployee from "./pages/AddEmployee";
import AssetManagement from "./pages/AssetManagement.jsx";
import AssignAsset from "./pages/AssignAsset.jsx";

import ProtectedRoute from "./components/protectedRoute.jsx";
import Sidebar from "./components/Sidebar.jsx"; // CHANGED

// CHANGED: Shared layout for all protected pages
function MainLayout() {
    return (
        <>
            <Sidebar />
            <div className="app-page">
                <Outlet />
            </div>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public route: no sidebar */}
                <Route path="/login" element={<Login />} />

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                    {/* CHANGED: All protected pages share the same sidebar */}
                    <Route element={<MainLayout />}>
                        <Route
                            path="/dashboard"
                            element={<SuperAdminDashboard />}
                        />

                        <Route
                            path="/add-employee"
                            element={<AddEmployee />}
                        />

                        <Route
                            path="/assets"
                            element={<AssetManagement />}
                        />

                        <Route
                            path="/assign-assets"
                            element={<AssignAsset />}
                        />
                    </Route>
                </Route>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
