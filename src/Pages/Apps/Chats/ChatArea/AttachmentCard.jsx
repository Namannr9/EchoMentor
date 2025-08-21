import { Stack, Typography, Card, CardContent } from "@mui/material";
import AttachFileIcon from "@mui/icons-material/AttachFile";

const AttachmentCard = () => {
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
            <AttachFileIcon
              sx={{
                fontSize: "1.25rem",
                padding: "0.35rem",
                background: "#565656",
                borderRadius: "50px",
                color: "white",
                rotate: "90deg",
              }}
            />
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: "500",
                color: "#000000",
              }}
            >
              My Personal D...
            </Typography>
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

export default AttachmentCard;
