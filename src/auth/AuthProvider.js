import { createContext, useState, useEffect } from "react";
import api, { setAuthToken } from "../api/api";
import ROLES from "../constants/roles";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);

  const normalizeRole = (role) => {
    switch (role) {
      case "Admin": return ROLES.ADMIN;
      case "HR": return ROLES.HR;
      case "Manager": return ROLES.MANAGER;
      case "Employee": return ROLES.EMPLOYEE;
      default: return null;
    }
  };

  const login = (token, fullName, role) => {
    const mappedRole = normalizeRole(role);
    const userProfile = { token, fullName, role: mappedRole };
    localStorage.setItem("profile", JSON.stringify(userProfile));
    setAuthToken(token); // set token globally
    setProfile(userProfile);
  };

  const logout = () => {
    localStorage.removeItem("profile");
    setAuthToken(null);
    setProfile(null);
  };

  useEffect(() => {
    const stored = localStorage.getItem("profile");
    if (stored) {
      const parsed = JSON.parse(stored);
      setAuthToken(parsed.token); // set token globally
      setProfile(parsed);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ profile, token: profile?.token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
