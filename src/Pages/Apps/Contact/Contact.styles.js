import { Box, styled } from "@mui/material";
import handshake from "../../../assets/handshake.png";

export const Container = styled(Box)(({ theme }) => ({
  background: theme.palette.background.paper,
  maxWidth: "100%",
  minHeight: "100vh",
}));

export const ImgContainer = styled(Box)(({ theme, match550 }) => ({
  background: theme.palette.primary.light,
  width: match550 ? "15rem" : "20rem",
  height: match550 ? "15rem" : "20rem",
  borderRadius: "1rem",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",

  "& .back-img": {
    background: `url(${handshake})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "contain",
    width: "70%",
    height: "100%",
    borderRadius: "1rem",
  },
}));

export const Card = styled(Box)(({ theme }) => ({
  boxShadow: "0px 1px 15px 0px #89898940",
  padding: "1rem",
  borderRadius: "10px",
  width: "18rem",
}));

export const Circle = styled("div")(({ theme }) => ({
  background: theme.palette.background.default,
  width: "40px",
  height: "40px",
  borderRadius: "50px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "#fff",
}));
