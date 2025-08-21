import {
  TextField,
  Button,
  InputAdornment,
  Box,
  Stack,
  Typography,
  Rating,
} from "@mui/material";
import { styled } from "@mui/system";
import DoneIcon from "@mui/icons-material/Done";
import ActionButton from "../../../../components/button/ActionButton1";

const ConversationEnd = () => {
  const CustomTextField = styled(TextField)(({ theme }) => ({
    width: "22.063rem",
    backgroundColor: "#4E4E4E",
    borderRadius: "5px",

    "& .MuiInputBase-root": {
      height: "5.063rem",
      display: "flex",
      alignItems: "flex-start",
      overflow: "auto",
      padding: "0.5rem", // Adjust padding as needed
      "& fieldset": {
        borderColor: "transparent",
      },
      "&:hover fieldset": {
        borderColor: "transparent",
      },
      "&.Mui-focused fieldset": {
        borderColor: "transparent",
      },
    },
    "& .MuiInputBase-input": {
      height: "100%",
      color: "#FFFFFF",
      lineHeight: "1.5",
      whiteSpace: "pre-wrap",
      overflowWrap: "break-word",
      display: "block",
      padding: 0, // Remove padding from input
      "&::placeholder": {
        color: "#AFAFAF", // Placeholder color
        fontSize: "16px",
        fontWeight: "500",
        opacity: 1, // Ensures the placeholder color is not transparent
      },
    },
  }));

  const CustomRating = styled(Rating)(({ theme }) => ({
    "& .MuiRating-iconEmpty": {
      color: "#FFFFFF", // Change this to your desired outline color
    },
    "& .MuiRating-iconFilled": {
      color: "#ffeb3b", // Change this to your desired filled color (yellow in this case)
    },
  }));
  return (
    <Box display={"flex"} flexDirection={"column"} alignItems={"center"}>
      <Typography
        sx={{
          fontSize: "14px",
          fontWeight: "600",
          linHeight: "18.98px",
          letteSpacing: "0.02em",
          textAlign: "center",
          margin: "20px",
          color: "#989898",
        }}
      >
        Conversation End
      </Typography>
      <Stack alignItems={"center"}>
        <Box
          backgroundColor={"#383838"}
          maxWidth={"23.313rem"}
          padding={"1rem"}
          borderRadius={"10px"}
        >
          <Stack alignItems={"center"} gap={"0.5rem"}>
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: "500",
                lineHeight: "21.7px",
                letterSpacing: "0.02em",
                textAlign: "center",
                color: "#E7E7E7",
              }}
            >
              How was your experience with Karan?
            </Typography>
            <CustomRating
              name="simple-controlled"
              sx={{
                fontSize: "28px",
              }}
              //   value={value}
              //   onChange={(event, newValue) => {
              //     setValue(newValue);
              //   }}
            />
            <CustomTextField
              placeholder="Write a review"
              multiline
              variant="outlined"
            ></CustomTextField>
          </Stack>
          <Stack alignItems={"center"} position={"relative"} top={"35px"}>
            <DoneIcon
              sx={{
                color: "white",
                backgroundColor: "#94DA5D",
                padding: "0.4rem",
                fontSize: "45px",
                borderRadius: "50px",
                cursor: "pointer",
              }}
            />
          </Stack>
        </Box>
      </Stack>
      <Stack
        width={"28.625rem"}
        direction={"row"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={"0.5rem"}
        marginTop={"3rem"}
        backgroundColor={"#FFFFFF"}
        borderRadius={"10px"}
      >
        <Typography
          sx={{
            fontSize: "20px",
            fontWeight: "500",
            lineHeight: "27.12px",
            textAlign: "center",
            color: "#595959",
          }}
        >
          Connect Again
        </Typography>
        <ActionButton variant={"video"} />
        <ActionButton variant={"audio"} />
        <ActionButton variant={"msg"} />
      </Stack>
    </Box>
  );
};

export default ConversationEnd;
