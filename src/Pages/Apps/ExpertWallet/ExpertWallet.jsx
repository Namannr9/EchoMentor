import React from "react";
import { useState } from "react";
import { Container , ImgContainer } from "./ExpertWallet.styles";
import { useMediaQuery } from "@mui/material";
import Header from "../../../components/header/Header";
import Footer from "../../../components/footer/Footer";
import degpegWallet from "../../../assets/degpegWallet.png";
import HistoryCard from "../../../components/Cards/HistoryCard";
import {
  Box,
  Stack,
  TextareaAutosize,
  Typography,
  useTheme,
} from "@mui/material";
import Button from "@mui/material/Button";
import WithdrawPaymentCard from "../../../components/Cards/WithdrawPaymentCard";
import WithdrawHistoryCard from "../../../components/Cards/WithdrawHistoryCard";

const ExpertWallet =()=>{
    const match850 = useMediaQuery("(max-width: 850px)");
    const match400 = useMediaQuery("(max-width: 400px)");
    const match500 = useMediaQuery("(max-width: 500px)");
    const [showWalletRechargeCard, setShowWalletRechargeCard] = useState(false);

  // Toggle function to show WalletRechargeCard
  const handleButtonClick = () => {
    setShowWalletRechargeCard(true);
  };

  // Function to hide WalletRechargeCard and show button
  const handleCancelClick = () => {
    setShowWalletRechargeCard(false);
  };
    return (
      <Container>
        <Box paddingRight={match500 ? "0rem" :"3rem"} paddingLeft={match500 ? "0rem" : "3rem"}>
          <Box
            sx={{
              maxWidth: "100%",
              backgroundColor: "#EB008B",
              margin: "1rem",
              borderRadius: "1rem",
            }}
          >
            <Stack
              sx={{
                display: "flex",
                alignItems: match850 ? "center" : "flex-start",
                flexDirection: match850 ? "column" : "row",
                flexWrap: "wrap",
                justifyContent: "space-between",
              }}
            >
              <Box
                sx={{
                  padding: match400 ? "4rem" : "7rem",
                }}
              >
                <img src={degpegWallet} alt={"degpegWallet"} />
              </Box>

              <Box>
                <Stack
                  sx={{
                    direction: "column",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginLeft: match850 ? "0rem" : "-6rem",
                    marginTop: "3rem",
                  }}
                >
                  <Typography
                    fontWeight="600"
                    fontSize={"1.5rem"}
                    color="#323232"
                    lineHeight={1.2}
                  >
                    Total Earnings
                  </Typography>

                  <Stack
                    direction={"row"}
                    display={"flex"}
                    alignItems={"flex-end"}
                    justifyContent={"center"}
                  >
                    <Typography
                      fontWeight="bold"
                      fontSize={50}
                      color="#323232"
                      //lineHeight={1.2}
                    >
                      ₹
                    </Typography>
                    <Typography
                      fontWeight="bold"
                      fontSize={55}
                      color="#323232"
                      //lineHeight={1.2}
                    >
                      2,500
                    </Typography>
                    <Typography
                      fontWeight="bold"
                      fontSize={20}
                      color="#323232"
                      lineHeight={"3rem"}
                    >
                      .00
                    </Typography>
                  </Stack>

                  {showWalletRechargeCard && (
                    <WithdrawPaymentCard onCancel={handleCancelClick} />
                  )}
                </Stack>
              </Box>

              <Box
                sx={{
                  padding: "2rem",
                  marginTop: "11rem",
                }}
              >
                {!showWalletRechargeCard && (
                  <Button
                    sx={{
                      backgroundColor: "#323232",
                      color: "#FFFFFF",
                      fontSize: "20px",
                      padding: "0.4rem 1.8rem",
                      borderRadius: "0.7rem",
                      textTransform: "none",
                    }}
                    onClick={handleButtonClick}
                  >
                    ₹ Withdraw
                  </Button>
                )}

                {/* <Button
                sx={{
                  backgroundColor: "#EB008B",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  padding: "0.4rem 1.8rem",
                  //width: "-webkit-fill-available",
                  borderRadius: "0.7rem",
                  textTransform: "none",
                }}
              >
                ₹ Topup Balance
              </Button> */}
              </Box>
            </Stack>
          </Box>

          <Box
            sx={{
              MaxWidth: "100%",
              backgroundColor: "#323232",
              margin: "1rem",
              borderRadius: "1rem",
            }}
          >
            <Box padding={"1rem"}>
              <Typography
                fontWeight="600"
                fontSize={"1rem"}
                color="#C5C5C5"
                lineHeight={1.2}
              >
                Payments History
              </Typography>
            </Box>

            <Box>
              <Stack direction={"column"}>
                <WithdrawHistoryCard />
                <WithdrawHistoryCard/>
                <WithdrawHistoryCard/>
                <WithdrawHistoryCard />
              </Stack>
            </Box>
          </Box>
        </Box>
      </Container>
    );
}


export default ExpertWallet;