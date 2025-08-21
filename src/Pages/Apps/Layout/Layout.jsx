import { Box } from "@mui/material";
import React from "react";
import Header from "../../../components/header/Header";
import { Outlet } from "react-router-dom";
import Footer from "../../../components/footer/Footer";

const Layout = () => {
  return (
    <Box maxWidth={"100%"} minHeight={"100vh"}>
      <Header />
      <Outlet />
      <Footer />
    </Box>
  );
};

export default Layout;
