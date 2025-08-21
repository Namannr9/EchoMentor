import {
  Container,
  Grid,
  Paper,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  TextField,
  Button,
  Divider,
  Box,
  Stack,
  useMediaQuery
} from "@mui/material";
import moment from "moment";

const ChatSender = ({message, time}) => {
  const match450 = useMediaQuery("(max-width: 450px)");
  return (
    <Stack alignItems={"flex-end"} pt={match450 ? '0.5rem' : '1rem'}>
      <Box
        width={"fit-content"}
        maxWidth={"20.193rem"}
        backgroundColor={"#FFE0F2"}
        padding={"1rem"}
        borderRadius={"10px"}
        sx={{
          "@media (max-width:1000px)": {
            maxWidth:"15rem",
            padding : "0.8rem"
          },
          "@media (max-width:450px)": {
            maxWidth:"11rem",
            padding : "0.6rem"
          },
        }}
      >
        <Typography
          variant="body1"
          gutterBottom
          sx={{
            wordBreak: "break-word",
            color: "#222222",
            fontSize: "16px",
            fontWeight: "500",
            lineHeight: "21.7px",
            letterSpacing: "0.02em",
            "@media (max-width:1000px)": {
              fontSize:"15px",
              lineHeight: "16px",
            },
            // "@media (max-width:450px)": {
            //   fontSize:"8px",
            //   lineHeight: "12px",
            // },
          }}
        >
          {message}
        </Typography>
        <Typography sx={{
            fontSize: '12px',
            fontWeight: '600',
            lineHeight: '16.27px',
            letterSpacing: '0.02em',
            textAlign: 'right',
            color:'#929292',
            "@media (max-width:1000px)": {
              fontSize:"8px"
            },
            // "@media (max-width:450px)": {
            //   fontSize:"6px",
            //   lineHeight: '2px',
            // },
        }}>
            {moment(time).format("hh:mm A")}
        </Typography>
      </Box>
    </Stack>
  );
};

export default ChatSender;
