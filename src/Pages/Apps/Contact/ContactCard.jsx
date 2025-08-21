import React from "react";
import { Card, Circle } from "./Contact.styles";
import { Stack, Typography } from "@mui/material";
import CallMadeIcon from "@mui/icons-material/CallMade";

const ContactCard = ({title, caption , match420}) => {
  return (
    <Card sx={{
      width:match420 ? "16rem" : "20rem"
    }}>
      <Typography color={"#A3A3A3"} fontWeight={600}>
        {title}
      </Typography>
      <Stack direction={"row"} alignItems={"center"} spacing={"10px"} justifyContent={"space-between"}>
        <Typography color={"#565656"} fontWeight={600} maxWidth={"12rem"}>
          {caption}
        </Typography>
        <Circle>
          <CallMadeIcon />
        </Circle>
      </Stack>
    </Card>
  );
};

export default ContactCard;
