import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import React from "react";
import Button from "../button/Button";
import { useNavigate } from "react-router-dom";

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

const EndCallModal = ({ open, setOpen, callTime }) => {
  const navigate = useNavigate();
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
          marginBottom="1rem"
          component="h2"
          sx={{ "@media (max-width:600px)": { fontSize: "1rem" } }}
        >
          Thank you for the call. The session has now ended. Have a great day!
        </Typography>
        {callTime !== 0 && (
          <Typography id="modal-modal-description" sx={{ mt: 1, mb: 1 }}>
            Total Call Time: {callTime}
          </Typography>
        )}

        <Button
          variant="primary"
          onClick={() => {
            setOpen(false);
            navigate('/');
            window.location.reload();
          }}
        >
          Back to home
        </Button>
      </Box>
    </Modal>
  );
};

export default EndCallModal;
