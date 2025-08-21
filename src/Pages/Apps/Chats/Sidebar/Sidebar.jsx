import React, { useEffect, useState, useRef } from "react";
import { Avatar, Box, Stack, useMediaQuery, Typography } from "@mui/material";
import { ChatCallButton } from "./Sidebar.styles";
import ChatCard from "../../../../components/Cards/ChatCard";
import CallCard from "../../../../components/Cards/CallCard";
import instance from "../../../../Api/apiConfigs";
import moment from "moment";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Sidebar = ({
  onCardClick,
  onViewChange,
  chats,
  setChats,
  setChat,
  currentChat,
  setCurrentChat,
  unreadCounts,
  messages,
  load,
}) => {
  const [activeCard, setActiveCard] = useState(null);
  const [view, setView] = useState("chats");
  const [loading, setLoading] = useState(true);
  const [noData, setNoData] = useState(true);
  const match500 = useMediaQuery("(max-width: 500px)");
  const match760 = useMediaQuery("(max-width: 760px)");
  const renderCount = useRef(0);

  const getChat = async (receiverId) => {
    console.log("get chat of side bar")
    try {
      const response = await instance.get(`/chat/get/${receiverId}`, {
        limit: 10,
        page: 1,
      });
      if (response?.status === 200) {
        setChat(response?.data?.data?.chats.reverse());
        setLoading(false);
        setNoData(false);
      }
    } catch (error) {
      setLoading(false);
      return error;
    }
  };

  useEffect(() => {
    //if (Object.keys(currentChat).length === 0) setNoData(true);
    //else setNoData(false);
    //console.log("value of load ",load)
    setLoading(load)  
    //console.log("current chats",currentChat)
    if (currentChat?.personData?.id) {
      // if (renderCount.current <1) setLoading(true);
      // renderCount.current+=1;
      getChat(currentChat?.personData?.id);
    }
  }, [currentChat]);

 

  //console.log("chats ",chats)

  useEffect(() => {
    if(match760) return;
    //console.log("messages in side bar ", messages);
    if (messages?.callBy) {
      const callById = messages.callBy;
      const chatWithCallBy = chats.find(
        (chat) => chat.personData.id === callById
      );

      if (chatWithCallBy) {
        //console.log("Found chat:", chatWithCallBy);
        toast.dismiss();
        toast.info(
          <div>
            <Stack
              gap="1"
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "row",
              }}
            >
              <Avatar
                src={chatWithCallBy?.personData?.profileUrl}
                alt="Profile"
                sx={{ width: 50, height: 50 }}
              />
              <strong style={{ margin: "1rem", color: "#000000" }}>
                {chatWithCallBy?.personData?.name}
              </strong>
            </Stack>
            <p>{messages?.message}</p>
            <small>{moment(messages?.sentTime).format("hh:mm A")}</small>
          </div>,
          {
            icon: false,
            position: "bottom-right",
            autoClose: 1500,
            toastStyle: { width: "10rem" },
          }
        );
      } else {
        console.log("No chat found with the callBy id:", callById);
      }
    }
  }, [messages]);

  const handleCardClick = (item) => {
    setActiveCard(item?.personData?.name);
    setCurrentChat(item);
    getChat(item?.personData?.id);
    onCardClick(item);
  };

  const handleViewChange = (newView) => {
    setView(newView);
    onViewChange(newView);
  };

  const sortedChats = [...chats].sort(
    (a, b) => new Date(b.sentTime) - new Date(a.sentTime)
  );

  return (
    <Box
      sx={{
        maxWidth: "100%",
        minHeight: "52rem",
        backgroundColor: "#FFF8FC",
        padding: "1rem",
        borderRadius: "10px",
      }}
    >
      <ToastContainer
        position="bottom-right"
        toastStyle={{ width: match500 ? "20rem" : "auto" }}
      />
      <Box
        sx={{
          maxWidth: "25.875rem",
          height: "57px",
          border: "1px solid #F8DEED",
          borderRadius: "15px",
          padding: "0.2rem",
        }}
      >
        <Stack direction={"row"} p={"0.2rem"}>
          <ChatCallButton
            onClick={() => handleViewChange("chats")}
            isactive={view === "chats"}
          >
            Chats
          </ChatCallButton>
          <ChatCallButton
            onClick={() => handleViewChange("calls")}
            isactive={view === "calls"}
          >
            Calls
          </ChatCallButton>
        </Stack>
      </Box>
      <Box
        sx={{
          maxWidth: "414px",
          height: "46.188rem",
          backgroundColor: "#FFFFFF",
          borderRadius: "5px",
          marginTop: "1.5rem",
          overflowY: "auto",
        }}
      >
        {!loading &&Object.keys(currentChat ?? {}).length===0 && chats?.length===0? (
          <Stack
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
            sx={{ height: "100%" }}
          >
            <Typography variant="body1">No New Chats</Typography>
          </Stack>
        ) : (
          <Box pt={"0.6rem"}>
            {view === "chats" &&
              (loading
                ? Array.from(new Array(7)).map((_, index) => (
                    <ChatCard key={index} loading={loading} />
                  ))
                : sortedChats.map((item, idx) => (
                    <ChatCard
                      key={idx}
                      name={item?.personData?.name}
                      dateTime={moment(item?.sentTime).format("hh:mm A")}
                      isactive={
                        currentChat?.personData?.id === item?.personData?.id
                      }
                      message={item?.lastMessage}
                      pfp={item?.personData?.profileUrl}
                      onClick={() => handleCardClick(item)}
                      unreadCount={
                        (unreadCounts[item?.personData?.id] ?? 0)
                      }
                      item={item?.unreadCount ?? 0}
                      loading={loading}
                    />
                  )))}
            {view === "calls" &&
              sortedChats.map((item) => (
                <CallCard
                  key={item.name}
                  name={item?.personData?.name}
                  dateTime={moment(item?.sentTime).format("hh:mm A")}
                  isactive={activeCard === item?.personData?.name}
                  pfp={item?.personData?.profileUrl}
                  video={true}
                />
              ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Sidebar;
