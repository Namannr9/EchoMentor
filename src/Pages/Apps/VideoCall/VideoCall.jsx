import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import ScreenShareIcon from "@mui/icons-material/ScreenShare";
import StopScreenShareIcon from "@mui/icons-material/StopScreenShare";
import VideocamIcon from "@mui/icons-material/Videocam";
import VideocamOffIcon from "@mui/icons-material/VideocamOff";
import {
  Box,
  Button,
  IconButton,
  Stack,
  styled,
  useMediaQuery,
  Typography
} from "@mui/material";
import Peer from "peerjs";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import RecordRTC from "recordrtc";
import { user } from "../../../Api/apiConfigs";
import WaitingModal from "../../../components/AcVcCalls/Modal";
import { roles } from "../../../roles";
import { sendMessage } from "../../../stores/features/webSocketThunk";
import {
  Container,
  Controls,
  EndCallButton,
  VideoBox,
  VideoContainer,
} from "./VideoCallStyles";
import EndCallModal from "../../../components/AcVcCalls/EndCallModal";

const CustomButton = styled(Button)({
  background: "linear-gradient(45deg, #eb008b 30%, #FFFFFF 90%)",
  border: 0,
  borderRadius: 10,
  boxShadow: "0 3px 5px 2px rgba(235, 0, 139, .3)",
  color: "Black",
  fontWeight:"700",
  fontSize:"1rem",  
  height: 48,
  padding: "0 30px",
  "&:hover": {
    background: "linear-gradient(45deg, #FFFFFF 30%, #eb008b 90%)",
  },
});
const TimerBox = styled(Box)({
  fontSize: "1.5rem",
  fontWeight: 600,
  color: "#333",
});

const config = {
  iceServers: [
    {
      urls: "stun:stun.relay.metered.ca:80",
    },
    {
      urls: "turn:global.relay.metered.ca:80",
      username: "9e8de903b32644611fefb210",
      credential: "RKKSelMmrl1Tail+",
    },
    {
      urls: "turn:global.relay.metered.ca:80?transport=tcp",
      username: "9e8de903b32644611fefb210",
      credential: "RKKSelMmrl1Tail+",
    },
    {
      urls: "turn:global.relay.metered.ca:443",
      username: "9e8de903b32644611fefb210",
      credential: "RKKSelMmrl1Tail+",
    },
    {
      urls: "turns:global.relay.metered.ca:443?transport=tcp",
      username: "9e8de903b32644611fefb210",
      credential: "RKKSelMmrl1Tail+",
    },
  ],
};

const VideoCall = () => {
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [open, setOpen] = useState(true);
  const [remoteStreamStarted, setRemoteStreamStarted] = useState(false);
  const [recording, setRecording] = useState(false);
  const [screenStream, setScreenStream] = useState(null);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [time, setTime] = useState(0);
  const [timerInterval, setTimerInterval] = useState(null);
  const [callTime, setCallTime] = useState(0);
  const [callTimer, setCallTimer] = useState(null);

  const dispatch = useDispatch();
  const messages = useSelector((state) => state.websocket.messages);
  const location = useLocation();
  const navigate = useNavigate();
  const match650 = useMediaQuery("(max-width: 650px)");
  const { peerObj } = location.state;

  const handleMicToggle = () => {
    setMicOn(!micOn);
    toggleAudio(!micOn);
  };

  const handleVideoToggle = () => {
    setVideoOn(!videoOn);
    toggleVideo(!videoOn);
  };

  const handleScreenShareToggle = () => {
    if (screenSharing) {
      stopScreenSharing();
    } else {
      startScreenSharing();
    }
  };
  const [peerId, setPeerId] = useState("");
  const [remotePeerId, setRemotePeerId] = useState("");
  const [openEndCallModal, setOpenEndCallModal] = useState(false);
  const [myStream, setMyStream] = useState(null);
  const [isCallEnded, setIsCallEnded] = useState(false);
  const remoteVideoRef = useRef(null);
  const currentUserVideoRef = useRef(null);
  const peerInstance = useRef(null);

  // Recording refs
  const recorder = useRef(null);

  useEffect(() => {
    if (user.type === roles.expert && peerId !== "") {
      setRemotePeerId(peerObj.peerId);
    }
    if (user.type === roles.user && peerId !== "") {
      dispatch(
        sendMessage({
          type: "call",
          peerId: peerId,
          toCall: location.state.toCall,
          callType: "video",
        })
      );
    }
  }, [peerId]);
  useEffect(() => {
    const handleUnload = (event) => {
      
      toggleAudio(false);
      stopRecording();
      clearInterval(callTimer);
      console.log("unload is running")
      if (user.type === roles.expert) {
        dispatch(
          sendMessage({
            type: "call-status",
            status: "ended",
            toCall: peerObj.peerId,
          })
        );
      } 
      else 
      {
        dispatch(
          sendMessage({
            type: "call-status",
            status: "ended",
            toCall: location.state.toCall,
          })
          
        );
      }
      window.removeEventListener("popstate", handleUnload);
      window.removeEventListener("beforeunload", handleUnload);
      window.location.reload();
    };

    window.addEventListener("popstate", handleUnload);
    window.addEventListener("beforeunload", handleUnload);
    if (messages?.status == "ended" && messages?.type == "call-status") {
      
      console.log("removing listner")
      window.removeEventListener("popstate", handleUnload);
      window.removeEventListener("beforeunload", handleUnload);
      setIsCallEnded(true);
      clearInterval(callTimer);
      //window.location.reload();
    } else {
      setIsCallEnded(false);
     
    }   
  }, [messages]);

  useEffect(() => {
    const peer = new Peer(user._id, {
      host: "peer.harshjmhr.xyz",
      //port: 9000,
      path: "/myapp",
      config: config,
    });

    peer.on("open", (id) => {
      setPeerId(id);
    });

    peer.on("call", (call) => {
      const getUserMedia =
        navigator.getUserMedia ||
        navigator.webkitGetUserMedia ||
        navigator.mozGetUserMedia;

      getUserMedia({ video: true, audio: true }, (mediaStream) => {
        currentUserVideoRef.current.srcObject = mediaStream;
        currentUserVideoRef.current.play();
        call.answer(mediaStream);
        setMyStream(mediaStream);
        call.on("stream", function (remoteStream) {
          remoteVideoRef.current.srcObject = remoteStream;
          remoteVideoRef.current.play();
          setRemoteStreamStarted(true);
          const timer = setInterval(() => {
            setCallTime((prevTime) => prevTime + 1);
          }, 1000);
          setCallTimer(timer);
        });
      });
    });

    peerInstance.current = peer;
  }, []);

  const makeCall = () => {
    const getUserMedia =
      navigator.getUserMedia ||
      navigator.webkitGetUserMedia ||
      navigator.mozGetUserMedia;

    getUserMedia({ video: true, audio: true }, (mediaStream) => {
      currentUserVideoRef.current.srcObject = mediaStream;
      currentUserVideoRef.current.play();
      setMyStream(mediaStream);
      const call = peerInstance.current.call(remotePeerId, mediaStream);
      call.on("stream", (remoteStream) => {
        remoteVideoRef.current.srcObject = remoteStream;
        remoteVideoRef.current.play();
        setRemoteStreamStarted(true);
        const timer = setInterval(() => {
          setCallTime((prevTime) => prevTime + 1);
        }, 1000);
        setCallTimer(timer);
      });
    });
  };

  const handleEndCall = () => {
    toggleVideo(false);
    toggleAudio(false);
    stopRecording();
    clearInterval(callTimer);
    if (user.type == roles.expert) {
      dispatch(
        sendMessage({
          type: "call-status",
          status: "ended",
          toCall: peerObj.peerId,
        })
      );
    } else {
      dispatch(
        sendMessage({
          type: "call-status",
          status: "ended",
          toCall: location.state.toCall,
        })
      );
    }
    setIsCallEnded(true);
    //window.location.reload();
  };

  const startScreenSharing = async () => {
    try {
      if (navigator.mediaDevices.getDisplayMedia) {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
        });
        if (myStream) {
          myStream.getVideoTracks().forEach((track) => track.stop());
        }
        screenStream.getVideoTracks()[0].onended = () => {
          stopScreenSharing();
        };
        setMyStream(screenStream);
        updateStream(screenStream);
        currentUserVideoRef.current.srcObject = screenStream;
        currentUserVideoRef.current.play();
        setScreenSharing(true);
      } else {
        alert("Screen sharing is not supported on this device.");
      }
    } catch (error) {
      console.error("Error starting screen sharing:", error);
    }
  };

  const stopScreenSharing = async () => {
    const videoStream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    myStream.getTracks().forEach((track) => track.stop());
    setMyStream(videoStream);
    updateStream(videoStream);
    currentUserVideoRef.current.srcObject = videoStream;
    currentUserVideoRef.current.play();
    setScreenSharing(false);
  };

  const updateStream = (newStream) => {
    if (peerInstance.current && peerInstance.current.connections) {
      Object.values(peerInstance.current.connections).forEach((connections) => {
        connections.forEach((connection) => {
          if (connection.peerConnection) {
            connection.peerConnection.getSenders().forEach((sender) => {
              if (sender?.track !== null) {
                if (sender.track.kind === "video") {
                  sender.replaceTrack(newStream.getVideoTracks()[0]);
                } else if (sender.track.kind === "audio") {
                  sender.replaceTrack(newStream.getAudioTracks()[0]);
                }
              }
            });
          }
        });
      });
    }
  };

  const startRecording = async () => {
    try {
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      const screenConstraints = {
        video: {
          cursor: "always",
          ...(isMobile ? { mediaSource: "screen" } : { mediaSource: "window" }),
        },
        audio: true,
      };

      let screenStream;
      if (isMobile) {
        screenStream = await navigator.mediaDevices.getUserMedia(
          screenConstraints
        );
      } else {
        screenStream = await navigator.mediaDevices.getDisplayMedia(
          screenConstraints
        );
      }

      setScreenStream(screenStream);

      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const destination = audioContext.createMediaStreamDestination();

      const localAudioSource = audioContext.createMediaStreamSource(myStream);
      const remoteAudioSource = audioContext.createMediaStreamSource(
        remoteVideoRef.current.srcObject
      );

      localAudioSource.connect(destination);
      remoteAudioSource.connect(destination);

      const combinedStream = new MediaStream([
        ...screenStream.getVideoTracks(),
        ...destination.stream.getAudioTracks(),
        ...remoteVideoRef.current.srcObject.getVideoTracks(),
      ]);

      recorder.current = new RecordRTC(combinedStream, { type: "video" });
      recorder.current.startRecording();

      setRecording(true);
      startTimer();
    } catch (error) {
      console.error("Error starting screen recording: ", error);
    }
  };

  const stopRecording = () => {
    if (recorder.current) {
      recorder.current.stopRecording(() => {
        setRecordedBlob(recorder.current.getBlob());
      });
    }

    if (screenStream) {
      screenStream.getTracks().forEach((track) => track.stop());
    }

    setRecording(false);
    stopTimer();
  };

  const downloadRecording = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const startTimer = () => {
    setTimerInterval(
      setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000)
    );
  };

  const stopTimer = () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      setTimerInterval(null);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  const formatCallTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };
  

  const toggleVideo = (enabled) => {
    if (myStream) {
      myStream.getVideoTracks()[0].enabled = enabled;
    }
  };

  const toggleAudio = (enabled) => {
    if (myStream) {
      myStream.getAudioTracks()[0].enabled = enabled;
    }
  };
 return (
    <Container>
      <WaitingModal
        open={open && !remoteStreamStarted}
        setOpen={setOpen}
        makeCall={makeCall}
        isIdTrue={peerId === user._id}
        match650={match650}
        remoteStreamStarted={remoteStreamStarted}
      />
      <EndCallModal open={isCallEnded} setOpen={setIsCallEnded} callTime={0} />
      {!match650 ? (
        <VideoContainer>
          <VideoBox>
            <video
              ref={currentUserVideoRef}
              className="video"
              autoPlay
              muted
              playsInline
            ></video>
          </VideoBox>
          <VideoBox>
            <video
              ref={remoteVideoRef}
              className="video"
              autoPlay
              playsInline
            ></video>
          </VideoBox>
        </VideoContainer>
      ) : (
        <VideoContainer>
          <VideoBox
            id="localVideoContainer"
            style={{
              width: "6rem",
              height: "12rem",
              position: "absolute",
              top: 20,
              right: 20,
              zIndex: 999,
            }}
          >
            <video ref={currentUserVideoRef} className="video"></video>
          </VideoBox>
          <VideoBox
            id="remoteVideoContainer"
            sx={{ width: "96%", height: "100%" }}
          >
            <video ref={remoteVideoRef} className="video"></video>
          </VideoBox>
        </VideoContainer>
      )}
      <Controls>
        <Stack direction={match650 ? "column" : "row"} spacing={2} alignItems={"center"}>
          <Box><IconButton onClick={handleMicToggle}>
            {micOn ? <MicIcon /> : <MicOffIcon />}
          </IconButton>
          <IconButton onClick={handleVideoToggle}>
            {videoOn ? <VideocamIcon /> : <VideocamOffIcon />}
          </IconButton>
          <IconButton onClick={handleScreenShareToggle}>
            {screenSharing ? <StopScreenShareIcon /> : <ScreenShareIcon />}
          </IconButton>
          </Box>
          <EndCallButton onClick={handleEndCall}>End Call</EndCallButton>
          {!recording ? (
            <CustomButton onClick={startRecording}>
              Start Recording
            </CustomButton>
          ) : (
            <CustomButton onClick={stopRecording}>Stop Recording</CustomButton>
          )}
          {recording && <TimerBox>{formatTime(time)}</TimerBox>}
        </Stack>
        
      </Controls>
      <Box display={"flex"} justifyContent={"center"}>
         {recordedBlob && (
        <CustomButton
          onClick={() =>
            downloadRecording(recordedBlob, "screenRecording.webm")
          }
        >
          Download Recording
        </CustomButton>
      )}
       {/* <Typography variant="h6" sx={{ mt: 2, mb: 1 , color:"white" }}>
        Call Time: {formatCallTime(callTime)}
        </Typography> */}
         </Box>
      
    </Container>
  );
};

export default VideoCall;
