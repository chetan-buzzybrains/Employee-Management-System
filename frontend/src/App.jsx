
import { BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/Login";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import AddEmployee from "./pages/AddEmployee";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Keep your existing login route here */}

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<SuperAdminDashboard />}
        />

        <Route
          path="/add-employee"
          element={<AddEmployee />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
