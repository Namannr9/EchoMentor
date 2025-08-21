import React, { Suspense } from "react";
import ProtectedRoute from "../../../routes/protectedRoute";
import { roles } from "../../../roles";
import Loader from "../../../components/Loader/Loader"


const Chats = React.lazy(() => import("./Chats"));

const ChatsContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <Chats />
    </Suspense>
  );
};

const ChatsConfig = {
  path: "/conversations",
  title: "Conversations",
  content: (
    <ProtectedRoute allowedRoles={[roles.user, roles.expert]}>
      <ChatsContainer />
    </ProtectedRoute>
  ),
};

export default ChatsConfig;