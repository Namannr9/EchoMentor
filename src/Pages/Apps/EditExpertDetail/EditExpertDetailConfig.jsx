import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";

const EditExpertDetail = React.lazy(() => import("./EditExpertDetail"));

const EditExpertDetailContainer = () => {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <EditExpertDetail />
    </Suspense>
  );
};

const EditExpertDetailConfig = {
  path: "/editExpert",
  title: "EditExpertDetail",
  content: (
    <ProtectedRoute allowedRoles={[roles.expert]}>
      <EditExpertDetailContainer />
    </ProtectedRoute>
  ),
};

export default EditExpertDetailConfig;
