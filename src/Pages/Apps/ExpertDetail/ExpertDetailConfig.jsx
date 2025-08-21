import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";
import Loader from "../../../components/Loader/Loader"


const ExpertDetail = React.lazy(() => import("./ExpertDetail"));

const ExpertDetailContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <ExpertDetail />
    </Suspense>
  );
};

const ExpertDetailConfig = {
  path: "/expertDetail",
  title: "ExpertDetail",
  content: (
    <ProtectedRoute allowedRoles={[roles.user]}>
    <ExpertDetailContainer />
    </ProtectedRoute>
  ),
};

export default ExpertDetailConfig;
