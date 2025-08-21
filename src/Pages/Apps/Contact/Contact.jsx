import {
  Box,
  Stack,
  TextareaAutosize,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React from "react";
import Button from "../../../components/button/Button";
import Input from "../../../components/inputs/Input";
import { Container, ImgContainer } from "./Contact.styles";
import ContactCard from "./ContactCard";

const Contact = () => {
  const match420 = useMediaQuery("(max-width: 420px)");
  const match700 = useMediaQuery("(max-width: 700px)");
  const match550 = useMediaQuery("(max-width: 550px)");
  const theme = useTheme();
  return (
    <Container>
      <Box
        maxWidth={"100%"}
        margin={"3rem 0rem"}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          rowGap: "1rem",
        }}
      >
        <Stack
          direction={"row"}
          justifyContent={"space-around"}
          alignItems={"center"}
          flexShrink={1}
          flexWrap={"wrap"}
          padding={match420 ? "0.4rem " : "2.5rem"}
          paddingTop={match550 ? "0.8rem" : "auto"}
          paddingBottom={match550 ? "2rem" : "auto"}
          gap={"4rem"}
          borderRadius={"30px"}
          boxShadow={"0px 1px 15px 0px #89898940"}
          width={"80%"}
        >
          <Stack direction={"column"}>
            <Typography
              variant="h4"
              fontWeight={700}
              fontSize={match550 && "1.7rem"}
              textAlign={"center"}
              style={{ color: theme.palette.text.primary }}
            >
              Reach Out To Us
            </Typography>
            <ImgContainer match550={match550}>
              <Box className="back-img" />
            </ImgContainer>
          </Stack>
          <Box
            sx={{
              borderRadius: "1rem",
              boxShadow: "0px 1px 15px 0px #89898940",
              padding: "2rem",
            }}
          >
            <Stack direction={"column"} spacing={5} alignItems={"flex-end"}>
              <Stack direction={match700 ? "column" : "row"} spacing={3}>
                <Input
                  type={"text"}
                  placeholder={"Enter First Name"}
                  label={"First Name"}
                />
                <Input
                  type={"text"}
                  placeholder={"Enter Last Name"}
                  label={"Last Name"}
                />
              </Stack>
              <Stack direction={match700 ? "column" : "row"} spacing={3}>
                <Input
                  type={"text"}
                  placeholder={"Enter Email"}
                  label={"Email"}
                />
                <Input
                  type={"text"}
                  placeholder={"Enter Phone"}
                  label={"Phone"}
                />
              </Stack>
              <TextareaAutosize
                placeholder="Enter your Message"
                style={{
                  resize: "none",
                  outline: "none",
                  borderRadius: "0.35rem",
                  border: "2px solid #ECECEC",
                  width: "100%",
                  minHeight: "10rem",
                  padding: ".6rem",
                  marginRight:"-0.8rem"
                }}
              />
              <Button variant="secondary">Send your Message</Button>
            </Stack>
          </Box>
        </Stack>
        <Stack
          direction={match700 ? "column" : "row"}
          justifyContent={"center"}
          alignItems={"center"}
          flexWrap={"wrap"}
          gap={5}
          marginTop={"2rem"}
        >
          <ContactCard
            title={"Address"}
            caption={"3A, DLF Cyber City, Gurugram, Haryana 230 007"}
            match420={match420}
          />
          <ContactCard
            title={"Mail here"}
            caption={"info@pegdeg.com"}
            match420={match420}
          />
          <ContactCard
            title={"Call us on"}
            caption={"+91 98765 09876"}
            match420={match420}
          />
        </Stack>
      </Box>
    </Container>
  );
};

export default Contact;
