import { Navigate } from "react-router-dom";
import { token, user } from "../Api/apiConfigs";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children, allowedRoles, authProtector }) => {
  const authState = useSelector((state) => state.auth);
  const authenticated = authState?.isAuthenticated;
  if (!authenticated && token == "") {
    if (authProtector) {
      return children;
    } else {
      return <Navigate to={"/home"} />;
    }
  } else {
    if (!authProtector) {
      if (allowedRoles.includes(user?.type)) {
        return children;
      }
    } else {
      return <Navigate to={"/"} />;
    }
  }
  // if (authenticated && token != "") {
  //   console.log('sdfasdfa');
  //   return children;
  // } else {
  //   return <Navigate to={"/"} />;
  // }
  console.log(authProtector, authenticated, token !== "");
};
export default ProtectedRoute;
