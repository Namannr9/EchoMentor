import React, { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { styled } from "@mui/system";
import ExpertCardhome from "../../assets/expertCardhome.png";
import CallHomeImg from "../../assets/callHome.png";
import ChatHome from "../../assets/homeChat.png";
import RatingHomeImg from "../../assets/ratingHome.png";
import LogoHome from "../../assets/logohome5.png";

const CustomPaper = styled(Paper)(({ theme }) => ({
  borderRadius: "20px",
  backgroundColor: "#eb008b",
  padding: theme.spacing(2),
  textAlign: "center",
  color: "#fff",
  fontWeight: 500,
  fontSize: "20px",
  // position: "absolute",
}));

const CustomBox = styled(Box)(({ theme }) => ({
  borderRadius: "15px",
  backgroundColor: "#ff64c0",
  height: "112px",
  width: "237px",
}));

const IconCircle = styled(Box)(({ theme }) => ({
  backgroundColor: "#fff",
  borderRadius: "50%",
  width: "25px",
  height: "25px",
  alignSelf: "center",
  marginTop: theme.spacing(5),
  zIndex: 1
}));

const SvgDashedLine = ({
  startX,
  startY,
  endX,
  endY,
  strokeWidth = 2,
  strokeColor = "white",
  dashArray = "5,5",
}) => {
  return (
    <svg
      height="100%"
      width="100%"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 0
      }}
    >
      <line
        x1={`${startX}%`}
        y1={`${startY}%`}
        x2={`${endX}%`}
        y2={`${endY}%`}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeDasharray={dashArray}
      />
    </svg>
  );
};

function GridComponent() {
  const match1100 = useMediaQuery("(max-width: 1100px)");
  const match940 = useMediaQuery("(max-width: 940px)");
  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        variant="h2"
        fontWeight={"700"}
        color="#ff55b9"
        align="center"
        padding={"3rem"}
      >
        How degpeg works?
      </Typography>
      <Box
        maxWidth="100%"
        minHeight="35rem"
        display="flex"
        flexDirection="column"
        position={"relative"}
      >
        <SvgDashedLine startX={12} startY={72} endX={37} endY={32} />
        <SvgDashedLine startX={37} startY={32} endX={62} endY={72} />
        <SvgDashedLine startX={62} startY={72} endX={88} endY={29} />
        <Grid minHeight={"inherit"} container>
          <Grid
            item
            xs={12}
            md={3}
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"center"}
          >
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <CustomPaper>
                <Box
                  component="img"
                  sx={{
                    minHeight: "5rem",
                    maxWidth: "10rem",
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
              <IconCircle sx={{ position: "relative" }}>
                <Box
                  component="img"
                  sx={{
                    maxHeight: "21px",
                    maxWidth: "21px",
                    borderRadius: "50%",
                    margin: "2px",
                  }}
                  alt="SVG Logo"
                  src={LogoHome}
                ></Box>
              </IconCircle>
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            md={3}
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"center"}
          >
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              // position={"relative"}
            >
              {/* <hr
                style={{
                  transform: `rotate(-149deg)`,
                  width: "126%",
                  border: "1px dashed white",
                  position: "sticky",
                  top: "54%",
                  left: "36%",
                }}
              /> */}
              <IconCircle style={{ marginBottom: "30px" }}>
                <Box
                  component="img"
                  sx={{
                    maxHeight: "21px",
                    maxWidth: "21px",
                    borderRadius: "50%",
                    margin: "2px",
                  }}
                  alt="SVG Logo"
                  src={LogoHome}
                ></Box>
              </IconCircle>
              <hr
                style={{
                  transform: "rotate(90deg)",
                  width: "6rem",
                  border: "1px dashed white",
                  marginBottom: "3rem",
                }}
              />
              <CustomPaper sx={{ background: "#FFFFFF" }}>
                <Box mt={8} marginTop={"0px"}>
                  <Typography
                    variant="h6"
                    marginBottom="0.8rem"
                    color={"#000000"}
                  >
                    Book a Session
                  </Typography>
                  <CustomBox
                    sx={{
                      background: "#FFDAF0",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      maxHeight: "5rem",
                      maxWidth: "12rem",
                    }}
                  >
                    <Box
                      component="img"
                      sx={{
                        maxHeight: "5rem",
                        maxWidth: "10rem",
                        borderRadius: "8px",
                      }}
                      alt="SVG Logo"
                      src={CallHomeImg}
                    ></Box>
                  </CustomBox>
                </Box>
              </CustomPaper>
              {match1100 && (
                <hr
                  style={{
                    transform: "rotate(90deg)",
                    width: "4rem",
                    border: "1px dashed white",
                    marginTop: "2rem",
                  }}
                />
              )}
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            md={3}
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"center"}
          >
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              position={"relative"}
            >
              <CustomPaper>
                <Box
                  component="img"
                  sx={{
                    maxHeight: "5rem",
                    maxWidth: "10rem",
                    borderRadius: "8px",
                  }}
                  alt="SVG Logo"
                  src={ChatHome}
                ></Box>
                <Typography variant="h6" maxWidth={"10rem"} lineHeight={1}>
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
              <IconCircle>
                <Box
                  component="img"
                  sx={{
                    maxHeight: "21px",
                    maxWidth: "21px",
                    borderRadius: "50%",
                    margin: "2px",
                  }}
                  alt="SVG Logo"
                  src={LogoHome}
                ></Box>
              </IconCircle>
              {/* <hr
                style={{
                  transform: !match940 ? "rotate(140deg)" : "rotate(132deg)",
                  width: !match940 ? "126%" : "134%",
                  border: "1px dashed white",
                  position: "absolute",
                  top: !match940 ? "57%" : "54%",
                  left: "36%",
                }}
              /> */}
              {/* <hr
                style={{
                  transform: match1100 ? "rotate(149deg)" : "rotate(141deg)",
                  width: "115%",
                  border: "1px dashed white",
                  position: "absolute",
                  top: "54%",
                  left: "42%",
                }}
              /> */}
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            md={3}
            display={"flex"}
            flexDirection={"column"}
            justifyContent={"center"}
          >
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <IconCircle style={{ marginBottom: "30px" }}>
                <Box
                  component="img"
                  sx={{
                    maxHeight: "21px",
                    maxWidth: "21px",
                    borderRadius: "50%",
                    margin: "2px",
                  }}
                  alt="SVG Logo"
                  src={LogoHome}
                ></Box>
              </IconCircle>

              <hr
                style={{
                  transform: "rotate(90deg)",
                  width: "6rem",
                  border: "1px dashed white",
                  marginBottom: "3rem",
                }}
              />
              <CustomPaper
                sx={{
                  background: "#FFFFFF",
                }}
              >
                <Box mt={8} marginTop={"0px"}>
                  <Typography
                    variant="h6"
                    marginBottom="0.8rem"
                    color={"#000000"}
                  >
                    Rate & Review
                  </Typography>
                  <CustomBox
                    sx={{
                      background: "#FFDAF0",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      maxWidth: "12rem",
                      minHeight: "5rem",
                    }}
                  >
                    <Box
                      component="img"
                      sx={{
                        maxHeight: "5rem",
                        maxWidth: "10rem",
                        borderRadius: "8px",
                      }}
                      alt="SVG Logo"
                      src={RatingHomeImg}
                    ></Box>
                  </CustomBox>
                </Box>
              </CustomPaper>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default GridComponent;
