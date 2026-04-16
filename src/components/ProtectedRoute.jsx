import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();
  const { t } = useTranslation("common");

  if (isLoading) return <p>{t("loading")}</p>;

  return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
