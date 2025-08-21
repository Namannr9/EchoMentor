import {
  Box,
  Typography,
  Stack,
  useMediaQuery,
} from "@mui/material";

import CallMadeIcon from "@mui/icons-material/CallMade";
import CallReceivedIcon from "@mui/icons-material/CallReceived";

const WithdrawHistoryCard = () => {
  const match400 = useMediaQuery("(max-width: 400px)");
  return (
    <Box
      sx={{
        backgroundColor: "#404040",
        padding: "0.6rem",
        maxWidth: "100%",
        margin: "1rem",
        borderRadius: "1rem",
      }}
    >
      {/* <CallMadeSharpIcon/>
      <CallReceivedSharpIcon/> */}
      {/* <CallMadeIcon /> */}

      <Stack
        sx={{ display: "flex", alignItems: "center", flexDirection: "row" ,justifyContent:"space-between"}}
      >
        <Stack
          sx={{
            display: "flex",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <Box
            sx={{
              backgroundColor: "#323232",
              padding: "0.7rem",
              borderRadius: "0.8rem",
            }}
          >
            <CallReceivedIcon
              sx={{
                color: "#C5FF66",
              }}
            ></CallReceivedIcon>
          </Box>
          <Typography
            fontWeight="600"
            fontSize={match400 ? "0.8rem" : "1rem"}
            color="#C5C5C5"
            padding="0.7rem"
            lineHeight={1.2}
          >
            Earned
          </Typography>
          <Typography
            fontWeight="300"
            fontSize={match400 ? "0.6rem" : "0.8rem"}
            color="#C5C5C5"
            lineHeight={1.2}
            //padding="0.7rem"
          >
            23 May 2024 | 12:31 am
          </Typography>
        </Stack>
        <Typography
          fontWeight="600"
          fontSize={match400 ? "0.8rem" : "1rem"}
          color="#C5FF66"
          lineHeight={1.2}
        >
          ₹ 500.0
        </Typography>
      </Stack>
    </Box>
  ); 
  
};
   
export default WithdrawHistoryCard;
