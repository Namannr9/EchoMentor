import { Box, Typography, styled } from "@mui/material";

export const Container = styled(Box)(({ theme }) => ({
  fontFamily: "Darker Grotesque",
  background: theme.palette.background.paper,
  maxWidth: "100%",
  minHeight: "100vh",
}));

export const CustomTypography = styled(Typography)(({ theme }) => ({
  width: "inherit",
  fontFamily: "DM Sans",
  fontSize: "200px",
  fontWeight: "700",
  lineHeight: "180px",
  letterSpacing: "-0.05em",
  textAlign: "center",
  "@media (max-width:1008px)": {
    fontSize: "120px",
    lineHeight: "100px",
  },
  "@media (max-width:600px)": {
    fontSize: "90px",
    lineHeight: "80px",
  },
  "@media (max-width:370px)": {
    fontSize: "75px",
    lineHeight: "80px",
  },
  
}));
