import React, { Suspense } from "react";
import Loader from "../../../components/Loader/Loader"

import ProtectedRoute from "../../../routes/protectedRoute";

const Feature = React.lazy(() => import("./Features"));

const FeatureContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <Feature />
    </Suspense>
  );
};

const FeatureConfig = {
  path: "/features",
  title: "Features",
  content: (
    <ProtectedRoute authProtector={true}>
      <FeatureContainer />
    </ProtectedRoute>
  ),
};

export default FeatureConfig;