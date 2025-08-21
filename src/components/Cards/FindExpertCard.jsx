import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
  useMediaQuery,
  styled,
} from "@mui/material";
import HomeExpert from "../../assets/homeExpertimage.svg";
import HomeSearch from "../../assets/HomeSearch.png";
import AstrologyImg from "../../assets/Astrology.svg";
import FinanceImg from "../../assets/Finance.svg";
import LegalImg from "../../assets/Legal.svg";
import FashionImg from "../../assets/Fashion.svg";
import ElectronicsImg from "../../assets/Electronics.svg";
import TechnologyImg from "../../assets/Technology1.svg";
import AutomobileImg from "../../assets/Automobile.svg";

const CategoryBox = styled(Box)(({ theme }) => ({
  display: "flex",
  width: "260px",
  height: "72px",
  backgroundColor: "#F7DFED",
  borderRadius: "20px",
  alignItems: "center",
  gap: "0.75rem",
}));
const CategoryImg = styled(Box)(({ theme }) => ({
  maxHeight: "42px",
  maxWidth: "42px",
  borderRadius: "8px",
  marginLeft: "15px",
}));

const CategoryText = styled(Typography)(({ theme }) => ({
  fontSize: "24px",
  fontWeight: "700",
  lineHeight: "32px",
  letterSpacing: "-0.02em",
}));
const FindAnExpert = () => {
  return (
    // <Box backgroundColor={"#FFEEF8"} padding={"2rem"}>
    <Stack
      direction={"row"}
      justifyContent={"center"}
      alignItems={"center"}
      gap={"15rem"}
      flexWrap={"wrap"}
      sx={{
        "@media (max-width:1203px)": {
          gap: "4rem",
        },
      }}
    >
      <Stack>
        <Typography
          sx={{
            fontSize: "72px",
            fontWeight: "700",
            lineHeight: "50px",
            letterSpacing: "-0.02em",
            textAlign: "left",
            "@media (max-width:600px)": {
              fontSize: "50px",
              textAlign: "center",
            },
          }}
        >
          Find An Expert
        </Typography>
        <Typography
          sx={{
            fontSize: "28px",
            fontWeight: "500",
            lineHeight: "50px",
            "@media (max-width:600px)": {
              fontSize: "20px",
              textAlign: "center",
            },
          }}
        >
          Select Your Category
        </Typography>
        <Stack
          position={"relative"}
          sx={{
            "@media (max-width:600px)": {
              alignItems: "center",
            },
          }}
        >
          <Box
            component="img"
            sx={{
              maxHeight: "233px",
              maxWidth: "233px",
              "@media (max-width:483px)": {
                height: "144px",
              },
            }}
            alt="SVG Logo"
            src={HomeExpert}
          ></Box>
          <Box
            component="img"
            sx={{
              maxHeight: "233px",
              maxWidth: "233px",
              position: "absolute",
              left: "44px",
              top: "74px",
              "@media (max-width:600px)": {
                left: "65px",
                top: "73px",
              },
              "@media (max-width:483px)": {
                height: "144px",
                left: '85px',
                top: '44px'
              },
            }}
            alt="SVG Logo"
            src={HomeSearch}
          ></Box>
        </Stack>
      </Stack>
      <Stack
        justifyContent={"center"}
        height={"400px"}
        gap={"1.5rem"}
        flexWrap={"wrap"}
        // width={"34rem"}
        sx={{
          "@media (max-width:600px)": {
            height: "fit-content",
            alignContent: "center",
          },
        }}
      >
        <CategoryBox>
          <CategoryImg
            component="img"
            src={AstrologyImg}
            alt="Astrology image"
          ></CategoryImg>
          <CategoryText>Astrology</CategoryText>
        </CategoryBox>
        <CategoryBox>
          <CategoryImg
            component="img"
            src={FinanceImg}
            alt="Finance image"
          ></CategoryImg>
          <CategoryText>Finance</CategoryText>
        </CategoryBox>
        <CategoryBox>
          <CategoryImg
            component="img"
            src={LegalImg}
            alt="Legal image"
          ></CategoryImg>
          <CategoryText>Legal</CategoryText>
        </CategoryBox>
        <CategoryBox>
          <CategoryImg
            component="img"
            src={FashionImg}
            alt="Fashion image"
          ></CategoryImg>
          <CategoryText>Fashion</CategoryText>
        </CategoryBox>
        <CategoryBox>
          <CategoryImg
            component="img"
            src={TechnologyImg}
            alt="Technology image"
            sx={{
              height: "2rem",
              padding: "5px",
              backgroundColor: "#434343",
              borderRadius: "50px",
            }}
          ></CategoryImg>
          <CategoryText>Technology</CategoryText>
        </CategoryBox>
        <CategoryBox>
          <CategoryImg
            component="img"
            src={AutomobileImg}
            alt="Automobile image"
            sx={{
              height: "2rem",
              padding: "5px",
              backgroundColor: "#702606",
              borderRadius: "50px",
            }}
          ></CategoryImg>
          <CategoryText>Automobile</CategoryText>
        </CategoryBox>
        <CategoryBox>
          <CategoryImg
            component="img"
            src={ElectronicsImg}
            alt="Electronics image"
            sx={{
              height: "2rem",
              padding: "5px",
              backgroundColor: "#74B40B",
              borderRadius: "50px",
            }}
          ></CategoryImg>
          <CategoryText>Electronics</CategoryText>
        </CategoryBox>
        <CategoryBox
          sx={{
            backgroundColor: "transparent",
            justifyContent: "center",
          }}
        >
          <Button
            sx={{
              fontSize: "20px",
              fontWeight: "700",
              color: "black",
              textDecoration: "underline",
              textTransform: "none",
            }}
          >
            View All
          </Button>
        </CategoryBox>
      </Stack>
    </Stack>
    // </Box>
  );
};

export default FindAnExpert;
