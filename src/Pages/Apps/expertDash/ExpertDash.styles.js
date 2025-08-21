import { Box, styled } from "@mui/material";
import TimelineCover from "../../../assets/TimelineCover.png";
// import expertImage from "../../../assets/expertImage.png";
import expertImage from "../../../assets/expertImage.png";
export const Container = styled(Box)(({ theme }) => ({
    fontFamily: "Darker Grotesque",
    background: theme.palette.background.paper,
    maxWidth: "100%",
    minHeight: "100vh",
}));

export const ImgContainer = styled(Box)(({ theme }) => ({
    backgroundImage: `url(${TimelineCover})`,
    maxWidth: "715px",
    height: "111px",
    borderRadius:'10px 10px 0px 0px',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
}));

export const ExpertImgContainer = styled(Box)(({ theme , url}) => ({
    backgroundImage: `url(${url ? url : expertImage})`,
    maxWidth: "132px",
    height: "132px",
    backgroundSize: 'cover',
    marginTop:'-6rem',
    marginLeft:'1.5rem',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderRadius:'100px'
}));