import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  IconButton,
  Stack,
  Typography,
  Avatar,
  Snackbar,
  Alert,
  useMediaQuery,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import Peer from "peerjs";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import { user } from "../../../Api/apiConfigs";
import WaitingModal from "../../../components/AcVcCalls/Modal";
import { roles } from "../../../roles";
import { sendMessage } from "../../../stores/features/webSocketThunk";
import Header from "../../../components/header/Header";
import Footer from "../../../components/footer/Footer";
import AudioGif from "../../../assets/audio.gif";
import RecordRTC from "recordrtc";
import EndCallModal from "../../../components/AcVcCalls/EndCallModal";

const config = {
  iceServers: [
      {
        urls: "stun:stun.relay.metered.ca:80",
      },
      {
        urls: "turn:global.relay.metered.ca:80",
        username: "451ab61d6c9b5d12a2e3a707",
        credential: "iomOZSltRTLrU6Lj",
      },
      {
        urls: "turn:global.relay.metered.ca:80?transport=tcp",
        username: "451ab61d6c9b5d12a2e3a707",
        credential: "iomOZSltRTLrU6Lj",
      },
      {
        urls: "turn:global.relay.metered.ca:443",
        username: "451ab61d6c9b5d12a2e3a707",
        credential: "iomOZSltRTLrU6Lj",
      },
      {
        urls: "turns:global.relay.metered.ca:443?transport=tcp",
        username: "451ab61d6c9b5d12a2e3a707",
        credential: "iomOZSltRTLrU6Lj",
      },
  ],
};

const AudioCall = () => {
  const [micOn, setMicOn] = useState(true);
  const [open, setOpen] = useState(true);
  const [isSpeakingExpert, setIsSpeakingExpert] = useState(false);
  const [isSpeakingClient, setIsSpeakingClient] = useState(false);
  const [remoteStreamStarted, setRemoteStreamStarted] = useState(false);
  const [recording, setRecording] = useState(false);
  const [audioChunks, setAudioChunks] = useState([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const match650 = useMediaQuery("(max-width: 650px)");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const messages = useSelector((state) => state.websocket.messages);
  const [isCallEnded, setIsCallEnded] = useState(false);

  const [peerId, setPeerId] = useState("");
  const [remotePeerId, setRemotePeerId] = useState("");
  const [myStream, setMyStream] = useState(null);
  const peerInstance = useRef(null);
  const audioRef = useRef(null);
  const recorder = useRef(null);

  const [callTime, setCallTime] = useState(0);
  const [callTimer, setCallTimer] = useState(null);


  const audioContext = useRef(new (window.AudioContext || window.webkitAudioContext)());
  const destination = useRef(audioContext.current.createMediaStreamDestination());

  const { peerObj, userDetail } = location.state;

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
          callType: "audio",
        })
      );
    }
  }, [peerId, user.type, dispatch, location.state.toCall]);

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
    // const handlePopState = () => {
    //   toggleAudio(false);
    //   stopRecording();
    //   console.log("pop state is running")
    //   if (user.type === roles.expert) {
    //     dispatch(
    //       sendMessage({
    //         type: "call-status",
    //         status: "ended",
    //         toCall: peerObj.peerId,
    //       })
    //     );
    //     window.removeEventListener("popstate", handlePopState);
    //     window.location.reload();
    //   } else {
    //     dispatch(
    //       sendMessage({
    //         type: "call-status",
    //         status: "ended",
    //         toCall: location.state.toCall,
    //       })
          
    //     );
    //     window.removeEventListener("popstate", handlePopState);
    //     window.location.reload();
    //   }
    //   setIsCallEnded(true); 
    // };


    
  }, [messages]);

  useEffect(() => {
    const peer = new Peer(user._id, {
      host: "peer.harshjmhr.xyz",
      //port:9000,
      path: "/myapp",
      config: config,
    });
  
    peer.on("open", (id) => {
      setPeerId(id);
    });
  
    peer.on("call", (call) => {
      var getUserMedia =
        navigator.getUserMedia ||
        navigator.webkitGetUserMedia ||
        navigator.mozGetUserMedia;
  
      getUserMedia({ audio: true }, function (mediaStream) {
        call.answer(mediaStream);
        setMyStream(mediaStream);
        addStreamToAudioContext(mediaStream);
        setupLocalAudioAnalysis(mediaStream);
        call.on("stream", (remoteStream) => {
          audioRef.current.srcObject = remoteStream;
          audioRef.current.play();
          addStreamToAudioContext(remoteStream);
          setupRemoteAudioAnalysis(remoteStream);
          setRemoteStreamStarted(true);
          const timer = setInterval(() => {
            setCallTime((prevTime) => prevTime + 1);
          }, 1000);
          setCallTimer(timer);
        });
        setupRecorder();
      }, function (err) {
        console.error("Failed to get media stream:", err);
      });
    });
  
    peerInstance.current = peer;
  }, []);
  
  

  const makeCall = () => {
    var getUserMedia =
      navigator.getUserMedia ||
      navigator.webkitGetUserMedia ||
      navigator.mozGetUserMedia;

    getUserMedia({ audio: true }, function (mediaStream) {
      setMyStream(mediaStream);
      addStreamToAudioContext(mediaStream);
      setupLocalAudioAnalysis(mediaStream);
      const call = peerInstance.current.call(remotePeerId, mediaStream);
      call.on("stream", (remoteStream) => {
        audioRef.current.srcObject = remoteStream;
        audioRef.current.play();
        addStreamToAudioContext(remoteStream);
        setupRemoteAudioAnalysis(remoteStream);
        setRemoteStreamStarted(true);
        const timer = setInterval(() => {
          setCallTime((prevTime) => prevTime + 1);
        }, 1000);
        setCallTimer(timer);
      });
      
      setupRecorder();
    }, function (err) {
      console.error("Failed to get media stream:", err);
    });
  };

  useEffect(() => {
    let timer;
    if (recording) {
      timer = setInterval(() => {
        setRecordingTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(timer);
  }, [recording]);

  const setupRecorder = () => {
    recorder.current = RecordRTC(destination.current.stream, {
      type: "audio",
      mimeType: "audio/wav",
      recorderType: RecordRTC.StereoAudioRecorder,
      desiredSampRate: 16000,
      numberOfAudioChannels: 1,
    });
  };

  const startRecording = () => {
    if (recorder.current) {
      recorder.current.startRecording();
      setRecording(true);
      setNotificationOpen(true);
    }
  };

  const stopRecording = () => {
    if (recorder.current) {
      recorder.current.stopRecording(() => {
        const audioBlob = recorder.current.getBlob();
        setAudioChunks([audioBlob]);
      });
      setRecording(false);
      setNotificationOpen(false);
    }
  };

  const downloadRecording = () => {
    const blob = new Blob(audioChunks, { type: "audio/wav" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = url;
    a.download = "audio_call_recording.wav";
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const setupLocalAudioAnalysis = (stream) => {
    const audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);

    source.connect(analyser);
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const checkAudioActivity = () => {
      analyser.getByteFrequencyData(dataArray);
      const maxVolume = Math.max(...dataArray);
      setIsSpeakingExpert(maxVolume > 100);
      requestAnimationFrame(checkAudioActivity);
    };
    checkAudioActivity();
  };

  const setupRemoteAudioAnalysis = (stream) => {
    const audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);

    source.connect(analyser);
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const checkAudioActivity = () => {
      analyser.getByteFrequencyData(dataArray);
      const maxVolume = Math.max(...dataArray);
      setIsSpeakingClient(maxVolume > 100);
      requestAnimationFrame(checkAudioActivity);
    };
    checkAudioActivity();
  };

  const addStreamToAudioContext = (stream) => {
    const source = audioContext.current.createMediaStreamSource(stream);
    source.connect(destination.current);
  };

  const toggleAudio = (enabled) => {
    if (myStream) {
      myStream.getAudioTracks()[0].enabled = enabled;
    }
  };

  const handleMicToggle = () => {
    setMicOn(!micOn);
    toggleAudio(!micOn);
  };

  const handleEndCall = () => {
    toggleAudio(false);
    stopRecording();
    clearInterval(callTimer);
    if (user.type === roles.expert) {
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
    // window.location.reload();
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };
  const formatCallTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <Box width={"100%"}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "30rem",
          backgroundColor: "#000000",
          color: "#fff",
        }}
      >
        <WaitingModal
          open={open && !remoteStreamStarted}
          setOpen={setOpen}
          makeCall={makeCall}
          isIdTrue={peerId === user._id}
          remoteStreamStarted={remoteStreamStarted}
        />
        <EndCallModal open={isCallEnded} setOpen={setIsCallEnded} callTime={formatCallTime(callTime)} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            maxWidth: "800px",
            mb: 4,
            "@media (max-width: 700px)": {
              flexDirection: "column",
            },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              margin: "2rem",
            }}
          >
            <Avatar
              src={JSON.parse(localStorage.getItem("USER"))?.profileUrl}
              sx={{
                width: 120,
                height: 120,
                border: isSpeakingExpert
                  ? "4px solid #e91e63"
                  : "4px solid #333",
              }}
            />
            <Typography mt={2}>
              {JSON.parse(localStorage.getItem("USER"))?.name}
            </Typography>
          </Box>
          <Box
            minWidth={"20rem"}
            minHeight={"10rem"}
            display={"flex"}
            justifyContent={"center"}
          >
            {(isSpeakingExpert || isSpeakingClient) && (
              <img
                src={AudioGif}
                alt="Wave Animation"
                style={{ width: "200px" }}
              />
            )}
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar
              src={location?.state?.profilePhoto || userDetail.profileUrl}
              sx={{
                width: 120,
                height: 120,
                border: isSpeakingClient
                  ? "4px solid #e91e63"
                  : "4px solid #333",
              }}
            />
            <Typography mt={2}>
              {location?.state?.name || userDetail.name}
            </Typography>
          </Box>
        </Box>
        <Stack
          direction={match650 ? "column" : "row"}
          alignItems={"center"}
          gap={"1rem"}
          m={"2rem"}
        >
          <IconButton onClick={handleMicToggle} sx={{ color: "#fff", mt: 1 }}>
            {micOn ? <MicIcon /> : <MicOffIcon />}
          </IconButton>
          <Button
            variant="contained"
            color="error"
            sx={{
              borderRadius: "50px",
              height: "30px",
            }}
            onClick={handleEndCall}
          >
            End Call
          </Button>
          <Button
            variant="contained"
            color="primary"
            sx={{
              borderRadius: "50px",
              height: "30px",
              textTransform: "none",
            }}
            onClick={recording ? stopRecording : startRecording}
          >
            {recording ? "Stop Recording" : "Start Recording"}
          </Button>
          {!recording && audioChunks.length > 0 && (
            <Button
              variant="contained"
              color="secondary"
              sx={{
                borderRadius: "50px",
                height: "30px",
                textTransform: "none",
              }}
              onClick={downloadRecording}
            >
              Download Recording
            </Button>
          )}
        </Stack>
          {recording && (
          <Typography variant="h6" color="error" sx={{ mt: 2, mb: 1 }}>
            Recording... {formatTime(recordingTime)}
          </Typography>
        )}
        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        Call Time: {formatCallTime(callTime)}
        </Typography>

        <Snackbar
          open={notificationOpen}
          autoHideDuration={2000}
          onClose={() => setNotificationOpen(false)}
        >
          <Alert severity="info">Recording Started</Alert>
        </Snackbar>
        <audio ref={audioRef} style={{ display: "none" }}></audio>
      </Box>
    </Box>
  );
};

export default AudioCall;
