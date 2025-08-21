import { styled, TextField, Typography} from "@mui/material";

export const CustomInput = styled(TextField)(({ theme}) => ({
  "& .MuiInputBase-root": {
    backgroundColor: "#FFFFFF",
  },
  "& .MuiInputBase-input": {
    color: "#000000", 
    fontWeight:'500',
    fontSize:"18px",
    "&::placeholder": {
      color: "#AFAFAF", 
      fontSize: "16px",
      fontWeight: "500",
    }
  },
  fontWeight: 500, // Correct the fontWeight value
  // color: '#000000', // Change input text color to black
}));

export const CustomTypography = styled(Typography)(({ theme }) => ({
fontSize:"17px",
fontWeight:"600",
color:"#EB008B",
}));

