import { Box, styled } from "@mui/material";
import degpeglogo from "../../../assets/degpeglogo.png";
import message from "../../../assets/message.png";
export const Container = styled(Box)(({ theme }) => ({
    background: theme.palette.background.paper,
    Width: "100%",
    minHeight: "100vh",
}));

export const ImgContainer = styled(Box)(({ theme }) => ({
    backgroundImage:`url(${degpeglogo})`,
    width: "25rem",
    height: "25rem",
    marginBottom:'-2rem',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
}));

export const MessageImg = styled(Box)(({ theme }) => ({
    backgroundImage: `url(${message})`,
    width: "187px",
    height: "187px",
   // marginBottom: '-2rem',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
}))

export const MyInput = styled("input")(({ theme , match630}) => ({
    outline: "none",
    width: "100%",
    height: match630 ? "1.5rem " : "2.5rem",
    border: "none",
    background: "#636363",
    padding: '.5rem',
    borderRadius: '0.5rem',
    fontSize: "15px",
    fontWeight:"100px",
    color: '#C7C7C7',
    '::placeholder': {
        color: '#C7C7C7', 
    opacity: 1,  
  },
}))



