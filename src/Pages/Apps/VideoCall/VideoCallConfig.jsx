import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";
import Loader from "../../../components/Loader/Loader"


const VideoCall = React.lazy(() => import("./VideoCall"));

const VideoCallContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <VideoCall />
    </Suspense>
  );
};

const VideoCallConfig = {
  path: "/videoCall",
  title: "VideoCall",
  content: (
    <ProtectedRoute allowedRoles={[roles.user, roles.expert]}>
      <VideoCallContainer />
    </ProtectedRoute>
  ),
};

export default VideoCallConfig;