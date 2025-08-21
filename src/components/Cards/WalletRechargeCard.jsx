import { Box, Typography, Stack, Button, useMediaQuery } from "@mui/material";
import Input from "../inputs/Input";

const WalletRechargeCard = ({onCancel})=>{
     const match400 = useMediaQuery("(max-width: 400px)");
    return (
      <Box
        sx={{
          width: "100%",
          backgroundColor: "#4E4E4E",
          borderRadius: "1rem",
          padding: "1.5rem",
          marginBottom:"2rem",
          marginTop:"2rem"
        }}
      >
        <Stack spacing={2}>
          <Typography
            fontWeight="400"
            fontSize={"1.3rem"}
            color="#C5C5C5"
            lineHeight={1.2}
          >
            Wallet Recharge
          </Typography>
          <Input type={"text"} placeholder={"Enter Amount"} width={match400 ? "12rem" :  "15rem"} />
          <Button
            sx={{
              backgroundColor: "#EB008B",
              color: "#FFFFFF",
              fontSize: "22px",
              padding: "0.4rem 1.5rem",
              borderRadius: "0.7rem",
              textTransform: "none",
            }}
          >
            Proceed to Pay
          </Button>
          <Button
            sx={{
              backgroundColor: "#EB008B",
              color: "#FFFFFF",
              fontSize: "22px",
              padding: "0.4rem 1.5rem",
              //width: "-webkit-fill-available",
              borderRadius: "0.7rem",
              textTransform: "none",
            }}
            onClick={onCancel}
          >
            Cancel
          </Button>
        </Stack>
      </Box>
    );
}

export default WalletRechargeCard;