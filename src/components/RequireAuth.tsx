// src/components/RequireAuth.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function RequireAuth() {
  const isLoggedIn = localStorage.getItem("loggedIn") === "true";
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
