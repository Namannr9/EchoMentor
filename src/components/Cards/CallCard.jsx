import React, { useState } from "react";
import { Avatar, Card, CardContent, Typography, Box } from "@mui/material";
import VideoCallRoundedIcon from "@mui/icons-material/VideoCallRounded";
import AddIcCallRoundedIcon from "@mui/icons-material/AddIcCallRounded";

const CallCard = ({ name, dateTime, pfp, isactive, onClick, video }) => {
  return (
    <Box
      backgroundColor={isactive ? "#FFE0F2" : "none"}
      borderRadius={isactive && "10px"}
    >
      <Card
        sx={{
          display: "flex",
          alignItems: "center",
          m: "-0.6rem 1rem 0.5rem 1rem",
          //p:'0rem 1rem 0.5rem 1rem',
          borderRadius: "0",
          boxShadow: "none",
          borderBottom: isactive ? "none" : "1px solid #E6DCE1",
          backgroundColor: "unset",
        }}
        onClick={onClick}
      >
        <Avatar
          alt={name}
          src={pfp} // Replace with the actual path to the avatar image
          sx={{ width: 48, height: 48, mr: -0.6 , "@media (max-width:1100px)": {
                    width:40,
                    height:40
                  },}}
        />
        <CardContent sx={{ flex: 1 }}>
          <Typography
            sx={{
              color: "#222222",
              fontSize: "20px",
              fontWeight: "700",
              "@media (max-width:1100px)": {
                fontSize:"15px",
              },
            }}
          >
            {name}
          </Typography>
          <Typography
            sx={{
              color: isactive ? "#EB008B" : "#EA5CB0",
              fontSize: "12px",
              fontWeight: "800",
              "@media (max-width:1100px)": {
                fontSize:"14px",
              },
            }}
          >
            {dateTime}
          </Typography>
        </CardContent>
        <Box>
          {video ? (
            <VideoCallRoundedIcon
              sx={{
                width: "30px",
                height: "30px",
                "@media (max-width:1100px)": {
                  width:"25px",
                  height:"25px"
                },
              }}
            />
          ) : (
            <AddIcCallRoundedIcon
              sx={{
                width: "25px",
                height: "25px",
              }}
            />
          )}{" "}
        </Box>
      </Card>
    </Box>
  );
};

export default CallCard;
