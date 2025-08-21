import { Box, Stack, Button, Typography, useMediaQuery } from "@mui/material";
import {
  Container,
  ImgContainer,
  ExpertImgContainer,
} from "./ExpertDetail.styles";
import Header from "../../../components/header/Header";
import Footer from "../../../components/footer/Footer";
import ReviewCard from "../../../components/Cards/ReviewCard";
import VideoCallRoundedIcon from "@mui/icons-material/VideoCallRounded";
import AddIcCallRoundedIcon from "@mui/icons-material/AddIcCallRounded";
import ChatIcon from "@mui/icons-material/Chat";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ExpertCard from "../../../components/Cards/ExpertCard";
import RatingBadge from "../../../components/rating-badge/Badge";
import ActionButton from "../../../components/button/ActionButton";
import ExpertFilterCard from "../../../components/Cards/ExpertFilterCard";
import ExpertProfileCard from "../../../components/Cards/expertProfileCard";
import { getExperts } from "../../../stores/slices/expertsSlice";
import Loader from "../../../components/Loader/Loader";
import { useLocation, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
const ExpertDetail = () => {
  const match1300 = useMediaQuery("(max-width: 1300px)");
  const match540= useMediaQuery("(max-width: 540px)");
  const match740 = useMediaQuery("(max-width: 740px)");
  const match390 = useMediaQuery("(max-width: 390px)");

  const { id } = useParams();
  const location = useLocation();
  const expert = location.state?.expert;
  const dispatch = useDispatch();
  const expertState = useSelector((state) => state.expert);
  const { res, loading } = expertState;
  

     useEffect(() => {
         dispatch(getExperts({ categories: expert.category, pg: 1 , lt: 4}));
     }, [expert.category]);


  if (loading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  return (
    <Container>
      {/* <Header /> */}
      <Stack
        direction={"row"}
        margin={"1rem"}
        gap={2}
        justifyContent={"center"}
        flexWrap={"wrap"}
      >
        {" "}
        {/*main stack*/}
        <Box
          sx={{
            width: "45rem",
            minHeight: "50.688rem",
            backgroundColor: "#FFF8FC",
            borderRadius: "20px",
            position: "relative",
            padding: match540 ? "1rem" : "2rem",
            margin: "1rem",
            "@media (max-width:390px)": {
              // height: "20rem",
              width: "18rem",
            },
          }}
        >
          <Box
            sx={{
              width: "100%",
              height: "",
              position: "relative",
            }}
          >
            <ImgContainer />
            <Box>
              <ExpertImgContainer url={expert.profileUrl}>
                <RatingBadge
                  title={"4.5"}
                  style={{
                    position: "absolute",
                    top: "0",
                    right: 0,
                  }}
                />
              </ExpertImgContainer>
            </Box>
            {/* <Box>  the box in which we fill the detail    */}
            <Box padding={"1rem"}>
              <Box>
                {/*name box */}
                <Stack
                  direction={match740 ? "column" : "row"}
                  justifyContent={"space-between"}
                  // flexWrap={"wrap"}
                >
                  <Stack>
                    <Typography
                      maxWidth={"fit-content"}
                      fontWeight="700"
                      fontSize="24px"
                      color="#383838"
                      lineHeight={"32.54px"}
                    >
                      {expert.name}
                    </Typography>
                    <Typography
                      fontWeight="900"
                      fontSize="16px"
                      color="#595959"
                      lineHeight={"21.7px"}
                    >
                      {expert?.category.join(", ") || "Not Specified"}
                    </Typography>
                    <Typography
                      fontWeight="500"
                      fontSize="14px"
                      color="#595959"
                      lineHeight={"18.98px"}
                    >
                      Exp. {expert.experience ? expert.experience : 0} Years |{" "}
                      {expert.language && expert.language.length > 0
                        ? expert.language.join(", ")
                        : "Any language"}
                    </Typography>
                  </Stack>
                  <Box
                    sx={{
                      width: match540 ? "max-content" : "23.563rem",
                      //height: match390 ? "3.75rem" : "4.75rem",
                      maxHeight: "4.75rem",
                      borderRadius: "10px",
                      display: "flex",
                      justifyContent: "center",
                      backgroundColor: "#FFFFFF",
                      padding: "0.3rem",
                      marginTop: match740 ? "1.2rem" : "-2.5rem",
                      paddingLeft: "1rem",
                    }}
                  >
                    <Stack direction={"row"} spacing={2} alignItems={"center"}>
                      <Stack direction={"row"}>
                        <Typography
                          fontWeight="900"
                          fontSize="16px"
                          color="#595959"
                          lineHeight={"21.7px"}
                        >
                          ₹20
                        </Typography>
                        <Typography
                          fontWeight="400"
                          fontSize="16px"
                          color="#595959"
                          lineHeight={"21.7px"}
                        >
                          /min
                        </Typography>
                      </Stack>
                      <ActionButton variant={"video"} />
                      <ActionButton variant={"audio"} />
                      <ActionButton variant={"msg"} />
                    </Stack>
                  </Box>
                </Stack>
              </Box>
              {/*name box*/}
              <Box marginTop={"2rem"}>
                <Typography
                  fontWeight="600"
                  fontSize="16px"
                  color="#393939"
                  lineHeight={"21.7px"}
                >
                  About
                </Typography>
                <Typography
                  fontWeight="500"
                  fontSize="14px"
                  color="#595959"
                  lineHeight={"18.98px"}
                >
                  {expert.about
                    ? expert.about
                    : `Lorem ipsum dolor sit amet, consectetur adipiscing 
                  elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                  cupidatat non proident, sunt in culpa qui officia deserunt
                  mollit anim id est laborum `}
                </Typography>
              </Box>
              <Box marginTop={"2rem"}>
                <Typography
                  fontWeight="600"
                  fontSize="16px"
                  color="#393939"
                  lineHeight={"21.7px"}
                  marginBottom={"1rem"}
                >
                  Reviews
                </Typography>
                <Stack
                  direction={match740 ? "column" : "row"}
                  spacing={2}
                  // flexWrap={"wrap"}
                  justifyContent={"center"}
                >
                  <ReviewCard />
                  <ReviewCard />
                </Stack>
              </Box>
              <Stack direction={"row"} justifyContent={"flex-end"}>
                <Button
                  sx={{
                    color: "#565656",
                    border: "hidden",
                    height: "40px",
                    alignItems: "flex-end",
                    "&:hover": {
                      backgroundColor: "#FFF8FC",
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight={"700"}
                    color={"#565656"}
                    paddingLeft={"5px"}
                    textTransform={"none"}
                    fontSize={"18px"}
                  >
                    View All
                  </Typography>
                  <NavigateNextIcon />
                </Button>
              </Stack>
            </Box>
          </Box>
          {/*inner box*/}
        </Box>{" "}
        {/*outer box*/}
        <Box
          sx={{
            maxWidth: (match1300 && "100%") || "360px",
            //maxHeight: "811px",
            backgroundColor: "#FFF8FC",
            borderRadius: "20px",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            flexDirection: "column",
            marginTop: "1rem",
            marginBottom: "1rem",
          }}
        >
          <Typography
            fontWeight="700"
            fontSize="28px"
            color="#383838"
            lineHeight={"37.97px"}
            marginLeft={"3rem"}
            marginTop={"1rem"}
          >
            Similar Profiles
          </Typography>
          <Stack
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
            flexWrap={"wrap"}
          >
            {res &&
              res.data &&
              res.data.experts &&
              res.data.experts.map((ex) => (
                <ExpertCard key={ex._id} obj={ex} />
              ))}
          </Stack>
        </Box>
      </Stack>{" "}
      {/*main stack*/}
      {/* <Footer /> */}
    </Container>
  );
};

export default ExpertDetail;
