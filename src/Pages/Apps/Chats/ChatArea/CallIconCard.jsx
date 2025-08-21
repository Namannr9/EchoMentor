import {
  Stack,
  Typography,
  Card,
  CardContent,
} from "@mui/material";
import AddIcCallRoundedIcon from "@mui/icons-material/AddIcCallRounded";
import VideoCallRoundedIcon from "@mui/icons-material/VideoCallRounded";


const CallIconCard = () => {
  return (
    <Stack width={"inherit"} alignItems={"flex-end"}>
      <Card
        sx={{
          width: "254px",
          borderRadius: "10px",
          backgroundColor: "#FFE0F2",
          boxShadow: "none",
        }}
      >
        <CardContent
          sx={{ padding: "0.5rem !important", width: "fit-content" }}
        >
          <Stack
            direction={"row"}
            sx={{
              backgroundColor: "#FFE8F6",
              padding: "15px 35px 15px 15px",
              borderRadius: "5px",
              gap: "1rem",
              alignItems: "center",
            }}
          >
            <AddIcCallRoundedIcon sx={{ fontSize: "2.25rem" }} />
            {/* <VideoCallRoundedIcon sx={{ fontSize: "2.25rem" }} /> */}
            <Stack direction={"column"}>
              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#000000",
                }}
              >
                Outgoing Call
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: "700",
                  color: "#000000",
                  textAlign: "left",
                }}
              >
                8m 32s
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
        <Stack>
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: "600",
              color: "#929292",
              margin: "-22px 8px 8px 0px",
              textAlign: "right",
            }}
          >
            19:58
          </Typography>
        </Stack>
      </Card>
    </Stack>
  );
};

export default CallIconCard;
