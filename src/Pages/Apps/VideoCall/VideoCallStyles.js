import { Box, Button } from "@mui/material";
import styled from "@emotion/styled";

export const Container = styled(Box)({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  backgroundColor: "#333",
  justifyContent: "space-between",
  "@media (max-width: 768px)": {
    alignItems: "center",
  },
});

export const VideoContainer = styled(Box)({
  display: "flex",
  flex: 1,
  flexDirection: "row",
  justifyContent: "space-between",
  padding: "20px",
  alignItems: "center",
  position: "relative",
  "@media (max-width: 768px)": {
    flexDirection: "column",
    marginTop: "10px",
    width: "100%",
  },
});

export const VideoBox = styled(Box)({
  backgroundColor: "#444",
  flex: 1,
  margin: "10px",
  borderRadius: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#ccc",
  fontSize: "14px",
  position: "relative",
  overflow: "hidden",
  "& .video": {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "cover",
  },
});

export const VideoBoxPhone = styled(Box)({
  backgroundColor: "#444",
  flex: 1,
  margin: "10px",
  borderRadius: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#ccc",
  fontSize: "14px",
  position: "relative",
  overflow: "hidden",
  "& .video": {
    maxWidth: "100%",
    minHeight: "100%",
    objectFit: "cover",
  },
});

export const Controls = styled(Box)({
  display: "flex",
  justifyContent: "center",
  padding: "10px",
  backgroundColor: "#333",
});

export const EndCallButton = styled(Button)({
  //padding:"1px 8px",
  backgroundColor: "#ff3b30",
  color: "#fff",
  borderRadius: "50px",
  "&:hover": {
    backgroundColor: "#d32f2f",
  },
});
