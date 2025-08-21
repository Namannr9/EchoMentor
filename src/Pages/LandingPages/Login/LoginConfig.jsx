import React, { Suspense } from "react";
import { token } from "../../../Api/apiConfigs";
import { Navigate } from "react-router-dom";
import Loader from "../../../components/Loader/Loader"

const Login = React.lazy(() => import("./Loginx"));

console.log(token !== "" );

const LoginContainer = () => {
  return (
    <Suspense fallback={<Loader/>}>
      <Login />
    </Suspense>
  );
};

const LoginConfig = {
  path: "/login",
  title: "Login",
  content: (
    token == "" ? <LoginContainer /> : <Navigate to={"/"} />
  ),
};

export default LoginConfig;