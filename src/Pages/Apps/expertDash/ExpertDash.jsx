import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { Box, Button, Stack, Typography, useMediaQuery } from "@mui/material";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReviewCard from "../../../components/Cards/ReviewCard";
import { Container, ExpertImgContainer, ImgContainer } from "./ExpertDash.styles";
import RatingBadge from "../../../components/rating-badge/Badge";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import Loader from "../../../components/Loader/Loader";
import { verifyToken } from "../../../stores/slices/authSlice";
import { getExpert } from "../../../stores/slices/expertsSlice";
// import { user } from "../../../Api/apiConfigs";

const ExpertDash = () => {
  const match1300 = useMediaQuery("(max-width: 1300px)");
  const match540 = useMediaQuery("(max-width: 540px)");
  const match740 = useMediaQuery("(max-width: 740px)");
  const match390 = useMediaQuery("(max-width: 390px)");
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const expertDetail = useSelector((state) => state.expert.expertDetail);
  const expertDetailLoading = useSelector((state) => state.expert.expertDetailLoading);
  const expertDetailError = useSelector((state) => state.expert.expertDetailError);
  

  useEffect(() => {
    dispatch(verifyToken());
  }, []);

  useEffect(() => {    
      console.log("calling api");
      dispatch(getExpert({}));
      console.log("API called");
  }, []);

  if (expertDetailLoading) {
    return <Loader />;
  }

  if (expertDetailError) {
    return <div>Error: {expertDetailError}</div>;
  }

  const handleEditProfile = () => {
    navigate("/editExpert",{state : {expert :obj}});
  };
  // console.log(expertDetail?.data?.info)
  const obj=expertDetail?.data?.info;
  // console.log(obj)
  return (
    <Container>
      <Box sx={{ padding: 0.5 }}>
        <Typography
          sx={{
            fontSize: "40px",
            fontWeight: "700",
            textAlign: "center",
          }}
        >
          Expert Dashboard
        </Typography>
      </Box>
      <Stack direction={"row"} justifyContent={"center"} flexWrap={"wrap"}>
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
              width: "18rem",
            },
          }}
        >
          <Box sx={{ width: "100%", position: "relative" }}>
            <ImgContainer />
            <Box>
            <ExpertImgContainer url={obj?.profileUrl}>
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
            <Box padding={"1rem"}>
              <Box>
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
                      {obj?.name || "Not Specified"}
                    </Typography>
                    <Typography
                      fontWeight="900"
                      fontSize="16px"
                      color="#595959"
                      lineHeight={"21.7px"}
                    >
                      {obj?.category.join(", ") || "Not Specified"}
                    </Typography>
                    <Typography
                      fontWeight="500"
                      fontSize="14px"
                      color="#595959"
                      lineHeight={"18.98px"}
                    >
                      Exp. {obj?.experience || 0} Years |{" "}
                      {obj?.language?.join(", ") || "Any language"}
                    </Typography>
                  </Stack>
                  <Box
                    sx={{
                      width: match540 ? "max-content" : "23.563rem",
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
                          ₹{obj?.rate || "N/A"}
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
                      <Button
                        onClick={handleEditProfile}
                        sx={{
                          backgroundColor: "#EB008B",
                          color: "#ffffff",
                          fontSize: "15px",
                          fontWeight: "700",
                          "&:hover": {
                            backgroundColor: "#DB008D",
                          },
                        }}
                      >
                        Edit Profile
                      </Button>
                    </Stack>
                  </Box>
                </Stack>
              </Box>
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
                  {obj?.about ||
                    `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco
                    laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                    irure dolor in reprehenderit in voluptate velit esse cillum
                    dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                    cupidatat non proident, sunt in culpa qui officia deserunt
                    mollit anim id est laborum`}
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
        </Box>
      </Stack>
    </Container>
  );
};

export default ExpertDash;