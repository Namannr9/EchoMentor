import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import instance, { token, user, wsUrl } from "./Api/apiConfigs";
import AudioCall from "./Pages/Apps/AudioCall/AudioCall";
import EditExpertDetail from "./Pages/Apps/EditExpertDetail/EditExpertDetail";
import Layout from "./Pages/Apps/Layout/Layout";
import VideoCall from "./Pages/Apps/VideoCall/VideoCall";
import ActionModal from "./components/AcVcCalls/ActionModal";
import { roles } from "./roles";
import { routes } from "./routes/routesConfig";
import { connectWebSocket } from "./stores/features/webSocketThunk";
import { setIsAuthenticated, verifyToken } from "./stores/slices/authSlice";
import Chats from "./Pages/Apps/Chats/Chats";

const App = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state) => state.auth);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (token) {
      dispatch(connectWebSocket(wsUrl));
    }
    verifyToken();
  }, []);

  const verifyToken = async () => {
    try {
      const response = await instance.get("/user/verify-token");
    } catch (error) {
      return error;
    }
  };
  useEffect(() => {
    if (token !== "") {
      dispatch(setIsAuthenticated(true));
    }
  }, [token]);
  const userType = user?.type;
  const primPath =
    token !== ""
      ? userType == roles.user
        ? "/expert-profile"
        : "/dashboard"
      : "/home";
  return (
    <>
      <Router>
        <Routes>
          <Route path="" element={<Layout />}>
            <Route path="/" element={<Navigate to={primPath} />} />
            {routes.map((item, idx) => (
              <Route key={idx} path={item.path} element={item.content} />
            ))}
          </Route>
        </Routes>
        <ActionModal open={open} setOpen={setOpen} />
      </Router>
    </>
  );
};

export default App;
