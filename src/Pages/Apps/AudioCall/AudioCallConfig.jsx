import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";
import Loader from "../../../components/Loader/Loader"


const AudioCall = React.lazy(() => import("./AudioCall"));

const AudioCallContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <AudioCall />
    </Suspense>
  );
};

const AudioCallConfig = {
  path: "/audioCall",
  title: "AudioCall",
  content: (
    <ProtectedRoute allowedRoles={[roles.user, roles.expert]}>
      <AudioCallContainer />
    </ProtectedRoute>
  ),
};

export default AudioCallConfig;