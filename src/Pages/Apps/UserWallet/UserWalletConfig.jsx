import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";
import Loader from "../../../components/Loader/Loader"


const UserWallet = React.lazy(() => import("./UserWallet"));

const UserWalletContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <UserWallet />
    </Suspense>
  );
};

const UserWalletConfig = {
  path: "/userWallet",
  title: "UserWallet",
  content: (
    <ProtectedRoute allowedRoles={[roles.user]}>
      <UserWalletContainer />
    </ProtectedRoute>
  ),
};

export default UserWalletConfig;