
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import AddEmployee from "./pages/AddEmployee";
import AssetManagement from "./pages/AssetManagement.jsx";
import AssignAsset from "./pages/AssignAsset.jsx";

import ProtectedRoute from "./components/protectedRoute.jsx";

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

                    <Route
                        path="/add-employee"
                        element={<AddEmployee />}
                    />

                    <Route
                        path="/assets"
                        element={<AssetManagement />}
                    />

                    {/* CHANGED: Assign Asset page */}
                    <Route
                        path="/assign-assets"
                        element={<AssignAsset />}
                    />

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
