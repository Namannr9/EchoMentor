import React, { Suspense } from "react";
import Loader from "../../../components/Loader/Loader"
import ProtectedRoute from "../../../routes/protectedRoute";
import { token } from "../../../Api/apiConfigs";
import { Navigate } from "react-router-dom";

const Home = React.lazy(() => import("./Home"));

const HomeContainer = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Home />
    </Suspense>
  );
};

const HomeConfig = {
  path: "/home",
  title: "Home",
  content: (
    <ProtectedRoute authProtector={true}>
      <HomeContainer />
    </ProtectedRoute>
    // token == "" ? <HomeContainer /> : <Navigate to={"/"} />
  ),
};

export default HomeConfig;
