import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import Projects from "../pages/Projects";
import ProjectBoard from "../pages/ProjectBoard";
import Milestones from "../pages/Milestones";

import ProtectedRoute from "../components/common/ProtectedRoute";

import DashboardLayout from "../layouts/DashboardLayout";


const AppRoutes = () => {
  return (
    <Routes>

      {/* Public Routes */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />


      {/* Protected Routes */}

      <Route
        element={<ProtectedRoute />}
      >
        <Route
          element={<DashboardLayout />}
        >

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/projects"
            element={<Projects />}
          />

          <Route
            path="/projects/:projectId"
            element={<ProjectBoard />}
          />

          <Route
            path="/milestones"
            element={<Milestones />}
          />

        </Route>
      </Route>


      <Route
        path="/"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

    </Routes>
  );
};


export default AppRoutes;