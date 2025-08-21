import { Box, styled } from "@mui/material";
import degpegWallet from "../../../assets/degpegWallet.png";
export const Container = styled(Box)(({ theme }) => ({
    background: theme.palette.background.paper,
    maxWidth: "100%",
    minHeight: "100vh",
}));

export const ImgContainer = styled(Box)(({ theme }) => ({
    backgroundImage: `url(${degpegWallet})`,
    width: "25rem",
    height: "25rem",
    marginBottom: '-2rem',
    //borderRadius: "1rem",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
}));

