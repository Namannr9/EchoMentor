import { Button, useMediaQuery } from "@mui/material";
import VideoCallRoundedIcon from "@mui/icons-material/VideoCallRounded";
import AddIcCallRoundedIcon from "@mui/icons-material/AddIcCallRounded";
import ChatIcon from "@mui/icons-material/Chat";
import React from "react";

const ActionButton1 = ({ variant, onClick }) => {
  const match540 = useMediaQuery("(max-width: 540px)");
  return (
    <Button
      sx={{
        backgroundColor: "#EB008B",
        color: "#FFFFFF",
        fontWeight: "700",
        fontSize: "16px",
        minWidth: match540 ? "3.75rem" : "5.25rem",
        minHeight: "4.063rem",
        lineHeight: "21.7px",
        borderRadius: "10px",
        textTransform: "none",
        flexDirection: "column",
        "@media (max-width:390px)": {
          minHeight: "1rem",
          minWidth: "1rem",
          fontSize: "10px",
          lineHeight: "10px",

        },
      }}
      onClick={onClick}
    >
      {(variant == "video" && (
        <>
          <VideoCallRoundedIcon
            sx={{
              maxWidth: "2rem",
              minHeight: "2rem",
              "@media (max-width:390px)": {
                minHeight: "1rem",
                minWidth: "rem",
              },
            }}
          />
          Video
        </>
      )) ||
        (variant == "audio" && (
          <>
            <AddIcCallRoundedIcon
              sx={{
                maxWidth: "2rem",
                minHeight: "2rem",
                "@media (max-width:390px)": {
                  minHeight: "1rem",
                  minWidth: "1rem",
                },
              }}
            />
            Audio
          </>
        )) ||
        (variant == "msg" && (
          <>
            <ChatIcon
              sx={{
                maxWidth: "2rem",
                minHeight: "2rem",
                "@media (max-width:390px)": {
                  minHeight: "1rem",
                  minWidth: "1rem",
                },
              }}
            />
            Chat
          </>
        ))}
    </Button>
  );
};

export default ActionButton1;
