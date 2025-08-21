import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Box,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  Avatar,
} from "@mui/material";
import React from "react";
import ProfilePic from "../../../../assets/chatProfile.png";

const CallCardHeader = ({ onBackClick }) => {
  const match760 = useMediaQuery("(max-width: 760px)");
  const match1000 = useMediaQuery("(max-width: 1000px)");
  const match450 = useMediaQuery("(max-width: 450px)");
  return (
    <Box
      sx={{
        backgroundColor: "#EB008B",
        borderRadius: "10px 10px 0px 0px",
        borderBottom: "1px solid #e0e0e0",
        padding: match760 ? "1rem" : "1rem",
        paddingRight: match450 ? "0.2rem" : "1rem",
        paddingLeft: match450 ? "0.2rem" : "1rem",
      }}
    >
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Stack direction={"row"} alignItems={"center"}>
          {onBackClick && (
            <IconButton onClick={onBackClick} sx={{ color: "#FFFFFF" }}>
              <ArrowBackIcon
                sx={{
                  "@media (max-width:450px)": {
                    width: "1rem",
                  },
                }}
              />
            </IconButton>
          )}
          <Box display={"flex"} flexDirection={"row"} gap={'1rem'} alignItems={'center'}>
            <Avatar
              alt="profile"
              src={ProfilePic}
              sx={{
                width: 65,
                height: 65,
                mr: -0.6,
                "@media (max-width:1100px)": {
                  width: 40,
                  height: 40,
                },
              }}
            />
            <Stack>
              <Typography
                fontSize={"24px"}
                color={"#FFFFFF"}
                fontWeight={"700"}
                sx={{
                  "@media (max-width:1000px)": {
                    fontSize: "16px",
                  },
                  "@media (max-width:600px)": {
                    fontSize: "16px",
                  },
                  "@media (max-width:450px)": {
                    fontSize: "12px",
                  },
                }}
              >
                Karan Khurrana
              </Typography>
              <Typography
                fontSize={"14px"}
                fontWeight={"900"}
                color={"#FFC2E6"}
                sx={{
                  "@media (max-width:1000px)": {
                    fontSize: "10px",
                  },
                  "@media (max-width:600px)": {
                    fontSize: "10px",
                  },
                  "@media (max-width:450px)": {
                    fontSize: "8px",
                  },
                }}
              >
                ₹20
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#FFC2E6",
                    letterSpacing: "-2%",
                    fontFamily: "Darker Grotesque",
                    "@media (max-width:1000px)": {
                      fontSize: "8px",
                    },
                    "@media (max-width:600px)": {
                      fontSize: "8px",
                      "@media (max-width:450px)": {
                        fontSize: "6px",
                      },
                    },
                  }}
                >
                  /min
                </span>
              </Typography>
            </Stack>
          </Box>
        </Stack>
        <Stack
          direction={"row"}
          alignItems={"center"}
          gap={match1000 ? "0.5rem" : "1rem"}
        >
          <MoreVertIcon
            sx={{
              color: "#FFFFFF",
              cursor: "pointer",
              "@media (max-width:1000px)": {
                height: "1.2rem",
              },
              "@media (max-width:600px)": {
                height: "1rem",
              },
            }}
          />
        </Stack>
      </Stack>
    </Box>
  );
};

export default CallCardHeader;
