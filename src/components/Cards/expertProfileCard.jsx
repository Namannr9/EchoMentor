import {
  Box,
  Stack,
  Typography,
  CardMedia,
  Card,
  CardContent,
  Button,
  ButtonGroup,
} from "@mui/material";
import reviewImage from "../../assets/review.jpg";
import starImage from "../../assets/star.png";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import AddIcCallIcon from "@mui/icons-material/AddIcCall";
import ChatIcon from "@mui/icons-material/Chat";
import { useNavigate } from "react-router-dom";
import { messageReceived } from "../../stores/slices/webSocketSlice";
import { useDispatch, useSelector } from "react-redux";
import ChatsConfig from "../../Pages/Apps/Chats/ChatConfig";
import { user } from "../../Api/apiConfigs";
const expertProfileCard = ({ obj }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/expertDetail`, { state: { expert: obj } });
  };

  const expertDetail = {
    _id: user?._id,
    reciverId: obj._id,
    senderId: user?._id,
    lastMessage: "Start a conversation...",
    type: "text",
    sentTime: new Date(),
    url: "",
    personData: {
      id: obj._id,
      name: obj.name,
      profileUrl: obj.profileUrl ? obj.profileUrl : reviewImage,
    },
  };
  return (
    <Box
      maxWidth={"356px"}
      maxHeight={"200px"}
      padding={"0.5rem"}
      sx={{
        "@media (max-width:451px)": {
          width: "290px",
          height: "150px",
        },
        "@media (max-width:361px)": {
          width: "240px",
        },
      }}
    >
      <Stack maxWidth={"395px"} height={"200px"}>
        <Card
          sx={{
            backgroundColor: "#FFF8FC",
            padding: "12px",
            boxShadow: "none",
          }}
        >
          <Stack
            direction={"row"}
            onClick={handleClick}
            sx={{
              padding: "0px",
              justifyContent: "space-around",
              cursor: "pointer",
              "@media (max-width:451px)": {
                marginBottom: "12px",
              },
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                "@media (max-width:451px)": {
                  padding: "0px",
                },
              }}
            >
              <Stack justifyContent={"center"}>
                <CardMedia
                  component="img"
                  alt="Profile Image"
                  sx={{
                    width: "72px",
                    display: "block",
                    height: "72px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    position: "relative",
                    "@media (max-width:451px)": {
                      width: "50px",
                      height: "50px",
                    },
                  }}
                  src={obj.profileUrl ? obj.profileUrl : reviewImage}
                />
                <Typography
                  variant="h6"
                  fontWeight={"900"}
                  color={"#595959"}
                  align="center"
                  fontSize={"12px"}
                  sx={{
                    "@media (max-width:451px)": {
                      fontSize: "10px",
                    },
                  }}
                >
                  ₹20/min
                </Typography>
              </Stack>
            </CardContent>
            <CardContent
              sx={{
                "@media (max-width:451px)": {
                  padding: "0px",
                  paddingTop: "10px",
                },
                "@media (max-width:361px)": {
                  paddingTop: "0px",
                },
              }}
            >
              <Stack>
                <Typography
                  width={"120px"}
                  variant="h5"
                  fontWeight={"700"}
                  color={"#383838"}
                  fontSize={"20px"}
                  lineHeight={"18px"}
                  whiteSpace={"nowrap"}
                  overflow={"hidden"}
                  textOverflow={"ellipsis"}
                  sx={{
                    "@media (max-width:451px)": {
                      fontSize: "18px",
                    },
                    "@media (max-width:361px)": {
                      fontSize: "16px",
                      width: "100px",
                    },
                  }}
                >
                  {obj.name}
                </Typography>
                <Typography
                  variant="h6"
                  fontWeight={"700"}
                  color={"#595959"}
                  fontSize={"16px"}
                  lineHeight={"15px"}
                  sx={{
                    "@media (max-width:451px)": {
                      fontSize: "14px",
                    },
                    "@media (max-width:361px)": {
                      fontSize: "12px",
                    },
                  }}
                >
                  {obj.category && obj.category.length > 0
                    ? obj.category.join(", ").length > 35
                      ? obj.category.join(", ").slice(0, 35) + "..."
                      : obj.category.join(", ")
                    : "Not Specified"}{" "}
                </Typography>
                <Typography
                  variant="h6"
                  fontWeight={"500"}
                  color={"#595959"}
                  fontSize={"14px"}
                  sx={{
                    "@media (max-width:451px)": {
                      fontSize: "12px",
                    },
                    "@media (max-width:361px)": {
                      fontSize: "10px",
                    },
                  }}
                >
                  Exp. {obj.experience ? obj.experience : 0} Years |{" "}
                  {obj.language && obj.language.length > 0
                    ? obj.language.join(", ")
                    : "Any language"}
                </Typography>
              </Stack>
            </CardContent>
            <CardContent
              sx={{
                backgroundColor: "#FFE7F5",
                width: "23px",
                height: "2px",
                borderRadius: "10px",
                "@media (max-width:451px)": {
                  marginTop: "10px",
                },
                "@media (max-width:361px)": {
                  width: "12px",
                  height: "0px",
                  marginTop: "0px",
                },
              }}
            >
              <Stack direction={"row"}>
                <CardMedia
                  component="img"
                  alt=""
                  sx={{
                    width: "15.11px",
                    display: "block",
                    height: "14.37px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    position: "relative",
                    top: "-4px",
                    left: "-13px",
                    "@media (max-width:361px)": {
                      left: "-14px",
                    },
                  }}
                  src={starImage}
                />
                <Typography
                  variant="h6"
                  fontWeight={"700"}
                  color={"#383838"}
                  position={"relative"}
                  fontSize={"18px"}
                  top={"-12px"}
                  left={"-12px"}
                  sx={{
                    "@media (max-width:361px)": {
                      left: "-14px",
                    },
                  }}
                >
                  4.2
                </Typography>
              </Stack>
            </CardContent>
          </Stack>
          <ButtonGroup
            variant="contained"
            sx={{
              background: "#FFE7F5",
              display: "flex",
              justifyContent: "space-evenly",
              boxShadow: "none",
              borderRadius: "10px",
              "& .MuiButtonGroup-grouped:not(:last-of-type)": {
                borderColor: "#FFD5EE",
              },
            }}
          >
            <Button
              sx={{
                color: "#EB008B",
                backgroundColor: "#FFE7F5",
                "&:hover": {
                  backgroundColor: "#FFE6F0",
                },
              }}
              onClick={() =>{
                dispatch(messageReceived(null));
                navigate("/videoCall", {
                  state: {
                    toCall: obj._id,
                    callType: "video",
                    profilePhoto: obj.profileUrl ? obj.profileUrl : reviewImage,
                    name: obj.name,
                  },
                })
              }
              }
            >
              <VideoCallIcon />
              <Typography
                variant="h6"
                fontWeight={"700"}
                color={"#383838"}
                paddingLeft={"5px"}
                textTransform={"none"}
                fontSize={"16px"}
              >
                Video
              </Typography>
            </Button>
            <Button
              sx={{
                color: "#EB008B",
                backgroundColor: "#FFE7F5",
                "&:hover": {
                  backgroundColor: "#FFE6F0",
                },
              }}
              onClick={() =>{
                dispatch(messageReceived(null));
                navigate("/audioCall", {
                  state: {
                    name: obj.name,
                    toCall: obj._id,
                    callType: "audio",
                    profilePhoto: obj.profileUrl ? obj.profileUrl : reviewImage,
                  },
                })
              }
              }
            >
              <AddIcCallIcon fontSize="small" />
              <Typography
                variant="h6"
                fontWeight={"700"}
                color={"#383838"}
                paddingLeft={"5px"}
                textTransform={"none"}
                fontSize={"16px"}
              >
                Audio
              </Typography>
            </Button>
            <Button
              sx={{
                color: "#EB008B",
                backgroundColor: "#FFE7F5",
                border: "hidden",
                "&:hover": {
                  backgroundColor: "#FFE6F0",
                },
              }}
              onClick={() => {
                navigate(ChatsConfig.path, {
                  state: expertDetail,
                });
              }}
            >
              <ChatIcon fontSize="small" />
              <Typography
                variant="h6"
                fontWeight={"700"}
                color={"#383838"}
                paddingLeft={"5px"}
                textTransform={"none"}
                fontSize={"16px"}
              >
                Chat
              </Typography>
            </Button>
          </ButtonGroup>
        </Card>
      </Stack>
    </Box>
  );
};
export default expertProfileCard;
