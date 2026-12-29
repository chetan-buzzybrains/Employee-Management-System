
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import AddEmployee from "./pages/AddEmployee";

import ProtectedRoute from "./components/protectedRoute.jsx";
import AssetManagement from "./pages/AssetManagement.jsx";
import AssignAsset from "./pages/AssignAsset.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public route */}
                <Route path="/login" element={<Login />} />

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/dashboard"
                        element={<SuperAdminDashboard />}
                    />

                    <Route path="/assets" element={<AssetManagement />} />

                    <Route
                        path="/add-employee"
                        element={<AddEmployee />}
                    />
                </Route>

                {/* Default route */}
                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
