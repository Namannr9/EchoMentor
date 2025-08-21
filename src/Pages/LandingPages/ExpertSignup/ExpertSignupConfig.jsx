import React, { Suspense } from "react";
import Loader from "../../../components/Loader/Loader"

import { token } from "../../../Api/apiConfigs";
import { Navigate } from "react-router-dom";

const ExpertSignup = React.lazy(() => import("./ExpertSignup"));

const ExpertSignupContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <ExpertSignup />
    </Suspense>
  );
};

const ExpertSignupConfig = {
  path: "/register/expert",
  title: "ExpertSignup",
  content: (
    token == "" ? <ExpertSignupContainer /> : <Navigate to={"/"} />
  ),
};

export default ExpertSignupConfig;