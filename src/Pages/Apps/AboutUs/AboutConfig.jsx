import React, { Suspense } from "react";
import Loader from "../../../components/Loader/Loader"
import ProtectedRoute from "../../../routes/protectedRoute";

const About = React.lazy(() => import("./AboutUs"));

const AboutContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <About />
    </Suspense>
  );
};

const AboutConfig = {
  path: "/about",
  title: "About us",
  content: (
    <ProtectedRoute authProtector={true}>
      <AboutContainer />
    </ProtectedRoute>
  ),
};

export default AboutConfig;