import { Navigate, Outlet } from "react-router";

import { getAccessToken } from "../service/storeService";

export const PrivateRoute = () => {
  const token = getAccessToken();
  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
};
