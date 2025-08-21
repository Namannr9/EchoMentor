import { Box, styled } from "@mui/material";

export const Container = styled(Box)(({ theme }) => ({
  background: theme.palette.background.paper,
  maxWidth: "100%",
  minHeight: "100vh",
}));