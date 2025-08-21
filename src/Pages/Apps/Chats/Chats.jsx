import {
  Badge,
  Box,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { styled } from "@mui/system";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import instance, { user } from "../../../Api/apiConfigs";
import AttachmentCard from "./ChatArea/AttachmentCard";
import CallCardHeader from "./ChatArea/CallCardHeader";
import CallIconCard from "./ChatArea/CallIconCard";
import ChatHeader from "./ChatArea/ChatHeader";
import ChatInput from "./ChatArea/ChatInput";
import ChatReceiver from "./ChatArea/ChatReceiver";
import ChatSender from "./ChatArea/ChatSender";
import Sidebar from "./Sidebar/Sidebar";
import popupSound from "../../../assets/popupSound.mp3";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ChatArea = styled(Paper)({
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  backgroundColor: "#FFF8FC",
});

const MessageList = styled("div")(({ theme }) => ({
  flexGrow: 1,
  overflowY: "auto",
  padding: theme.spacing(2),
  scrollbarWidth: "none",
  msOverflowStyle: "none",
  "&::-webkit-scrollbar": {
    width: "0.4em",
    opacity: 0,
  },
  "&:hover::-webkit-scrollbar": {
    opacity: 1,
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    borderRadius: "10px",
  },
}));

function Chats() {
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [currentView, setCurrentView] = useState("chats");
  const match760 = useMediaQuery("(max-width: 760px)");

  const [chats, setChats] = useState([]);
  const [chat, setChat] = useState([]);
  const [currentChat, setCurrentChat] = useState({});
  const [page, setPage] = useState(1);
  const [currPage, setCurrPage] = useState(1);
  const [totalPage, setTotalPage] = useState();
  const [loading, setLoading] = useState(true);
  const [chatLoading, setChatLoading] = useState(false);
  const [isMessageSent, setIsMessageSent] = useState(false);
  const [unreadCounts, setUnreadCounts] = useState(0);

  const messages = useSelector((state) => state.websocket.messages);

  const location = useLocation();

  const messageListRef = useRef(null);
  const audioRef = useRef(null); // Ref for the audio element

  const scrollToBottom = () => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  };

  const loadMoreChats = async () => {
    if (chatLoading) return;
    setChatLoading(true);
    try {
      const prevScrollHeight = messageListRef.current.scrollHeight;
      const prevScrollTop = messageListRef.current.scrollTop;

      const response = await instance.get(
        `/chat/get/${currentChat?.personData.id}`,
        {
          params: { limit: 10, page: page + 1 },
        }
      );
      if (response.status === 200) {
        setCurrPage(response.data.data.currentPage);
        setTotalPage(response.data.data.totalPages);
        setChat((prevChat) => [
          ...response.data.data.chats.reverse(),
          ...prevChat,
        ]);
        setPage((prevPage) => prevPage + 1);

        // After adding new chats, adjust the scroll position
        requestAnimationFrame(() => {
          const newScrollHeight = messageListRef.current.scrollHeight;
          messageListRef.current.scrollTop =
            prevScrollTop + (newScrollHeight - prevScrollHeight);
        });
      }
    } catch (error) {
      console.error("Failed to load more chats", error);
    } finally {
      setChatLoading(false);
    }
  };

  const handleScroll = () => {
    if (messageListRef.current.scrollTop === 0) {
      if (currPage !== totalPage) {
        loadMoreChats();
      }
    }
    const { scrollHeight, scrollTop, clientHeight } = messageListRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight <= 30;

    //console.log("isAtBottom:", isAtBottom);
    //console.log("unread count ", unreadCounts[currentChat?.personData?.id]);
    if (isAtBottom) {
      console.log("Clearing unread count for:", currentChat.personData.id);
      updateUnreadCount("MARK_ZERO");
      setUnreadCounts((prevCounts) => ({
        ...prevCounts,
        [currentChat?.personData?.id]: 0,
      }));
      // console.log(
      //   "after clearing the value ",
      //   unreadCounts[currentChat?.personData?.id]
      // );
    }
  };

  useEffect(() => {
    const messageList = messageListRef.current;
    if (messageList) {
      messageList.addEventListener("scroll", handleScroll);
      return () => {
        messageList.removeEventListener("scroll", handleScroll);
      };
    }
  }, [messageListRef.current, chat]);

  useEffect(() => {
    getChatHistory();
  }, []);

  useEffect(() => {
    if (isMessageSent) {
      scrollToBottom();
      setTimeout(() => setIsMessageSent(false), [500]);
    }
  }, [chat]);

  useEffect(() => {
    //console.log("messages ",messages)
    if (messages?.type === "chat") {
    //if (Object.keys(currentChat).length !== 0) {
        if (messages?.callBy === currentChat?.personData?.id) {
          setChat((prevChat) => [...prevChat, messages]);
          setUnreadCounts((prevCounts) => ({
            ...prevCounts,
            [messages.callBy]: (prevCounts[messages.callBy] || 0) + 1,
          }));
        } else {
          setUnreadCounts((prevCounts) => ({
            ...prevCounts,
            [messages.callBy]: (prevCounts[messages.callBy] || 0) + 1,
          }));
        }

        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat.personData.id === messages.callBy
              ? {
                  ...chat,
                  lastMessage: messages.message,
                  sentTime: messages.sentTime,
                }
              : chat
          )
        );
        if (audioRef.current) {
          audioRef.current.play();
        }
      //}
      // getChatHistory();
    }
  }, [messages]);

  
  //console.log("location state ",location.state)
  const getChatHistory = async () => {
    try {
      const response = await instance.get("/chat-history/get");
      setLoading(false);
      //setCurrentChat(response.data.data.chatHistory[0]);
      setCurrentChat({});
      //console.log("setCurrent chat ", response.data.data.chatHistory[0]);
      if (response.status === 200) {
        if (location.state !== null) {
          setChats([location.state, ...chats]);
          const isUserThere = response.data.data.chatHistory?.find(
            (item) => item?.personData?.id == location?.state?.personData?.id
          );
          if (isUserThere == undefined) {
            response.data.data.chatHistory.unshift(location.state);
            setCurrentChat(location.state);
          } else {
            setCurrentChat(isUserThere);
          }
        }
        //console.log("history ",response?.data?.data?.chatHistory)
        setChats(response?.data?.data?.chatHistory);
      }
    } catch (error) {
      setLoading(false);
      console.error("Failed to get chat history", error);
    }
  };


  const updateUnreadCount = async (type) => {
    try {
      const res = await instance.post(
        `/chat-history/unread-count/${currentChat?.personData?.id}`,
        {
          task: type,
        }
      );

      if (res.status == 200 && type == "MARK_ZERO") {
        chats.forEach((item, index) => {
          if (item?.personData?.id === currentChat?.personData?.id) {
            chats[index] = {
              ...item,
              unreadCount: 0,
            };
          }
        });
      }
    } catch (error) {
      console.error("Failed to post chat incr", error);
    }
  };

  useEffect(() => {
    //console.log("currrent chat ",currentChat)
    if (!match760 && currentChat!==undefined && Object.keys(currentChat).length !== 0) {
      if (currentChat?.unreadCount !== 0) {
        updateUnreadCount("MARK_ZERO");
      }
    }
  }, [currentChat]);

  const handleCardClick = (item) => {
    if (match760) setSidebarVisible(false);
    setCurrentChat(item);
    setUnreadCounts((prevCounts) => ({
      ...prevCounts,
      [item.personData.id]: 0,
    }));
    setTimeout(() => {
      goToBottom();
    }, 1000);

    updateUnreadCount("MARK_ZERO");
  };

  const goToBottom = () => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  };

  const handleBackClick = () => {
    setSidebarVisible(true);
  };

  return (
    <Box>
      <audio ref={audioRef} src={popupSound} />
      <Box
        m={2}
        display={"flex"}
        flexDirection={"row"}
        justifyContent={"center"}
      >
        {sidebarVisible && (
          <Box
            p={1}
            sx={{
              "@media (max-width:1100px)": {
                width: "20rem",
              },
              "@media (max-width:760px)": {
                width: "26rem",
              },
              "@media (max-width:450px)": {
                width: "20rem",
              },
            }}
          >
            <Sidebar
              onCardClick={handleCardClick}
              onViewChange={setCurrentView}
              chats={chats}
              setChats={setChats}
              setChat={setChat}
              currentChat={currentChat}
              setCurrentChat={setCurrentChat}
              unreadCounts={unreadCounts}
              messages={messages}
              load={loading}
            />
          </Box>
        )}
        <Box
          width={sidebarVisible ? "70%" : "100%"}
          ml={1}
          p={0.5}
          display={(() => {
            if (match760) {
              return sidebarVisible ? "none" : "block";
            } else {
              return "block";
            }
          })()}
        >
          {currentView === "chats" ? (
              Object.keys(currentChat ?? {})?.length === 0 ? (
              <Stack
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
                sx={{ height: "100%" }}
              >
                <Typography variant="body1">Choose Chats</Typography>
              </Stack>
            ) : (
              <ChatArea>
                <ChatHeader
                  onBackClick={sidebarVisible ? null : handleBackClick}
                  currentChat={currentChat}
                  loading={loading}
                />
                <MessageList ref={messageListRef}>
                  {console.log(
                    "unread ",
                    unreadCounts[currentChat?.personData?.id]
                  )}
                  {chat?.map((item, idx) =>
                    item?.senderId === user._id ? (
                      <ChatSender
                        key={idx}
                        message={item?.message}
                        time={item?.sentTime}
                      />
                    ) : (
                      <ChatReceiver
                        key={idx}
                        message={item?.message}
                        time={item?.sentTime}
                      />
                    )
                  )}
                  {unreadCounts[currentChat?.personData?.id] > 0 && (
                    <Badge
                      badgeContent={unreadCounts[currentChat?.personData?.id]}
                      color="primary"
                      sx={{
                        position: "absolute",
                        bottom: 16,
                        right: 50,
                        ".MuiBadge-badge": {
                          fontSize: "15px",
                          height: "20px",
                          minWidth: "20px",
                          borderRadius: "50%",
                          paddingBottom: "3px",
                          textAlign: "center",
                        },
                      }}
                    />
                  )}
                </MessageList>

                <ChatInput
                  currChat={currentChat}
                  chat={chat}
                  setChat={setChat}
                  setIsMessageSent={setIsMessageSent}
                  getChatHistory={getChatHistory}
                  chats={chats}
                  updateUnreadCount={updateUnreadCount}
                />
              </ChatArea>
            )
          ) : (
            <ChatArea>
              <CallCardHeader
                onBackClick={sidebarVisible ? null : handleBackClick}
              />
              <MessageList ref={messageListRef}>
                <CallIconCard />
                <AttachmentCard />
              </MessageList>
              <ChatInput
                currChat={currentChat}
                chat={chat}
                setChat={setChat}
                setIsMessageSent={setIsMessageSent}
              />
            </ChatArea>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default Chats;

// import {
//   Badge,
//   Box,
//   Paper,
//   Stack,
//   Typography,
//   useMediaQuery,
// } from "@mui/material";
// import { styled } from "@mui/system";
// import React, { useEffect, useRef, useState } from "react";
// import { useSelector } from "react-redux";
// import { useLocation } from "react-router-dom";
// import instance, { user } from "../../../Api/apiConfigs";
// import AttachmentCard from "./ChatArea/AttachmentCard";
// import CallCardHeader from "./ChatArea/CallCardHeader";
// import CallIconCard from "./ChatArea/CallIconCard";
// import ChatHeader from "./ChatArea/ChatHeader";
// import ChatInput from "./ChatArea/ChatInput";
// import ChatReceiver from "./ChatArea/ChatReceiver";
// import ChatSender from "./ChatArea/ChatSender";
// import Sidebar from "./Sidebar/Sidebar";

// const ChatArea = styled(Paper)({
//   height: "100vh",
//   display: "flex",
//   flexDirection: "column",
//   justifyContent: "space-between",
//   backgroundColor: "#FFF8FC",
// });

// const MessageList = styled("div")(({ theme }) => ({
//   flexGrow: 1,
//   overflowY: "auto",
//   padding: theme.spacing(2),
//   scrollbarWidth: "none",
//   msOverflowStyle: "none",
//   "&::-webkit-scrollbar": {
//     width: "0.4em",
//     opacity: 0,
//   },
//   "&:hover::-webkit-scrollbar": {
//     opacity: 1,
//   },
//   "&::-webkit-scrollbar-thumb": {
//     backgroundColor: "rgba(0, 0, 0, 0.5)",
//     borderRadius: "10px",
//   },
// }));

// function Chats() {
//   const [sidebarVisible, setSidebarVisible] = useState(true);
//   const [currentView, setCurrentView] = useState("chats");
//   const match760 = useMediaQuery("(max-width: 760px)");

//   const [chats, setChats] = useState([]);
//   const [chat, setChat] = useState([]);
//   const [currentChat, setCurrentChat] = useState({});
//   const [page, setPage] = useState(1);
//   const [currPage, setCurrPage] = useState(1);
//   const [totalPage, setTotalPage] = useState();
//   const [loading, setLoading] = useState(false);
//   const [isMessageSent, setIsMessageSent] = useState(false);
//   const [unreadCounts, setUnreadCounts] = useState(0);

//   const messages = useSelector((state) => state.websocket.messages);

//   const location = useLocation();

//   const messageListRef = useRef(null);

//   const scrollToBottom = () => {
//     if (messageListRef.current) {
//       messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
//     }
//   };

//   const loadMoreChats = async () => {
//     if (loading) return;
//     setLoading(true);
//     try {
//       const prevScrollHeight = messageListRef.current.scrollHeight;
//       const prevScrollTop = messageListRef.current.scrollTop;

//       const response = await instance.get(
//         `/chat/get/${currentChat?.personData.id}`,
//         {
//           params: { limit: 10, page: page + 1 },
//         }
//       );
//       if (response.status === 200) {
//         setCurrPage(response.data.data.currentPage);
//         setTotalPage(response.data.data.totalPages);
//         setChat((prevChat) => [
//           ...response.data.data.chats.reverse(),
//           ...prevChat,
//         ]);
//         setPage((prevPage) => prevPage + 1);

//         // After adding new chats, adjust the scroll position
//         requestAnimationFrame(() => {
//           const newScrollHeight = messageListRef.current.scrollHeight;
//           messageListRef.current.scrollTop =
//             prevScrollTop + (newScrollHeight - prevScrollHeight);
//         });
//       }
//     } catch (error) {
//       console.error("Failed to load more chats", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleScroll = () => {
//     if (messageListRef.current.scrollTop === 0) {
//       if (currPage !== totalPage) {
//         loadMoreChats();
//       }
//     }
//     const { scrollHeight, scrollTop, clientHeight } = messageListRef.current;
//     const isAtBottom = scrollHeight - scrollTop - clientHeight <= 10;

//     console.log("isAtBottom:", isAtBottom);

//     if (isAtBottom && unreadCounts[currentChat?.personData?.id] > 0) {
//       console.log("Clearing unread count for:", currentChat.personData.id);
//       setUnreadCounts((prevCounts) => ({
//         ...prevCounts,
//         [currentChat.personData.id]: 0,
//       }));
//     }
//   };

//   useEffect(() => {
//     const messageList = messageListRef.current;
//     if (messageList) {
//       messageList.addEventListener("scroll", handleScroll);
//       return () => {
//         messageList.removeEventListener("scroll", handleScroll);
//       };
//     }
//   }, [messageListRef.current, chat]);

//   useEffect(() => {
//     getChatHistory();
//   }, []);

//   useEffect(() => {
//     if (isMessageSent) {
//       scrollToBottom();
//       setTimeout(() => setIsMessageSent(false), [500]);
//     }
//   }, [chat]);

//   useEffect(() => {
//     if (messages?.type === "chat") {
//       if (Object.keys(currentChat).length !== 0) {
//         if (messages?.callBy === currentChat?.personData.id) {
//           setChat((prevChat) => [...prevChat, messages]);
//           setUnreadCounts((prevCounts) => ({
//             ...prevCounts,
//             [messages.callBy]: (prevCounts[messages.callBy] || 0) + 1,
//           }));
//         } else {
//           setUnreadCounts((prevCounts) => ({
//             ...prevCounts,
//             [messages.callBy]: (prevCounts[messages.callBy] || 0) + 1,
//           }));
//         }

//         setChats((prevChats) =>
//           prevChats.map((chat) =>
//             chat.personData.id === messages.callBy
//               ? {
//                   ...chat,
//                   lastMessage: messages.message,
//                   sentTime: messages.sentTime,
//                 }
//               : chat
//           )
//         );
//       }
//     }
//   }, [messages]);

//   const getChatHistory = async () => {
//     try {
//       const response = await instance.get("/chat-history/get");
//       setCurrentChat(response.data.data.chatHistory[0]);
//       console.log("setCurrent chat ", response.data.data.chatHistory[0]);
//       if (response.status === 200) {
//         if (location.state !== null) {
//           setChats([location.state, ...chats]);
//           const isUserThere = response.data.data.chatHistory?.find(
//             (item) => item?.personData?.id == location?.state?.personData?.id
//           );
//           if (isUserThere == undefined) {
//             response.data.data.chatHistory.unshift(location.state);
//             setCurrentChat(location.state);
//           } else {
//             setCurrentChat(isUserThere);
//           }
//         }
//         setChats(response?.data?.data?.chatHistory);
//       }
//     } catch (error) {
//       console.error("Failed to get chat history", error);
//     }
//   };

//   const updateUnreadCount = async (type) => {
//     try {
//       const res = await instance.post(
//         `/chat-history/unread-count/${currentChat?.personData?.id}`,
//         {
//           task: type,
//         }
//       );

//       if (res.status == 200 && type == "MARK_ZERO") {
//         chats.forEach((item, index) => {
//           if (item?.personData?.id === currentChat?.personData?.id) {
//             chats[index] = {
//               ...item,
//               unreadCount: 0,
//             };
//           }
//         });
//       }
//     } catch (error) {
//       console.error("Failed to post chat incr", error);
//     }
//   };
//   const handleCardClick = (item) => {
//     if (match760) setSidebarVisible(false);
//     setUnreadCounts((prevCounts) => ({
//       ...prevCounts,
//       [item.personData.id]: 0,
//     }));
//     setCurrentChat(item);
//     setTimeout(() => {
//       goToBottom();
//     }, 100);

//     updateUnreadCount("MARK_ZERO");
//   };

//   const goToBottom = () => {
//     if (messageListRef.current) {
//       messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
//     }
//   };

//   const handleBackClick = () => {
//     setSidebarVisible(true);
//   };

//   return (
//     <Box>
//       <Box
//         m={2}
//         display={"flex"}
//         flexDirection={"row"}
//         justifyContent={"center"}
//       >
//         {sidebarVisible && (
//           <Box
//             p={1}
//             sx={{
//               "@media (max-width:1100px)": {
//                 width: "20rem",
//               },
//               "@media (max-width:760px)": {
//                 width: "26rem",
//               },
//               "@media (max-width:450px)": {
//                 width: "20rem",
//               },
//             }}
//           >
//             <Sidebar
//               onCardClick={handleCardClick}
//               onViewChange={setCurrentView}
//               chats={chats}
//               setChats={setChats}
//               setChat={setChat}
//               currentChat={currentChat}
//               setCurrentChat={setCurrentChat}
//               unreadCounts={unreadCounts}
//             />
//           </Box>
//         )}
//         <Box
//           width={sidebarVisible ? "70%" : "100%"}
//           ml={1}
//           p={0.5}
//           display={(() => {
//             if (match760) {
//               return sidebarVisible ? "none" : "block";
//             } else {
//               return "block";
//             }
//           })()}
//         >
//           {currentView === "chats" ? (
//             chats.length !== 0 && Object.keys(currentChat).length === 0 ? (
//               <Stack
//                 direction={"row"}
//                 justifyContent={"center"}
//                 alignItems={"center"}
//                 sx={{ height: "100%" }}
//               >
//                 <Typography variant="body1">Choose Chats</Typography>
//               </Stack>
//             ) : (
//               <ChatArea>
//                 <ChatHeader
//                   onBackClick={sidebarVisible ? null : handleBackClick}
//                   currentChat={currentChat}
//                 />
//                 <MessageList ref={messageListRef}>
//                   {console.log(
//                     "unread ",
//                     unreadCounts[currentChat?.personData?.id]
//                   )}
//                   {chat?.map((item, idx) =>
//                     item?.senderId === user._id ? (
//                       <ChatSender
//                         key={idx}
//                         message={item?.message}
//                         time={item?.sentTime}
//                       />
//                     ) : (
//                       <ChatReceiver
//                         key={idx}
//                         message={item?.message}
//                         time={item?.sentTime}
//                       />
//                     )
//                   )}
//                   {unreadCounts[currentChat?.personData?.id] > 0 && (
//                     <Badge
//                       badgeContent={unreadCounts[currentChat?.personData?.id]}
//                       color="primary"
//                       sx={{
//                         position: "absolute",
//                         bottom: 16,
//                         right: 50,
//                         ".MuiBadge-badge": {
//                           fontSize: "15px",
//                           height: "20px",
//                           minWidth: "20px",
//                           borderRadius: "50%",
//                           paddingBottom:"3px",
//                           textAlign: "center",
//                         },
//                       }}
//                     />
//                   )}
//                 </MessageList>

//                 <ChatInput
//                   currChat={currentChat}
//                   chat={chat}
//                   setChat={setChat}
//                   setIsMessageSent={setIsMessageSent}
//                   getChatHistory={getChatHistory}
//                   chats={chats}
//                   updateUnreadCount={updateUnreadCount}
//                 />
//               </ChatArea>
//             )
//           ) : (
//             <ChatArea>
//               <CallCardHeader
//                 onBackClick={sidebarVisible ? null : handleBackClick}
//               />
//               <MessageList ref={messageListRef}>
//                 <CallIconCard />
//                 <AttachmentCard />
//               </MessageList>
//               <ChatInput
//                 currChat={currentChat}
//                 chat={chat}
//                 setChat={setChat}
//                 setIsMessageSent={setIsMessageSent}
//               />
//             </ChatArea>
//           )}
//         </Box>
//       </Box>
//     </Box>
//   );
// }

// export default Chats;
