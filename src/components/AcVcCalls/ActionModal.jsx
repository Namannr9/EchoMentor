import { Stack } from "@mui/material";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { user } from "../../Api/apiConfigs";
import { roles } from "../../roles";
import { sendMessage } from "../../stores/features/webSocketThunk";
import { getUser } from "../../stores/slices/userSlice";
import Button from "../button/Button";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: "100%",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 5,
  outline: "none",
  "@media (max-width:600px)": {
    p: 3,
  },
};

const ActionModal = ({ open, setOpen }) => {
  const [peerObj, setPeerObj] = useState({});
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.websocket.messages);
  const userDetail = useSelector((state) => state.user.userDetail);
  const userDetailLoading = useSelector(
    (state) => state.user.userDetailLoading
  );

  const navigate = useNavigate();

  useEffect(() => {
    if (messages) {
      if (Object.keys(messages).includes("peerId")) {
        console.log("message set for peer object ", messages);
        setPeerObj(messages);
      }
      if (
        messages?.callType == "video" &&
        messages?.callBy !== "" &&
        user.type === roles.expert
      ) {
        setOpen(true);
      }
      if (
        messages?.callType == "audio" &&
        messages?.callBy !== "" &&
        user.type === roles.expert
      ) {
        setOpen(true);
      }
    }
  }, [messages]);

  const handleAccept = () => {
    dispatch(getUser({ userId: peerObj.callBy }))
      .unwrap()
      .then((fetchedUserDetail) => {
        console.log("user detail ", fetchedUserDetail.data.expert);
        if (peerObj.callType === "video") {
          navigate("/videoCall", {
            state: { peerObj, userDetail: fetchedUserDetail.data.expert },
          });
        } else if (peerObj.callType === "audio") {
          console.log(fetchedUserDetail);
          navigate("/audioCall", {
            state: { peerObj, userDetail: fetchedUserDetail.data.expert },
          });
        }
        console.log("navigate to call and dispatch the message");
        dispatch(
          sendMessage({
            type: "call-status",
            status: "accept",
            toCall: peerObj?.callBy,
          })
        );
      })
      .catch((error) => {
        console.error("Failed to fetch user details:", error);
      });
    setOpen(false);
  };

  const handleReject = () => {
    dispatch(
      sendMessage({
        type: "call-status",
        status: "reject",
        toCall: peerObj?.callBy,
      })
    );
    setOpen(false);
  };

  return (
    <Modal
      open={open}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Typography
          id="modal-modal-title"
          variant="h6"
          fontWeight={600}
          component="h2"
          sx={{
            "@media (max-width:600px)": {
              fontSize: "1rem",
            },
          }}
          marginBottom="1rem"
        >
          {`User wants to ${
            peerObj.callType === "video" ? "video" : "audio"
          } call you. Would you like to accept the call?`}
        </Typography>
        <Stack direction={"row"} spacing={2}>
          <Button onClick={handleAccept} disabled={userDetailLoading}>
            Accept
          </Button>
          <Button onClick={handleReject}>Reject</Button>
        </Stack>
      </Box>
    </Modal>
  );
};

export default ActionModal;

// import { Stack } from "@mui/material";
// import Box from "@mui/material/Box";
// import Modal from "@mui/material/Modal";
// import Typography from "@mui/material/Typography";
// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { user } from "../../Api/apiConfigs";
// import { roles } from "../../roles";
// import { sendMessage } from "../../stores/features/webSocketThunk";
// import Button from "../button/Button";
// import { useNavigate } from "react-router-dom";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   maxWidth: "100%",
//   bgcolor: "background.paper",
//   boxShadow: 24,
//   p: 4,
//   borderRadius: 5,
//   outline: "none",
//   "@media (max-width:600px)": {
//     p:3,
//   },
// };

// const ActionModal = ({ open, setOpen }) => {
//   const [peerObj, setPeerObj] = useState({});
//   const dispatch = useDispatch();
//   const messages = useSelector((state) => state.websocket.messages);

//   const navigate = useNavigate();

//   useEffect(() => {
//     if (messages) {
//       if (Object.keys(messages).includes("peerId")) {
//         console.log("message set for peer object ", messages);
//         setPeerObj(messages);
//       }
//       if (
//         Object.keys(messages).includes("callBy") &&
//         user.type == roles.expert
//       ) {
//         setOpen(true);
//       }
//     }
//   }, [messages]);

//   const handleAccept = () => {
//     console.log(" handle accept is running...");
//     if (peerObj.callType === "video") {
//       navigate("/videoCall", { state: peerObj });
//     } else if (peerObj.callType === "audio") {
//       navigate("/audioCall", { state: peerObj });
//     }
//     console.log("navigate to call and dispatch the message");
//     dispatch(
//       sendMessage({
//         type: "call-status",
//         status: "accept",
//         toCall: peerObj?.callBy,
//       })
//     );
//     setOpen(false);
//   };

//   const handleReject = () => {
//     // dispatch(
//     //   sendMessage({
//     //     type: "call-status",
//     //     status: "reject",
//     //     toCall: peerObj?.callBy,
//     //   })
//     // );
//     setOpen(false);
//   };

//   return (
//     <Modal
//       open={open}
//       aria-labelledby="modal-modal-title"
//       aria-describedby="modal-modal-description"
//     >
//       <Box sx={style}>
//         <Typography
//           id="modal-modal-title"
//           variant="h6"
//           fontWeight={600}
//           component="h2"
//           sx={{
//             "@media (max-width:600px)": {
//               fontSize: "1rem",
//             },
//           }}
//           marginBottom="1rem"
//         >
//           {`User wants to ${peerObj.callType === "video" ? "video" : "audio"} call you. Would you like to accept the call?`}
//         </Typography>
//         <Stack direction={"row"} spacing={2}>
//           <Button onClick={handleAccept}>Accept</Button>
//           <Button onClick={handleReject}>Reject</Button>
//         </Stack>
//       </Box>
//     </Modal>
//   );
// };

// export default ActionModal;
