import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthProvider";

export default function RoleRoute({ allowedRoles = [], children }) {
  const { profile } = useContext(AuthContext);
  if (!profile) return <Navigate to="/login" replace />;

  const userRole = profile.role;
  const ok = allowedRoles.some(r => String(r) === String(userRole));
  if (!ok) return <Navigate to="/" replace />;

  return children;
}
