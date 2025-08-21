import { Box, styled, Typography , useMediaQuery} from "@mui/material";
export const Container = styled(Box)(({ theme }) => ({
  fontFamily: "Darker Grotesque",
  background: theme.palette.background.paper,
  maxWidth: "100%",
  minHeight: "100vh",
}));

export const CustomBox = styled(Box)(({ theme }) => ({
  maxWidth: "100%",
  minHeight: "453px",
  borderRadius: "20px",
  marginTop:'2rem',
  display:'flex'

}));

export const CustomBigTypo = styled(Typography)(({ theme }) => ({
  // maxWidth:"149px",
  // minHeight:"270px",
  fontFamily: "Anton",
  fontSize: "300px",
  textAlign: "center",
  fontWeight: "600",
  letterSpacing: "-0.02em",
  position:'absolute' 
}));

export const CustomHeading = styled(Typography)(({ theme }) => ({
  fontSize:"40px",
  fontWeight: "700",
  letterSpacing: "-0.02em",
  lineHeight: "50px",
  color: "#FFFFFF",
  textAlign: "left",
}));

export const CustomText = styled(Typography)(({ theme }) => ({
  fontSize: "24px",
  fontWeight: "600",
  letterSpacing: "-0.02em",
  lineHeight: "32.54px",
  color: "#FFFFFF",
  textAlign: "left",
}));
