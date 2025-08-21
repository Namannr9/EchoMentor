import {
  Box,
  Button,
  Card,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React from "react";
import Home1 from "../../../assets/home1.png";

import Polygon from "../../../assets/Polygon.png";
import BlogHome from "../../../components/Cards/BlogHomeCard";
import FindAnExpert from "../../../components/Cards/FindExpertCard";
import PeopleCard from "../../../components/Cards/PeopleCard";
import { Container, CustomTypography } from "./Home.styles";

const Home = () => {
  const match1170 = useMediaQuery("(max-width: 1170px)");
  return (
    <Container>
      <Box
        maxWidth={"100%"}
        // height={"100vh"}
        display={"flex"}
        flexDirection={"column"}
        justifyContent={"center"}
        padding={"1rem"}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-evenly"}
          flexWrap={"wrap"}
          backgroundColor={"#FFEBF7"}
          borderRadius={"30px"}
          height={"inherit"}
          padding={'2rem'}
          sx={{
            "@media (max-width:1008px)": {
              gap: "2rem",
            },
          }}
        >
          <Stack
            alignItems={"flex-start"}
            justifyContent={"center"}
            sx={{
              "@media (max-width:1008px)": {
                alignItems: "center",
              },
              // "@media (max-width:838px)": {
              //   marginTop: "40px",
              // },
            }}
          >
            <Typography
              variant="h2"
              fontWeight="700"
              letterSpacing={"-2px"}
              lineHeight={"0.65"}
              maxWidth={"30rem"}
              gutterBottom
              sx={{
                "@media (max-width:1008px)": {
                  fontSize: "2rem",
                  pxtextAlign: "center",
                  marginTop: "30px",
                },
                "@media (max-width:600px)": {
                  fontSize: "2rem",
                  textAlign: "center",
                  marginTop: "35px",
                },
              }}
            >
              Connect with Experts Anytime, Anywhere.
            </Typography>
            <Stack
              display={"flex"}
              flexDirection={"row"}
              alignContent={"center"}
              justifyContent={"space-evenly"}
              marginTop={"30px"}
            >
              <Card
                sx={{
                  marginRight: "10px",
                  background: "#4E4E4E",
                  color: "#FFFFFF",
                  padding: "5px",
                  fontSize: "15px",
                }}
              >
                500+ experts
              </Card>
              <Card
                sx={{
                  background: "#4E4E4E",
                  color: "#FFFFFF",
                  marginLeft: "10px",
                  padding: "5px",
                  fontSize: "15px",
                }}
              >
                40+ domains
              </Card>
            </Stack>
            <Stack
              display={"flex"}
              flexDirection={"row"}
              alignContent={"center"}
              justifyContent={"center"}
            >
              <Button
                sx={{
                  marginTop: "40px",
                  padding: "5px 25px 5px 25px",
                  color: "white",
                  background: "#EB008B",
                  fontSize: "18px",
                  borderRadius: "50px",
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#DA337D",
                    color: "white",
                  },
                  "@media (max-width:1008px)": {
                    marginTop: "10px",
                  },
                }}
              >
                Search for Experts
              </Button>
            </Stack>
          </Stack>
          <Stack alignItems={"center"} justifyContent={"center"}>
            <Box
              width={"691px"}
              sx={{
                width: "fit-content",
              }}
            >
              <CustomTypography
                sx={{
                  color: "transparent",
                  WebkitTextStroke: "2px #EB008B",
                }}
              >
                Deg
                <span
                  style={{
                    WebkitTextStroke: "0px #EB008B",
                    color: "#EB008B",
                    letterSpacing: "-2%",
                  }}
                >
                  Peg
                </span>
              </CustomTypography>
              <CustomTypography
                sx={{
                  color: "#202456",
                  WebkitTextStroke: "0px #EB008B",
                }}
              >
                Deg
                <span
                  style={{
                    WebkitTextStroke: "2px #202456",
                    color: "transparent",
                    letterSpacing: "-2%",
                  }}
                >
                  Peg
                </span>
              </CustomTypography>
              <CustomTypography
                sx={{
                  color: "transparent",
                  WebkitTextStroke: "2px #FFCD4E",
                  marginBottom: "20px",
                }}
              >
                D
                <span
                  style={{
                    WebkitTextStroke: "0px #FFCD4E",
                    color: "#FFCD4E",
                    letterSpacing: "-2%",
                  }}
                >
                  egPe
                </span>
                g
              </CustomTypography>
            </Box>
            <Box
              component="img"
              sx={{
                height: "33rem",
                width: "33rem",
                borderRadius: "8px",
                boxShadow: "none",
                // display:'none',
                position: "absolute",
                "@media (max-width:1008px)": {
                  height: "25rem",
                  width: "25rem",
                },
                "@media (max-width:600px)": {
                  height: "15rem",
                  width: "15rem",
                },
                "@media (max-width:370px)": {
                  height: "12rem",
                  width: "12rem",
                },
              }}
              alt="Home image"
              src={Home1} // Replace this with your image URL
            ></Box>
          </Stack>
        </Stack>
      </Box>
      <Stack
        sx={{
          background: "#3B0086",
          padding: "2rem",
          alignItems: "center",
          justifyContent: "center",
          height:'100vh'
        }}
      >
        {/* {match1170 ? <ProcessFlow /> : <GridComponent />} */}
        <Box
          width={"300px"}
          backgroundColor={"#562397"}
          minHeight={"240px"}
          borderRadius={"30px"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Box
            component="img"
            sx={{
              height: "110px",
              width: "110px",
              borderRadius: "8px",
              boxShadow: "none",
            }}
            alt="Play Button"
            src={Polygon}
          ></Box>
        </Box>
      </Stack>
      <Box padding={"1rem"}>
        <Box
          minHeight={"593px"}
          backgroundColor={"#FFEEF8"}
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          borderRadius={"30px"}
        >
          <FindAnExpert />
        </Box>
      </Box>
      <Box padding={'1rem'} >
        <Box
          sx={{
            background: "linear-gradient(180deg, #2A2A2A 0%, #434343 100%)",
            height: "inherit",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "2rem",
            borderRadius: "30px",
            padding: "3rem",
          }}
        >
          <Typography
            gutterBottom
            sx={{
              fontSize: "72px",
              fontWeight: "700",
              color: "#FFFFFF",
              lineHeight: "50px",
              textAlign: "center",
              letterSpacing: "-0.02em",
            }}
          >
            Blog
          </Typography>
          <Stack
            direction={"row"}
            gap={"2rem"}
            justifyContent={"center"}
            flexWrap={"wrap"}
          >
            <BlogHome />
            <BlogHome />
            <BlogHome />
          </Stack>
        </Box>
      </Box>
      <Box maxWidth={"100%"}>
        <Box
          sx={{
            background: "#FFDAF0",
          }}
        >
          <Typography
            variant="h2"
            fontWeight={"700"}
            textAlign={"center"}
            color={"#373737"}
          >
            People love us
          </Typography>
          <Stack
            direction={"row"}
            alignItems={"center"}
            justifyContent={"center"}
            width={"inherit"}
            padding={"20"}
            flexWrap={"wrap"}
          >
            <PeopleCard />
            <PeopleCard />
            <PeopleCard />
          </Stack>
        </Box>
        <Box height={"422px"}>
          <Stack
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
            height={"inherit"}
            gap={"4rem"}
            flexWrap={"wrap"}
            sx={{
              "@media (max-width:600px)": {
                gap: "2rem",
                alignContent: "center",
              },
            }}
          >
            <Typography
              sx={{
                fontSize: "84px",
                fontWeight: "700",
                lineHeight: "50px",
                letterSpacing: "-0.02em",
                textAlign: "right",
                width: "414px",
                "@media (max-width:600px)": {
                  fontSize: "50px",
                  lineHeight: "40px",
                  textAlign: "center",
                },
              }}
            >
              Need more assistance?
            </Typography>
            <Button
              sx={{
                fontSize: "36px",
                fontWeight: "700",
                lineHeight: "48.82px",
                letterSpacing: "-0.02em",
                textAlign: "center",
                color: "#FFFFFF",
                textTransform: "none",
                backgroundColor: "#585858",
                padding: "5px 45px 10px 45px",
                borderRadius: "50px",
                marginTop: "20px",
                "@media (max-width:600px)": {
                  fontSize: "20px",
                  lineHeight: "20px",
                },
              }}
            >
              Reach Out to Us
            </Button>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};
export default Home;

{
  /* <Stack
direction={"row"}
justifyContent={"center"}
gap={"2rem"}
sx={{
  "@media (max-width:1146px)": {
    flexWrap: "wrap",
  },
}}
>
<Card
  sx={{
    display: "flex",
    alignItems: "flex-end",
    width: "55.5rem",
    minHeight: "fit-content",
    borderRadius: "25px",
    backgroundColor: "#2A2A2A",
    fontWeight: "700",
    fontSize: "32px",
    marginRight: "0.75rem",
    marginLeft: "0.75rem",
    padding: "1rem 1.6rem",
  }}
>
  <Stack
    direction={"row"}
    alignItems={"center"}
    justifyContent={"flex-start"}
    width={"inherit"}
    flexWrap={"nowrap"}
  >
    <CardContent>
      <Box
        component="img"
        sx={{
          maxHeight: "275px",
          maxWidth: "275px",
          borderRadius: "8px",
          "@media (max-width:483px)": {
            height: "144px",
          },
        }}
        alt="SVG Logo"
        src={HomeExpert}
      ></Box>
      <Typography
        variant="h5"
        fontSize={"50px"}
        fontWeight={"700"}
        color={"#D8D8D8"}
        gutterBottom
        sx={{
          "@media (max-width:483px)": {
            fontSize: "35px",
          },
        }}
      >
        Find an Expert
      </Typography>
    </CardContent>
  </Stack>
  <Stack height={"9rem"} justifyContent={"center"}>
    <Button
      sx={{
        width: "7rem",
        background: "#4E4E4E",
        borderRadius: "40px",
        height: "2.5rem",
        color: "white",
        fontSize: "17px",
        textTransform: "none",
      }}
    >
      Search
    </Button>
  </Stack>
</Card>
<Card
  sx={{
    width: "28.875rem",
    borderRadius: "25px",
    backgroundColor: "#EB008B",
    display: "flex",
    alignItems: "flex-end",
    marginRight: "0.75rem",
    marginLeft: "0.75rem",
    padding: "1rem 1.6rem",
  }}
>
  <Stack
    alignItems={"center"}
    justifyContent={"center"}
    width={"inherit"}
  >
    <Box
      component="img"
      sx={{
        maxHeight: "296px",
        maxWidth: "296px",
        borderRadius: "8px",
        "@media (max-width:483px)": {
          height: "144px",
        },
      }}
      alt="SVG Logo"
      src={HomeExpert1}
    ></Box>
    <Stack direction={"row"} alignItems={"center"}>
      <CardContent>
        <Typography
          variant="h5"
          fontSize={"50px"}
          fontWeight={"700"}
          color={"#FFC7E8"}
          gutterBottom
          maxWidth={"20rem"}
          lineHeight={"1.25"}
          sx={{
            "@media (max-width:483px)": {
              fontSize: "35px",
            },
          }}
        >
          Become an Expert
        </Typography>
      </CardContent>
      <Button
        sx={{
          width: "7rem",
          background: "#FF38AE",
          borderRadius: "40px",
          height: "2.5rem",
          color: "white",
          fontSize: "17px",
          textTransform: "none",
        }}
      >
        Apply
      </Button>
    </Stack>
  </Stack>
</Card>
</Stack> */
}
