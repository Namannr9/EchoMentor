import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";
import Loader from "../../../components/Loader/Loader"


const ExpertWallet = React.lazy(() => import("./ExpertWallet"));

const ExpertWalletContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <ExpertWallet />
    </Suspense>
  );
};

const ExpertWalletConfig = {
  path: "/expertWallet",
  title: "ExpertWallet",
  content: (
    <ProtectedRoute allowedRoles={[roles.expert]}>
      <ExpertWalletContainer />
    </ProtectedRoute>
  ),
};

export default ExpertWalletConfig;