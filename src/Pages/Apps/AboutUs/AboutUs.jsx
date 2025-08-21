import { Box, Stack, Typography, useMediaQuery } from "@mui/material";
import Button from "@mui/material/Button";
import React from "react";
import { Container, ImgContainer, MessageImg, MyInput } from "./AboutUs.styles";

const AboutUs = () => {
  const match900 = useMediaQuery("(max-width: 900px)");
  const match500 = useMediaQuery("(max-width: 500px)");
  const match630 = useMediaQuery("(max-width: 630px)");
  return (
    <Container>
      <Stack
        direction={"column"}
        position={"relative"}
        justifyContent={"center"}
        alignItems={"center"}
        // padding={match630 ? "0rem 0rem 40rem 0rem" : "0rem 0rem 10rem"}
        sx={{
          marginBottom: "2rem",
          // marginBottom: match900 ? "14rem" : "2rem",
        }}
      >
        <ImgContainer
          sx={{
            width: match500 ? "14rem" : "25rem",
            height: match500 ? "14rem" : "25rem",
          }}
        />
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography
            variant="body1"
            fontWeight="400"
            fontSize={match500 ? 50 : 72}
          >
            about
          </Typography>
          <Typography
            variant="body1"
            fontWeight="bold"
            fontSize={match500 ? 50 : 72}
          >
            degpeg
          </Typography>
        </Stack>
        <div
          style={{
            maxWidth: "70%",
            color: "transparent",
            padding: "50px",
            lineHeight: match500 ? "30px" : "40px",
            textAlign: "center",
          }}
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
          accusantium eaque eum accusamus hic provident facilis, maiores ratione
          sunt illo sequi nesciunt dolor id voluptatem commodi magnam
        </div>
      </Stack>
      <Box
        sx={{
          maxWidth: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          backgroundColor: "#EB008B",
          color: "white",
          position: "relative",
          paddingBottom: "6rem",
        }}
      >
        <Box
          sx={{
            width: "70%",
            backgroundColor: "#383838",
            padding: "50px",
            lineHeight: match500 ? "30px" : "40px",
            borderRadius: "15px",
            transform: "translate(0%, -50%)",
            textAlign: "center",
          }}
        >
          <Typography
            variant="body1"
            fontWeight="700"
            fontSize={match500 ? 20 : 26}
            color="#FFFFFF"
          >
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. At, porro?
            Totam unde nobis doloribus cumque tempore. Dicta fuga, officiis,
            distinctio, corporis ea quidem consectetur odio vitae facere porro
            quas quos?Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Natus accusantium eaque eum accusamus hic provident facilis, maiores
            ratione sunt illo sequi nesciunt dolor id voluptatem commodi magnam
            inventore similique eos.lore
          </Typography>
        </Box>
        <Stack
          lineHeight="35.26px"
          textAlign="center"
          padding="5% 15%"
          color="#FFCAE9"
          marginTop={match500 ? "-18rem" : "-10rem"}
        >
          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            alignItems="baseline"
            // marginTop={match630 && "-13rem"}
          >
            <Typography
              variant="body1"
              fontWeight="400"
              fontSize={match500 ? 50 : 72}
              color="#FFC8E8"
            >
              Our
            </Typography>
            <Typography
              variant="body1"
              fontWeight="700"
              fontSize={match500 ? 50 : 72}
              color="#FFC8E8"
            >
              Story
            </Typography>
          </Stack>
          <Typography
            variant="body1"
            fontWeight="500"
            fontSize={match500 ? 20 : 26}
            color="#FFC8E8"
          >
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam
            culpa dolore error dicta, quibusdam eligendi repellendus provident
            molestias similique, ab eveniet accusantium tempora, perspiciatis
            quae! Placeat obcaecati maxime reprehenderit iste?lorem Lorem ipsum
            dolor, sit amet consectetur adipisicing elit. Quisquam culpa dolore
            error dicta, quibusdam eligendi repellendus provident molestias
            similique, ab eveniet accusantium tempora, perspiciatis quae!
            Placeat obcaecati maxime reprehenderit iste?lorem Lorem, ipsum dolor
            sit amet consectetur adipisicing elit.
          </Typography>
        </Stack>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: match900 ? "column" : "row",
          alignItems: match900 ? "center" : "flex-end",
          position: "relative",
          MaxWidth: "100%",

          backgroundColor: "#4C4C4C",
          backgroundImage: "linear-gradient(#4C4C4C,#292929)",
          borderRadius: "30px",
          margin: match500 ? "1rem" : "1.8rem",

          marginBottom: "6rem",
          padding: "0.5rem",
          paddingTop: match900 ? "0rem" : "8rem",
        }}
      >
        <Box
          sx={{
            padding: match900 ? "2rem" : "3rem",
          }}
        >
          <Stack
            direction={match900 ? "row" : "column"}
            flexDirection={match900 ? "row-reverse" : "column"}
          >
            <MessageImg
              sx={{
                marginTop: match900 ? "1rem" : "-6rem",
                width: match630 ? "120px" : "184px",
                height: match630 ? "120px" : "184px",
              }}
            />
            <Stack direction="column">
              <Typography
                fontWeight="700"
                fontSize={match630 ? 40 : 60}
                color="#D1D1D1"
                lineHeight={match500 ? "45px" : "66px"}
              >
                Subscribe to our
              </Typography>
              <Typography
                fontWeight="700"
                fontSize={match630 ? 40 : 60}
                color="#D1D1D1"
                lineHeight={match500 ? "45px" : "66px"}
              >
                Newsletter
              </Typography>
            </Stack>
          </Stack>
        </Box>

        <Box
          sx={{
            padding: match500 ? "1rem" : "3rem",
            width: match900 ? "90%" : "45%",
          }}
        >
          <Stack direction={"column"} spacing={2}>
            <Stack direction={"row"} spacing={2}>
              <MyInput
                type="text"
                placeholder="First Name"
                match630={match630}
              ></MyInput>
              <MyInput
                type="text"
                placeholder="Last Name"
                match630={match630}
              ></MyInput>
            </Stack>
            <Stack direction={"row"} spacing={2}>
              <MyInput
                type="text"
                placeholder="Phone"
                match630={match630}
              ></MyInput>
              <MyInput
                type="text"
                placeholder="Email"
                match630={match630}
              ></MyInput>
            </Stack>
            <Button
              sx={{
                backgroundColor: "#FF33AC",
                height:match630 ? "2.5rem" : "3rem",
                color: "#C7C7C7",
                fontWeight: "700",
                fontSize: "20px",
                width: "-webkit-fill-available",
                borderRadius: "0.5rem",
              }}
            >
              Submit
            </Button>
          </Stack>
        </Box>
      </Box>
    </Container>
  );
};

export default AboutUs;
