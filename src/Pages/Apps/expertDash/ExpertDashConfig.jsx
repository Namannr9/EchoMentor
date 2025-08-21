import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";

const ExpertDash = React.lazy(() => import("./ExpertDash"));

const ExpertDashContainer = () => {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <ExpertDash />
    </Suspense>
  );
};

const ExpertDashConfig = {
  path: "/dashboard",
  title: "ExpertDash",
  content: (
    <ProtectedRoute allowedRoles={[roles.expert]}>
      <ExpertDashContainer />
    </ProtectedRoute>
  ),
};

export default ExpertDashConfig;
