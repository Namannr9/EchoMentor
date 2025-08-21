import { Container, Box, Typography, Grid, Paper, Stack, ratingClasses } from "@mui/material";
import { styled } from "@mui/system";

import ExpertCardhome from "../../assets/expertCardhome.png";
import ChatHome from "../../assets/homeChat.png";
import CallHomeImg from "../../assets/callHome.png";
import RatingHomeImg from "../../assets/ratingHome.png";

const CustomPaper = styled(Paper)(({ theme }) => ({
  borderRadius: "20px",
  backgroundColor: "#eb008b",
  padding: theme.spacing(2),
  textAlign: "center",
  color: "#fff",
  fontWeight: 500,
  fontSize: "24px",
  width: "12rem",
  // position: "absolute",
}));

const CustomBox = styled(Box)(({ theme }) => ({
  borderRadius: "15px",
  backgroundColor: "#ff64c0",
  height: "5rem",
}));

const IconCircle = styled(Box)(({ theme }) => ({
  backgroundColor: "#fff",
  borderRadius: "50%",
  width: "25px",
  height: "25px",
  alignSelf: "center",
  marginTop: theme.spacing(5),
}));

const ProcessFlow = () => {
  return (
    <Container maxWidth="lg">
      <Typography variant="h2" color="#ff55b9" align="center" gutterBottom>
        How degpeg works?
      </Typography>
      <Box
        maxWidth="100%"
        minHeight="80vh"
        display="flex"
        flexDirection="column"
        position={"relative"}
      >
        <Stack
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          style={{ marginBottom: "3rem" }}
        >
          <CustomPaper>
            <Box
              component="img"
              sx={{
                maxHeight: "112px",
                maxWidth: "160px",
                borderRadius: "8px",
              }}
              alt="SVG Logo"
              src={ExpertCardhome}
            ></Box>
            <Typography variant="h6">Search for an Expert</Typography>
          </CustomPaper>
          <hr
            style={{
              transform: "rotate(90deg)",
              width: "6rem",
              border: "1px dashed white",
              marginTop: "3rem",
            }}
          />
        </Stack>
        <Stack
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          style={{ marginBottom: "3rem" }}
        >
          <CustomPaper sx={{ background: "#FFFFFF" }}>
            <CustomBox
              sx={{
                background: "#FFDAF0",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box
                component="img"
                sx={{
                  maxHeight: "49px",
                  maxWidth: "144px",
                  borderRadius: "8px",
                }}
                alt="SVG Logo"
                src={CallHomeImg}
              ></Box>
            </CustomBox>
            <Typography variant="h6" color={"#000000"}>
              Book a Session
            </Typography>
          </CustomPaper>
          <hr
            style={{
              transform: "rotate(90deg)",
              width: "6rem",
              border: "1px dashed white",
              marginTop: "3rem",
            }}
          />
        </Stack>
        <Stack
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          style={{ marginBottom: "3rem" }}
        >
          <CustomPaper>
            <Box
              component="img"
              sx={{
                maxHeight: "112px",
                maxWidth: "160px",
                borderRadius: "8px",
              }}
              alt="SVG Logo"
              src={ChatHome}
            ></Box>
            <Typography variant="h6" marginTop="18px" lineHeight={"1"}>
              Connect and Resolve Your Query
            </Typography>
          </CustomPaper>
          <hr
            style={{
              transform: "rotate(90deg)",
              width: "6rem",
              border: "1px dashed white",
              marginTop: "3rem",
            }}
          />
        </Stack>
        <Stack
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          style={{ marginBottom: "3rem" }}
        >
          <CustomPaper sx={{background:'#FFFFFF'}}>
            <CustomBox
              sx={{
                background: "#FFDAF0",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box
                component="img"
                sx={{
                  maxHeight: "70px",
                  maxWidth: "164px",
                  borderRadius: "8px",
                }}
                alt="SVG Logo"
                src={RatingHomeImg}
              ></Box>
            </CustomBox>
            <Typography variant="h6" color={'#000000'}>Rate & Review</Typography>
          </CustomPaper>
        </Stack>
      </Box>
    </Container>
  );
};

export default ProcessFlow;
