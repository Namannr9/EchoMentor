import React, { useEffect , useState} from "react";
import { Avatar, Badge, Card, CardContent, Typography, Box, useMediaQuery, Skeleton } from "@mui/material";

const ChatCard = ({ name, message, dateTime, pfp, isactive, onClick, unreadCount, item ,loading }) => {
  const match760 = useMediaQuery("(max-width: 760px)");
  //console.log("unread count in chatCard ",unreadCount)
  //console.log("item count ",item)
  unreadCount=unreadCount+item
  if (match760) isactive = false;
  useEffect(()=>{
    //console.log("unread count and item")
    //console.log(unreadCount,item);
    setCount(unreadCount+item);
  },[unreadCount,item])

  const [count,setCount]=useState(0);

  return (
    <Box backgroundColor={isactive ? "#FFE0F2" : "none"} borderRadius={isactive && "10px"}>
      <Card
        sx={{
          display: "flex",
          alignItems: "center",
          m: "-0.6rem 1rem 0.5rem 1rem",
          borderRadius: "0",
          boxShadow: "none",
          borderBottom: isactive ? "none" : "1px solid #E6DCE1",
          backgroundColor: "unset",
        }}
        onClick={onClick}
      >
        <Avatar
          alt={name}
          src={pfp}
          sx={{
            width: 48,
            height: 48,
            mr: -0.6,
            "@media (max-width:1100px)": {
              width: 40,
              height: 40,
            },
            "@media (max-width:450px)": {
              width: 35,
              height: 35,
            },
          }}
        />
        <CardContent sx={{ flex: 1 }}>
          {loading ? (
            <>
              <Skeleton variant="text" width="60%" height={24} />
              <Skeleton variant="text" width="80%" height={20} />
            </>
          ) : (
            <>
              <Typography
                sx={{
                  color: "#222222",
                  fontSize: "20px",
                  fontWeight: "700",
                  "@media (max-width:1100px)": {
                    fontSize: "15px",
                  },
                  "@media (max-width:450px)": {
                    fontSize: "15px",
                  },
                }}
              >
                {name}
              </Typography>
              <Typography
                sx={{
                  color: "#383838",
                  fontSize: "16px",
                  fontWeight: count ? "700" : "500",
                  "@media (max-width:1100px)": {
                    fontSize: "14px",
                  },
                  "@media (max-width:450px)": {
                    fontSize: "14px",
                  },
                }}
              >
                {message}
              </Typography>
            </>
          )}
        </CardContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {loading ? (
            <Skeleton variant="text" width={40} height={20} />
          ) : (
            <Typography
              sx={{
                color: isactive ? "#EB008B" : "#EA5CB0",
                fontSize: "12px",
                fontWeight: "800",
                "@media (max-width:1100px)": {
                  fontSize: "10px",
                },
                "@media (max-width:450px)": {
                  fontSize: "10px",
                },
                marginBottom: "0.6rem",
              }}
            >
              {dateTime}
            </Typography>
          )}
          {count > 0 && !loading && (
            <Badge
              badgeContent={unreadCount}
              color="primary"
              sx={{
                mt: 0.5,
                ".MuiBadge-badge": {
                  fontSize: "12px",
                  height: "18px",
                  minWidth: "18px",
                  borderRadius: "50%",
                  paddingBottom: "3px",
                  textAlign: "center",
                },
              }}
            />
          )}
        </Box>
      </Card>
    </Box>
  );
};

export default ChatCard;


// import React from "react";
// import { Avatar, Badge, Card, CardContent, Typography, Box , useMediaQuery } from "@mui/material";

// const ChatCard = ({ name, message, dateTime, pfp, isactive, onClick, unreadCount }) => {
//   const match760 = useMediaQuery("(max-width: 760px)");
//   if(match760) isactive=false;
//   return (
//     <Box
//       backgroundColor={isactive ? "#FFE0F2" : "none"}
//       borderRadius={isactive && "10px"}
//     >
//       <Card
//         sx={{
//           display: "flex",
//           alignItems: "center",
//           m: "-0.6rem 1rem 0.5rem 1rem",
//           borderRadius: "0",
//           boxShadow: "none",
//           borderBottom: isactive ? "none" : "1px solid #E6DCE1",
//           backgroundColor: "unset",
//         }}
//         onClick={onClick}
//       >
//         {/* <Badge
//           badgeContent={unreadCount}
//           color="primary"
//           anchorOrigin={{
//             vertical: 'top',
//             horizontal: 'right',
//           }}
//         > */}
//           <Avatar
//             alt={name}
//             src={pfp}
//             sx={{
//               width: 48,
//               height: 48,
//               mr: -0.6,
//               "@media (max-width:1100px)": {
//                 width: 40,
//                 height: 40,
//               },
//               "@media (max-width:450px)": {
//                 width: 35,
//                 height: 35,
//               },
//             }}
//           />
//         {/* </Badge> */}
//         <CardContent sx={{ flex: 1 }}>
//           <Typography
//             sx={{
//               color: "#222222",
//               fontSize: "20px",
//               fontWeight: "700",
//               "@media (max-width:1100px)": {
//                 fontSize: "15px",
//               },
//               "@media (max-width:450px)": {
//                 fontSize: "15px",
//               },
//             }}
//           >
//             {name}
//           </Typography>
//           <Typography
//             sx={{
//               color: "#383838",
//               fontSize: "16px",
//               fontWeight: unreadCount ? "700" : "500",
//               "@media (max-width:1100px)": {
//                 fontSize: "14px",
//               },
//               "@media (max-width:450px)": {
//                 fontSize: "14px",
//               },
//             }}
//           >
//             {message}
//           </Typography>
//         </CardContent>
//         <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//           <Typography
//             sx={{
//               color: isactive ? "#EB008B" : "#EA5CB0",
//               fontSize: "12px",
//               fontWeight: "800",
//               "@media (max-width:1100px)": {
//                 fontSize: "10px",
//               },
//               "@media (max-width:450px)": {
//                 fontSize: "10px",
//               },
//               marginBottom:"0.6rem"
//             }}
//           >
//             {dateTime}
//           </Typography>
//           {unreadCount > 0 && (
//           <Badge
//           badgeContent={unreadCount}
//           color="primary"
//           sx={{
//             mt: 0.5,
//             ".MuiBadge-badge": {
//               fontSize: "12px",
//               height: "18px",
//               minWidth: "18px",
//               borderRadius: "50%",
//               paddingBottom:"3px",
//               textAlign: "center",
//             }
//           }}
//         />
//           )}
//         </Box>
//       </Card>
//     </Box>
//   );
// };

// export default ChatCard;
