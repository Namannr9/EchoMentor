import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import LoadingButton from "../button/LoadingButton";
import { useSelector } from "react-redux";
import Button from "../button/Button";
import { useNavigate } from "react-router-dom";
import { user } from "../../Api/apiConfigs";
import { roles } from "../../roles";
import videoLoder from "../../assets/videoLoder.gif";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: "50%",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 5,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  outline: "none",
  "@media (max-width:600px)": {
    width: "60%",
    p: 3,
  },
};

const WaitingModal = ({ open, setOpen, makeCall, isIdTrue, remoteStreamStarted }) => {
  const messages = useSelector((state) => state.websocket.messages);
  const [isUserOnline, setIsUserOnline] = useState(true);
  const [status, setStatus] = useState(null);

  const navigate = useNavigate();

  const handleJoin = () => {
    console.log("setting setopen false message.status", messages.status);
    setOpen(false);
    console.log("calling makeCall function");
    makeCall();
  };

  useEffect(() => {
    if (messages?.type === "error") {
      setIsUserOnline(false);
    }
    if (messages?.type === "call-status") {
      console.log("set status for call ", messages.status);
      setStatus(messages.status);
    }
  }, [messages]);

  useEffect(() => {
    if (remoteStreamStarted) {
      setOpen(false);
    }
  }, [remoteStreamStarted, setOpen]);

  return (
    <Modal
      open={open}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      {status === "reject" ? (
        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            fontWeight={600}
            marginBottom="1rem"
            component="h2"
            sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
          >
            Oops! It seems like the expert is busy now. You can call again later. Thank you.
          </Typography>
          <Button
            variant="primary"
            onClick={() => {
              setOpen(false);
              navigate("/expert-profile");
              window.location.reload();
            }}
          >
            Go back
          </Button>
        </Box>
      ) : user?.type === roles.user ? (
        isUserOnline ? (
          <Box sx={style}>
            <Typography
              id="modal-modal-title"
              variant="h6"
              marginBottom="1rem"
              fontWeight={600}
              component="h2"
              sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
            >
              We've sent a notification to the expert. Please wait for the expert to join the call...
            </Typography>
            <img 
              src={videoLoder} 
              alt="Loading..." 
              style={{ width: 50, height: 50 }} // Set the width and height as needed
            />
          </Box>
        ) : (
          <Box sx={style}>
            <Typography
              id="modal-modal-title"
              variant="h6"
              fontWeight={600}
              marginBottom="1rem"
              component="h2"
              sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
            >
              Oops! It seems like the expert is not online. Please try again later.
            </Typography>
            <Button
              variant="primary"
              onClick={() => {
                setOpen(false);
                navigate("/expert-profile");
                window.location.reload();
              }}
            >
              Go back
            </Button>
          </Box>
        )
      ) : user.type === roles.expert ? (
        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            fontWeight={600}
            component="h2"
            marginBottom="1rem"
            sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
          >
            Waiting for the user to join...
          </Typography>
          <LoadingButton
            onClick={handleJoin}
            isLoading={isIdTrue ? false : true}
          >
            Join
          </LoadingButton>
        </Box>
      ) :  status === "ended" ? (
        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            fontWeight={600}
            marginBottom="1rem"
            component="h2"
            sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
          >
            The expert has left the call. Thank you.
          </Typography>
          <Button
            variant="primary"
            onClick={() => {
              setOpen(false);
              navigate("/expert-profile");
            }}
          >
            Go back
          </Button>
        </Box>
      ):null }
    </Modal>
  );
};

export default WaitingModal;



// This is call ring code 

// import React, { useEffect, useState } from "react";
// import Box from "@mui/material/Box";
// import Typography from "@mui/material/Typography";
// import Modal from "@mui/material/Modal";
// import LoadingButton from "../button/LoadingButton";
// import { useSelector } from "react-redux";
// import Button from "../button/Button";
// import { useNavigate } from "react-router-dom";
// import { user } from "../../Api/apiConfigs";
// import { roles } from "../../roles";
// import videoLoder from "../../assets/videoLoder.gif";
// import calling from "../../assets/calling.gif";
// import soundtrack from "../../assets/soundtrack.mp3"; // Import your soundtrack

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   maxWidth: "50%",
//   bgcolor: "background.paper",
//   boxShadow: 24,
//   p: 4,
//   borderRadius: 5,
//   display: "flex",
//   flexDirection: "column",
//   alignItems: "center",
//   outline: "none",
//   "@media (max-width:600px)": {
//     width: "60%",
//     p: 3,
//   },
// };

// const WaitingModal = ({
//   open,
//   setOpen,
//   makeCall,
//   isIdTrue,
//   remoteStreamStarted,
// }) => {
//   const messages = useSelector((state) => state.websocket.messages);
//   const [isUserOnline, setIsUserOnline] = useState(true);
//   const [status, setStatus] = useState(null);
//   const navigate = useNavigate();

//   const handleJoin = () => {
//     console.log("setting setopen false message.status", messages.status);
//     setOpen(false);
//     console.log("calling makeCall function");
//     makeCall();
//   };

//   useEffect(() => {
//     if (messages?.type === "error") {
//       setIsUserOnline(false);
//     }
//     if (messages?.type === "call-status") {
//       console.log("set status for call ", messages.status);
//       setStatus(messages.status);
//     }
//   }, [messages]);

//   useEffect(() => {
//     if (remoteStreamStarted) {
//       setOpen(false);
//     }
//   }, [remoteStreamStarted, setOpen]);

//   useEffect(() => {
//     const audio = new Audio(soundtrack);

//     if (open && isUserOnline) {
//       audio.play();
//     } else {
//       audio.pause();
//       audio.currentTime = 0; // Reset the audio to the beginning
//     }

//     return () => {
//       audio.pause();
//       audio.currentTime = 0;
//     };
//   }, [open, isUserOnline]);

//   return (
//     <Modal
//       open={open}
//       aria-labelledby="modal-modal-title"
//       aria-describedby="modal-modal-description"
//     >
//       {status === "reject" ? (
//         <Box sx={style}>
//           <Typography
//             id="modal-modal-title"
//             variant="h6"
//             fontWeight={600}
//             marginBottom="1rem"
//             component="h2"
//             sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
//           >
//             Oops! It seems like the expert is busy now. You can call again
//             later. Thank you.
//           </Typography>
//           <Button
//             variant="primary"
//             onClick={() => {
//               setOpen(false);
//               navigate("/expert-profile");
//               window.location.reload();
//             }}
//           >
//             Go back
//           </Button>
//         </Box>
//       ) : user?.type === roles.user ? (
//         isUserOnline ? (
//           <Box
//             sx={{
//               position: "absolute",
//               width: "100%",
//               height: "100%",
//               //top: "40%",
//               //left: "40%",

//               background: "#0000009e",
//             }}
//           >
//             {/* <Typography
//               id="modal-modal-title"
//               variant="h6"
//               marginBottom="1rem"
//               fontWeight={600}
//               component="h2"
//               sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
//             >
//               We've sent a notification to the expert. Please wait for the expert to join the call...
//             </Typography> */}
//             <Box
//               sx={{
//                 position: "absolute",
//                 top: "40%",
//                 left: "40%",
//                 display: "flex",
//                 flexDirection:"column",
//                 alignItems: "center",
//               }}
//             >
//               <Typography
//                 id="modal-modal-title"
//                 variant="h6"
//                 marginBottom="1rem"
//                 color="white"
//                 fontSize="3rem"
//                 fontWeight={600}
//                 component="h2"
//                 sx={{ "@media (max-width:600px)": { fontSize: "2rem" } }}
//               >
//                 Calling...
//               </Typography>
//               <img
//                 src={calling}
//                 alt="Loading..."
//                 style={{ width: 80, height: 80,"@media (max-width:600px)": { width:50,height:50 } }} // Set the width and height as needed
//               />
//             </Box>
//           </Box>
//         ) : (
//           <Box sx={style}>
//             <Typography
//               id="modal-modal-title"
//               variant="h6"
//               fontWeight={600}
//               marginBottom="1rem"
//               component="h2"
//               sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
//             >
//               Oops! It seems like the expert is not online. Please try again
//               later.
//             </Typography>
//             <Button
//               variant="primary"
//               onClick={() => {
//                 setOpen(false);
//                 navigate("/expert-profile");
//                 window.location.reload();
//               }}
//             >
//               Go back
//             </Button>
//           </Box>
//         )
//       ) : user.type === roles.expert ? (
//         <Box sx={style}>
//           <Typography
//             id="modal-modal-title"
//             variant="h6"
//             fontWeight={600}
//             component="h2"
//             marginBottom="1rem"
//             sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
//           >
//             Waiting for the user to join...
//           </Typography>
//           <LoadingButton
//             onClick={handleJoin}
//             isLoading={isIdTrue ? false : true}
//           >
//             Join
//           </LoadingButton>
//         </Box>
//       ) : status === "ended" ? (
//         <Box sx={style}>
//           <Typography
//             id="modal-modal-title"
//             variant="h6"
//             fontWeight={600}
//             marginBottom="1rem"
//             component="h2"
//             sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
//           >
//             The expert has left the call. Thank you.
//           </Typography>
//           <Button
//             variant="primary"
//             onClick={() => {
//               setOpen(false);
//               navigate("/expert-profile");
//             }}
//           >
//             Go back
//           </Button>
//         </Box>
//       ) : null}
//     </Modal>
//   );
// };

// export default WaitingModal;

