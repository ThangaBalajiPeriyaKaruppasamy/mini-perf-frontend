import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppNav from './components/common/Navbar';
import Home from './pages/Home';
import Login from './components/auth/Login';
import NotFound from './pages/NotFound';
import UsersList from './components/admin/UsersList';
import AssignManagersToHR from './components/admin/AssignManagersToHR';
import AssignEmployeesToManager from './components/admin/AssignEmployeesToManager';
import Templates from './components/hr/Templates';
import SendReviews from './components/hr/SendReviews';
import HRCompare from './components/hr/HRCompare';
import ManagerDashboard from './components/manager/ManagerDashboard';
import EmployeeDashboard from './components/employee/EmployeeDashboard';
import ProtectedRoute from './auth/ProtectedRoute';
import RoleRoute from './auth/RoleRoute';
import Profile from './components/common/Profile';
import ChangePassword from './components/common/ChangePassword';
import ROLES from "../src/constants/roles";

function App() {
  return (
    <BrowserRouter>
      <AppNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Admin area */}
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={[ROLES.ADMIN]}>
                <UsersList />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/assign-managers"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={[ROLES.ADMIN]}>
                <AssignManagersToHR />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/assign-employees"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={[ROLES.ADMIN]}>
                <AssignEmployeesToManager />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* HR area */}
        <Route
          path="/hr/templates"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={[ROLES.HR]}>
                <Templates />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/send"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={[ROLES.HR]}>
                <SendReviews />
              </RoleRoute>
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/compare"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={[ROLES.HR]}>
                <HRCompare />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Manager */}
        <Route
          path="/manager"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={[ROLES.MANAGER]}>
                <ManagerDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Employee */}
        <Route
          path="/employee"
          element={
            <ProtectedRoute>
              <RoleRoute allowedRoles={[ROLES.EMPLOYEE]}>
                <EmployeeDashboard />
              </RoleRoute>
            </ProtectedRoute>
          }
        />

        {/* Common */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/change-password"
          element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
