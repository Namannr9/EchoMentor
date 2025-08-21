// import { motion } from "framer-motion";
import { styled } from "styled-components";

export const LayoutContainer = styled("div")(({})=>({
    maxWidth: "100%",
    minHeight: "100vh",
    display: "flex",
}));

export const Main = styled("div")(({})=>({
  width: "100%",
  marginLeft: "16rem",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  padding: "1rem 0.4rem",
}));

export const Backdrop = styled("div")(({})=>({
  width: "100%",
  height: "100%",
  backgroundColor: "",
  position: "absolute",
  top: 0,
  left: 0,
  zIndex: 0,
}));