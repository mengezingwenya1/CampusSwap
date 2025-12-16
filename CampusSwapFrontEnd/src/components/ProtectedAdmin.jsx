import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ProtectedAdmin({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  // allowed admin roles from backend AdminRole enum
  const allowed = ["SUPER_ADMIN", "MODERATOR", "SUPPORT"];

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    const userRoles = [];
    if (user.role) userRoles.push(user.role);
    if (user.roles && Array.isArray(user.roles)) userRoles.push(...user.roles);
    const isAllowed = userRoles.some((r) => allowed.includes(r));
    if (!isAllowed) {
      navigate("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const userRoles = [];
  if (user && user.role) userRoles.push(user.role);
  if (user && user.roles && Array.isArray(user.roles)) userRoles.push(...user.roles);
  const isAdmin = user && userRoles.some((r) => allowed.includes(r));
  if (!isAdmin) return null;
  return <>{children}</>;
}
