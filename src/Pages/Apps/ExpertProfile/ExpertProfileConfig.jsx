import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";
import Loader from "../../../components/Loader/Loader"
const ExpertProfile = React.lazy(() => import("./expertProfile"));

const ExpertProfileContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <ExpertProfile />
    </Suspense>
  );
};

const ExpertProfileConfig = {
  path: "/expert-profile",
  title: "ExpertProfile",
  content: (
    <ProtectedRoute allowedRoles={[roles.user]}>
      <ExpertProfileContainer />
    </ProtectedRoute>
  ),
};

export default ExpertProfileConfig;