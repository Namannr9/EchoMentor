import { TextField, Button, InputAdornment } from "@mui/material";
import { styled } from "@mui/system";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { sendMessage } from "../../../../stores/features/webSocketThunk";
import { user } from "../../../../Api/apiConfigs";

const MessageInput = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  flexDirection: "row",
  padding: theme.spacing(1.5),
  gap: "1rem",
}));
const StyledTextField = styled(TextField)(({ theme }) => ({
  padding: "0px",
  "& .MuiInputBase-root": {
    backgroundColor: "#FFFFFF", // Background color
  },
  "& .MuiInputBase-input": {
    color: "#000000", // Input text color changed to black
    padding: "1rem",
    "@media (max-width:600px)": {
      padding: "0.6rem",
    },
    "&::placeholder": {
      color: "#AFAFAF", // Placeholder color
      fontSize: "16px",
      "@media (max-width:600px)": {
        fontSize: "12px",
      },
      fontWeight: "500",
      opacity: 1, // Ensures the placeholder color is not transparent
    },
  },
  "& .MuiOutlinedInput-root": {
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
  "& .MuiInputLabel-root": {
    color: "gray",
    "&.Mui-focused": {
      color: "black",
    },
  },
}));

const ChatInput = ({
  currChat,
  chat,
  setChat,
  setIsMessageSent,
  chats,
  updateUnreadCount,
}) => {
  const [outGoingMessege, setOutGoingMessage] = useState("");
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const sendTextHandle = () => {
    const trimmedMessage = outGoingMessege.trim();
    if (trimmedMessage.length > 0) {
      dispatch(
        sendMessage({
          toCall: location?.state?.personData?.id ?? currChat?.personData?.id,
          type: "chat",
          message: trimmedMessage,
          url: "",
          chatType: "text",
          sentTime: new Date(),
        })
      );
      setChat([
        ...chat,
        {
          reciverId:
            location?.state?.personData?.id ?? currChat?.personData?.id,
          type: "chat",
          senderId: user?._id,
          message: trimmedMessage,
          url: "",
          chatType: "text",
          sentTime: new Date(),
        },
      ]);

      chats?.forEach((item, index) => {
        if (item?.personData?.id === currChat?.personData?.id) {
          chats[index] = {
            ...item,
            lastMessage: trimmedMessage,
            sentTime: new Date(),
          };
        }
      });
      navigate(".", { state: undefined });
      updateUnreadCount("INCR");
      setOutGoingMessage("");
      setIsMessageSent(true);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendTextHandle();
    }
  };

  return (
    <MessageInput>
      <StyledTextField
        variant="outlined"
        fullWidth
        placeholder="Write your message"
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <AttachFileIcon
                sx={{
                  border: "2px solid #DBDBDB",
                  borderRadius: "50%",
                  cursor: "pointer",
                  "@media (max-width:600px)": {
                    width: "1rem",
                    height: "1rem",
                  },
                }}
              />
            </InputAdornment>
          ),
        }}
        value={outGoingMessege}
        onChange={(e) => setOutGoingMessage(e.target.value)}
        onKeyPress={handleKeyPress} // Handle Enter key press
      />
      <Button
        sx={{
          backgroundColor: "#5D5D5D",
          color: "#FFFFFF",
          fontSize: "15px",
          fontWeight: "700",
          lineHeight: "30px",
          "&:hover": {
            backgroundColor: "#5D5D3D",
          },
          "@media (max-width:600px)": {
            fontSize: "11px",
            height: "2rem",
            minWidth: "51px",
          },
        }}
        onClick={sendTextHandle}
      >
        Send
        <SendRoundedIcon
          sx={{
            fontSize: "medium",
            marginLeft: "3px",
            "@media (max-width:600px)": {
              fontSize: "12px",
            },
          }}
        />
      </Button>
    </MessageInput>
  );
};

export default ChatInput;