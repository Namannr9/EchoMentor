import {
  Box,
  Button,
  Card,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React from "react";
import FeaturesImg1 from "../../../assets/featureimage1.png";
import FeaturesImg2 from "../../../assets/featureimage2.png";
import FeaturesImg3 from "../../../assets/featureimage3.png";
import FeaturesImg4 from "../../../assets/featureimage4.png";
import FeaturesImg5 from "../../../assets/featureimage5.png";
import FeaturesImg6 from "../../../assets/featureimage6.png";
import {
  Container,
  CustomBigTypo,
  CustomBox,
  CustomHeading,
  CustomText,
} from "./Features.styles";


const Features = () => {
  const match1100 = useMediaQuery("(max-width: 1100px)");
  const match730 = useMediaQuery("(max-width: 730px)");
  const match500 = useMediaQuery("(max-width: 500px)");
  return (
    <Container>
      <Box padding={"4rem"}>
        <Typography
          fontSize={match730 ? "45px" : "72px"}
          fontWeight={"700"}
          align="center"
          letterSpacing={"-2%"}
        >
          Connect to an expert on{" "}
          <span
            style={{
              fontSize: match730 ? "45px" : "72px",
              fontWeight: "700",
              color: "#EB008B",
              letterSpacing: "-2%",
            }}
          >
            degpeg
          </span>
        </Typography>
        <CustomBox
          sx={{
            background: "linear-gradient(97.23deg, #EB008B 0%, #FF7CCA 100%)",
            padding: "2rem",
          }}
        >
          <Stack direction={match1100 ? "column" : "row"} alignItems={"center"}>
            <Stack direction={"row"} alignItems={"center"}>
              <CustomBigTypo
                color="#FF56BA"
                sx={{
                  marginLeft: match1100 ? "-5rem" : "1.3rem",

                  "@media (max-width:730px)": {
                    marginLeft: "-2.5rem",
                    fontSize: "140px",
                  },
                }}
              >
                1
              </CustomBigTypo>
              <Box
                component="img"
                sx={{
                  height: "387px",
                  width: "229px",
                  boxShadow: "none",
                  borderRadius: "20px",
                  marginLeft: match1100 ? "0" : "7rem",

                  "@media (max-width:730px)": {
                    height: "17rem",
                    width: "9rem",
                  },
                  // "@media (max-width:600px)": {
                  //   height: "20rem",
                  //   width: "20rem",
                  // },
                }}
                alt="Feature image"
                src={FeaturesImg1} // Replace this with your image URL
              ></Box>
            </Stack>

            <Box padding={match730 ? "2rem" : "7rem"}>
              <Stack justifyContent={"center"}>
                <CustomHeading
                  marginBottom={"2rem"}
                  sx={{
                    "@media (max-width:500px)": {
                      fontSize: "28px",
                      lineHeight: "38px",
                    },
                  }}
                >
                  Choose your Category
                </CustomHeading>
                <CustomText
                  sx={{
                    "@media (max-width:500px)": {
                      fontSize: "16px",
                      lineHeight: "26px",
                    },
                  }}
                >
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </CustomText>
              </Stack>
            </Box>
          </Stack>
        </CustomBox>

        <CustomBox
          sx={{
            background: "linear-gradient(97.23deg, #2A2A2A 0%, #5E5E5E 100%)",
            padding: "2rem",
          }}
        >
          <Stack direction={match1100 ? "column" : "row"} alignItems={"center"}>
            <Stack direction={"row"} alignItems={"center"}>
              <CustomBigTypo
                color="#505050"
                sx={{
                  //marginTop: "5rem",
                  marginLeft: match1100 ? "-6rem" : "-1.2rem",
                  "@media (max-width:730px)": {
                    marginLeft: "-2.7rem",
                    fontSize: "140px",
                  },
                }}
              >
                2
              </CustomBigTypo>
              <Box
                component="img"
                sx={{
                  height: "322px",
                  width: "591px",
                  boxShadow: "none",

                  //marginTop: "4rem",
                  marginLeft: match1100 ? "0" : "4rem",
                  // position: "absolute",
                  // top: "302px",
                  // left: "248px",
                  // "@media (max-width:1008px)": {
                  //   height: "387px",
                  //   width: "229px",
                  // },
                  "@media (max-width:1100px)": {
                    height: "14rem",
                    width: "26rem",
                  },
                  "@media (max-width:730px)": {
                    height: "9rem",
                    width: "12rem",
                  },
                  "@media (max-width:400px)": {
                    height: "6rem",
                    width: "8rem",
                  },
                }}
                alt="Feature image"
                src={FeaturesImg2}
              ></Box>
            </Stack>
            <Box padding={match730 ? "1rem" : "4rem"}>
              <Stack justifyContent={"center"}>
                <CustomHeading
                  marginBottom={"2rem"}
                  sx={{
                    "@media (max-width:500px)": {
                      fontSize: "28px",
                      lineHeight: "38px",
                    },
                  }}
                >
                  Choose your Expert
                </CustomHeading>
                <CustomText
                  sx={{
                    "@media (max-width:500px)": {
                      fontSize: "16px",
                      lineHeight: "26px",
                    },
                  }}
                >
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </CustomText>
              </Stack>
            </Box>
          </Stack>
        </CustomBox>
        <CustomBox
          sx={{
            background: "linear-gradient(97.23deg, #E1FF6B 0%, #F6FFD1 100%)",
            padding: "2rem",
          }}
        >
          <Stack direction={match1100 ? "column" : "row"} alignItems={"center"}>
            <Stack direction={"row"} alignItems={"center"}>
              <CustomBigTypo
                color="#F2FFBF"
                sx={{
                  marginTop: match1100 ? "3rem" : "0rem",
                  marginLeft: match1100 ? "-3rem" : "0rem",
                  "@media (max-width:730px)": {
                    marginLeft: "-3rem",
                    fontSize: "140px",
                  },
                }}
              >
                3
              </CustomBigTypo>
              <Box
                component="img"
                sx={{
                  height: "111px",
                  width: "551px",
                  marginTop: match1100 ? "3rem" : "0",
                  marginLeft: match1100 ? "3rem" : "5rem",
                  "@media (max-width:1100px)": {
                    height: "5rem",
                    width: "25rem",
                  },
                  "@media (max-width:730px)": {
                    height: "2.5rem",
                    width: "9rem",
                    marginLeft: "0rem",
                  },
                }}
                alt="Feature image"
                src={FeaturesImg3} // Replace this with your image URL
              ></Box>
            </Stack>
            <Box
              padding={match730 ? "1rem" : "2rem"}
              marginTop={match1100 ? "5rem" : "0rem"}
            >
              <Stack justifyContent={"center"}>
                <CustomHeading
                  sx={{
                    color: "#646464",
                    marginBottom: "2rem",
                    "@media (max-width:500px)": {
                      fontSize: "28px",
                      lineHeight: "38px",
                    },
                  }}
                >
                  Set up a Conversation
                </CustomHeading>
                <CustomText
                  sx={{
                    color: "#646464",
                    "@media (max-width:500px)": {
                      fontSize: "16px",
                      lineHeight: "26px",
                    },
                  }}
                >
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </CustomText>
              </Stack>
            </Box>
          </Stack>
        </CustomBox>
        <CustomBox
          sx={{
            background: "linear-gradient(97.23deg, #0085FF 0%, #6DB9FF 100%)",
            padding: "2rem",
          }}
        >
          <Stack direction={match1100 ? "column" : "row"} alignItems={"center"}>
            <Stack direction={"row"} alignItems={"center"}>
              <CustomBigTypo
                color="#3DA2FF"
                marginLeft={match1100 ? "-6rem" : "0rem"}
                sx={{
                  "@media (max-width:730px)": {
                    marginLeft: "-3rem",
                    fontSize: "140px",
                  },
                }}
              >
                4
              </CustomBigTypo>
              <Box
                component="img"
                sx={{
                  height: "22rem",
                  width: "37rem",
                  marginLeft: match1100 ? "0rem" : "5.5rem",

                  "@media (max-width:1008px)": {
                    height: "18rem",
                    width: "26rem",
                  },
                  "@media (max-width:730px)": {
                    height: "7rem",
                    width: "10rem",
                  },
                  "@media (max-width:450px)": {
                    height: "6rem",
                    width: "8rem",
                  },
                }}
                alt="Feature image"
                src={FeaturesImg4} // Replace this with your image URL
              ></Box>
            </Stack>
            <Box padding={match730 ? "1rem " : "2.5rem"}>
              <Stack justifyContent={"center"}>
                <CustomHeading
                  marginBottom={"2rem"}
                  sx={{
                    "@media (max-width:500px)": {
                      fontSize: "28px",
                      lineHeight: "38px",
                    },
                  }}
                >
                  Get your queries solved
                </CustomHeading>
                <CustomText
                  sx={{
                    "@media (max-width:500px)": {
                      fontSize: "16px",
                      lineHeight: "26px",
                    },
                  }}
                >
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </CustomText>
              </Stack>
            </Box>
          </Stack>
        </CustomBox>
        <CustomBox
          sx={{
            background: "linear-gradient(94.11deg, #FFB26B 0%, #FFDCBC 100%)",
            padding: "2rem",
          }}
        >
          <Stack direction={match1100 ? "column" : "row"} alignItems={"center"}>
            <Stack direction={"row"} alignItems={"center"}>
              <CustomBigTypo
                color="#FFCEA1"
                marginLeft={match1100 ? "-6rem" : "1rem"}
                sx={{
                  "@media (max-width:730px)": {
                    marginLeft: "-3rem",
                    fontSize: "130px",
                  },
                }}
              >
                5
              </CustomBigTypo>
              <Box
                component="img"
                sx={{
                  height: "245px",
                  width: "442px",
                  marginLeft: match1100 ? "0rem " : "7rem",
                  "@media (max-width:1100px)": {
                    height: "13rem",
                    width: "23rem",
                  },
                  "@media (max-width:730px)": {
                    height: "5rem",
                    width: "9rem",
                  },
                  "@media (max-width:450px)": {
                    height: "5rem",
                    width: "8rem",
                  },
                }}
                alt="Feature image"
                src={FeaturesImg5} // Replace this with your image URL
              ></Box>
            </Stack>
            <Box padding={match730 ? "1rem" : "6rem"}>
              <Stack justifyContent={"center"}>
                <CustomHeading
                  sx={{
                    color: "#2C2C2C",
                    marginBottom: "2rem",
                    "@media (max-width:500px)": {
                      fontSize: "28px",
                      lineHeight: "38px",
                    },
                  }}
                >
                  Leave Rating & Review
                </CustomHeading>
                <CustomText
                  sx={{
                    color: "#2C2C2C",
                    "@media (max-width:500px)": {
                      fontSize: "16px",
                      lineHeight: "26px",
                    },
                  }}
                >
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </CustomText>
              </Stack>
            </Box>
          </Stack>
        </CustomBox>

        <Box margin={"2rem"}>
          <Stack
            direction={match1100 ? "column" : "row"}
            justifyContent={"space-evenly"}
            alignItems={"center"}
            //flexWrap={"wrap"}
          >
            <Stack
              alignItems={"flex-start"}
              justifyContent={"center"}
              sx={{
                "@media (max-width:1100px)": {
                  alignItems: "center",
                },
              }}
            >
              <Typography
                variant="h3"
                fontWeight="700"
                letterSpacing={"-0.02em"}
                lineHeight={"50px"}
                maxWidth={"34rem"}
                align="left"
                gutterBottom
                sx={{
                  "@media (max-width:1008px)": {
                    fontSize: "2.5rem",
                    textAlign: "center",
                  },
                  "@media (max-width:600px)": {
                    fontSize: "2.5rem",
                    textAlign: "center",
                  },
                }}
              >
                Want to Connect to an Expert?{" "}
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
                    background: "#FFFFF",
                    color: "#4E4E4E",
                    padding: "5px",
                    fontSize: "15px",
                    border: "1px solid #4E4E4E",
                    borderRadius: "10px",
                    boxShadow: "none",
                  }}
                >
                  500+ experts
                </Card>
                <Card
                  sx={{
                    marginLeft: "10px",
                    background: "#FFFFF",
                    color: "#4E4E4E",
                    padding: "5px",
                    fontSize: "15px",
                    border: "1px solid #4E4E4E",
                    borderRadius: "10px",
                    boxShadow: "none",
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
                    padding: "5px 55px 5px 55px",
                    color: "white",
                    background: "#EB008B",
                    fontSize: "18px",
                    borderRadius: "50px",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#DA337D",
                      color: "white",
                    },
                    "@media (max-width:730px)": {
                      fontSize: "14px",
                    },
                  }}
                >
                  Search for Experts
                </Button>
              </Stack>
            </Stack>
            <Stack>
              <Box
                component="img"
                sx={{
                  height: "14rem",
                  width: "40rem",
                  "@media (max-width:1100px)": {
                    height: "12rem",
                    width: "32rem",
                  },
                  "@media (max-width:730px)": {
                    height: "7rem",
                    width: "19rem",
                  },
                }}
                alt="Home image"
                src={FeaturesImg6} // Replace this with your image URL
              ></Box>
            </Stack>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};

export default Features;
