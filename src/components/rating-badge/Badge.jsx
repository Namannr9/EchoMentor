import { Box, CardMedia, Stack, Typography, styled } from "@mui/material";
import React from "react";
import starImage from "../../assets/star.png";

const Container = styled(Box)({
    width: "48px",
    height: "31px",
    backgroundColor: "#FFE7F5",
    borderRadius: '10px',
});

const RatingBadge = ({ title, style }) => {
  return (
    <Container sx={style}>
      <Stack direction={"row"} justifyContent={"center"} alignItems={"center"}>
        <CardMedia
          component="img"
          alt=""
          sx={{
            width: "15.11px",
            height: "14.37px",
          }}
          src={starImage}
        />
        <Typography
          variant="h6"
          fontWeight={"700"}
          fontSize={"18px"}
          color={"#383838"}
        >
          {title}
        </Typography>
      </Stack>
    </Container>
  );
};

export default RatingBadge;
