import React from "react";
import {
  Box,
  Stack,
  Typography,
  IconButton,
  useMediaQuery,
  Avatar,
  Skeleton,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const ChatHeader = ({ onBackClick, currentChat, loading }) => {
  const match760 = useMediaQuery("(max-width: 760px)");
  const match1000 = useMediaQuery("(max-width: 1000px)");
  const match450 = useMediaQuery("(max-width: 450px)");

  return (
    <Box
      sx={{
        backgroundColor: "#EB008B",
        borderRadius: "10px 10px 0px 0px",
        borderBottom: "1px solid #e0e0e0",
        padding: match760 ? "1rem" : "2rem",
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
              <ArrowBackIcon />
            </IconButton>
          )}
          <Box
            display={"flex"}
            flexDirection={"row"}
            gap={"1rem"}
            alignItems={"center"}
          >
            {loading ? (
              <Skeleton variant="circular" width={65} height={65} />
            ) : (
              <Avatar
                alt="profile"
                src={currentChat?.personData?.profileUrl}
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
            )}
            <Stack>
              {loading ? (
                <>
                  <Skeleton variant="text" width={120} height={30} />
                  <Skeleton variant="text" width={80} height={20} />
                </>
              ) : (
                <>
                  <Typography
                    fontSize={"24px"}
                    color={"#FFFFFF"}
                    fontWeight={"700"}
                    sx={{
                      "@media (max-width:1000px)": {
                        fontSize: "20px",
                      },
                      "@media (max-width:600px)": {
                        fontSize: "20px",
                      },
                    }}
                  >
                    {currentChat?.personData?.name}
                  </Typography>
                  <Typography
                    fontSize={"14px"}
                    fontWeight={"900"}
                    color={"#FFC2E6"}
                    sx={{
                      "@media (max-width:1000px)": {
                        fontSize: "12px",
                      },
                      "@media (max-width:600px)": {
                        fontSize: "12px",
                      },
                    }}
                  >
                    ₹20
                    <span
                      sx={{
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
                        },
                      }}
                    >
                      /min
                    </span>
                  </Typography>
                </>
              )}
            </Stack>
          </Box>
        </Stack>
        <MoreVertIcon
          sx={{
            color: "#FFFFFF",
            cursor: "pointer",
            "@media (max-width:1000px)": {
              height: "1.5rem",
            },
            "@media (max-width:600px)": {
              height: "1.5rem",
            },
          }}
        />
      </Stack>
    </Box>
  );
};

export default ChatHeader;


// import React from "react";
// import {
//   Box,
//   Stack,
//   Typography,
//   Button,
//   IconButton,
//   useMediaQuery,
//   Avatar,
// } from "@mui/material";
// import AccessTimeIcon from "@mui/icons-material/AccessTime";
// import MoreVertIcon from "@mui/icons-material/MoreVert";
// import ArrowBackIcon from "@mui/icons-material/ArrowBack";
// import ProfilePic from "../../../../assets/chatProfile.png";

// const ChatHeader = ({ onBackClick, currentChat }) => {
//   const match760 = useMediaQuery("(max-width: 760px)");
//   const match1000 = useMediaQuery("(max-width: 1000px)");
//   const match450 = useMediaQuery("(max-width: 450px)");
//   return (
//     <Box
//       sx={{
//         backgroundColor: "#EB008B",
//         borderRadius: "10px 10px 0px 0px",
//         borderBottom: "1px solid #e0e0e0",
//         padding: match760 ? "1rem" : "2rem",
//         paddingRight: match450 ? "0.2rem" : "1rem",
//         paddingLeft: match450 ? "0.2rem" : "1rem",
//       }}
//     >
//       <Stack
//         direction={"row"}
//         justifyContent={"space-between"}
//         alignItems={"center"}
//       >
//         <Stack direction={"row"} alignItems={"center"}>
//           {onBackClick && (
//             <IconButton onClick={onBackClick} sx={{ color: "#FFFFFF" }}>
//               <ArrowBackIcon
//                 sx={{
//                   // "@media (max-width:450px)": {
//                   //   width: "1rem",
//                   // },
//                 }}
//               />
//             </IconButton>
//           )}
//           <Box
//             display={"flex"}
//             flexDirection={"row"}
//             gap={"1rem"}
//             alignItems={"center"}
//           >
//             <Avatar
//               alt="profile"
//               src={currentChat?.personData?.profileUrl}
//               sx={{
//                 width: 65,
//                 height: 65,
//                 mr: -0.6,
//                 "@media (max-width:1100px)": {
//                   width: 40,
//                   height: 40,
//                 },
//               }}
//             />
//             <Stack>
//               <Typography
//                 fontSize={"24px"}
//                 color={"#FFFFFF"}
//                 fontWeight={"700"}
//                 sx={{
//                   "@media (max-width:1000px)": {
//                     fontSize: "20px",
//                   },
//                   "@media (max-width:600px)": {
//                     fontSize: "20px",
//                   },
//                   // "@media (max-width:450px)": {
//                   //   fontSize: "12px",
//                   // },
//                 }}
//               >
//                 {currentChat?.personData?.name}
//               </Typography>
//               <Typography
//                 fontSize={"14px"}
//                 fontWeight={"900"}
//                 color={"#FFC2E6"}
//                 sx={{
//                   "@media (max-width:1000px)": {
//                     fontSize: "12px",
//                   },
//                   "@media (max-width:600px)": {
//                     fontSize: "12px",
//                   },
//                   // "@media (max-width:450px)": {
//                   //   fontSize: "8px",
//                   // },
//                 }}
//               >
//                 ₹20
//                 <span
//                   sx={{
//                     fontSize: "14px",
//                     fontWeight: "600",
//                     color: "#FFC2E6",
//                     letterSpacing: "-2%",
//                     fontFamily: "Darker Grotesque",
//                     "@media (max-width:1000px)": {
//                       fontSize: "8px",
//                     },
//                     "@media (max-width:600px)": {
//                       fontSize: "8px",
//                       // "@media (max-width:450px)": {
//                       //   fontSize: "6px",
//                       // },
//                     },
//                   }}
//                 >
//                   /min
//                 </span>
//               </Typography>
//             </Stack>
//           </Box>
//         </Stack>
//         <Stack
//           direction={"row"}
//           alignItems={"center"}
//           gap={match1000 ? "0.5rem" : "1rem"}
//         >
//           {/* <Button
//             sx={{
//               color: "#FFFFFF",
//               width: "1rem",
//               fontSize: "16px",
//               borderBottom: "1px solid white",
//               textTransform: "none",
//               padding: "0px",
//               borderRadius: "0px",
//               fontWeight: "700",
//               "@media (max-width:1000px)": {
//                 fontSize: "12px",
//                 minWidth: "48px",
//               },
//               "@media (max-width:600px)": {
//                 fontSize: "12px",
//                 minWidth: "48px",
//               },
//               "@media (max-width:450px)": {
//                 fontSize: "10px",
//                 minWidth: "39px",
//               },
//             }}
//           >
//             End Chat
//           </Button> */}
//             {/* <Stack
//               direction={"row"}
//               gap={match760 ? "0.1rem" : "0.5rem"}
//               backgroundColor={"#E75DAF"}
//               borderRadius={"5px"}
//               padding={match450 ? "0.3rem" : "0.50rem"}
//               alignItems={"center"}
//             >
//               <AccessTimeIcon
//                 sx={{
//                   color: "#FFFFFF",
//                   "@media (max-width:1000px)": {
//                     height: "1rem",
//                   },
//                   "@media (max-width:600px)": {
//                     height: "1rem",
//                   },
//                   "@media (max-width:450px)": {
//                     fontSize: "0.8rem",
//                   },
//                 }}
//               />
//               <Typography
//                 color={"#FFFFFF"}
//                 fontSize={"16px"}
//                 fontWeight={"900"}
//                 sx={{
//                   "@media (max-width:1000px)": {
//                     fontSize: "12px",
//                   },
//                   "@media (max-width:600px)": {
//                     fontSize: "10px",
//                   },
//                   "@media (max-width:450px)": {
//                     fontSize: "8px",
//                   },
//                 }}
//               >
//                 2m 34s {"  "}
//                 <span
//                   sx={{
//                     fontSize: "16px",
//                     fontWeight: "500",
//                     color: "#FFFFFF",
//                     letterSpacing: "-2%",
//                     fontFamily: "Darker Grotesque",
//                     "@media (max-width:1000px)": {
//                       fontSize: "10px",
//                     },
//                     "@media (max-width:600px)": {
//                       fontSize: "10px",
//                     },
//                   }}
//                 >
//                   Elapsed
//                 </span>
//               </Typography>
//             </Stack> */}
//           <MoreVertIcon
//             sx={{
//               color: "#FFFFFF",
//               cursor: "pointer",
//               "@media (max-width:1000px)": {
//                 height: "1.5rem",
//               },
//               "@media (max-width:600px)": {
//                 height: "1.5rem",
//               },
//             }}
//           />
//         </Stack>
//       </Stack>
//     </Box>
//   );
// };

// export default ChatHeader;
