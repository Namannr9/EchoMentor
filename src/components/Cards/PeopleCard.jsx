import React from "react";
import {
  Box,
  Stack,
  Button,
  Typography,
  Card,
  CardContent,
} from "@mui/material";
import CardMedia from "@mui/material/CardMedia";
import { CardActionArea } from "@mui/material";
import Rating from "@mui/material/Rating";
import reviewImage from "../../assets/review.jpg";

const PeopleCard = () => {
  return (
    <Box
      sx={{
        width: "400px",
        // height: "400px",
        borderRadius: "20px",
        backgroundColor: "#FFDAF0",
        padding: "3rem",
      }}
    >
      <Box p={2} backgroundColor={"#FFFFFF"} borderRadius={"1rem"}>
        <Card
          sx={{
            backgroundColor: "#F8F8F8",
            borderRadius: "1rem",
            boxShadow:'none'
          }}
        >
          <CardActionArea>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              alignItems={"center"}
              margin={"1rem"}
            >
              <CardMedia
                component="img"
                alt=""
                sx={{
                  padding: "2px",
                  width: "20%",
                  display: "block",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "50%",
                  position: "relative",
                }}
                src={reviewImage}
              />

              <Rating name="read-only" value={3} readOnly />
            </Stack>
            <CardContent
              sx={{
                padding: "0px 16px 16px 16px",
              }}
            >
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                color="#373737"
                fontWeight={"600"}
              >
                Amar Sidhu
              </Typography>
              <Typography variant="body2" color="#373737">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam.
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </Box>
    </Box>
  );
};

export default PeopleCard;