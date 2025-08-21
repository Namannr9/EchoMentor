import {
  Box,
  Stack,
  Typography,
  CardMedia,
  Card,
  CardContent,
  Button,
  useMediaQuery,
} from "@mui/material";
import reviewImage from "../../assets/review.jpg";
import starImage from "../../assets/star.png";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import expertImage from "../../assets/expertImage.png";
import { useNavigate } from "react-router-dom";


const ExpertCard = ({obj}) => {
  const match540 = useMediaQuery("(max-width: 540px)");

   const navigate = useNavigate();

   const handleClick = () => {
     navigate(`/expertDetail`, { state: { expert: obj } });
   };
  return (
    <Box margin={"0.8rem"} maxWidth={"100%"}>
      <Stack maxWidth={"100%"} minHeight={"120px"}>
        <Card
          sx={{
            backgroundColor: "#FFFFFF",
            borderRadius: "20px",
            maxWidth: match540 ? "20.625rem" : "23.438rem",
            minHeight: "9.813rem",
            boxShadow: "none",
            "@media (max-width:390px)": {
              minHeight: "11.5rem",
            },
          }}
        >
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            padding={"10px 10px 0px 10px"}
            height={"105px"}
          >
            <CardContent>
              <Stack justifyContent={"center"} width={"65px"}>
                <CardMedia
                  component="img"
                  alt="Profile Image"
                  sx={{
                    padding: "2px",
                    width: "65px",
                    display: "block",
                    height: "65px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    position: "relative",
                  }}
                  src={obj.profileUrl ? obj.profileUrl : expertImage}
                />
                <Typography
                  variant="h6"
                  fontWeight={"900"}
                  color={"#595959"}
                  align="center"
                  fontSize={"12px"}
                >
                  ₹20/min
                </Typography>
              </Stack>
            </CardContent>
            <CardContent>
              <Stack>
                <Typography
                  variant="h6"
                  fontWeight={"700"}
                  color={"#383838"}
                  fontSize={"18px"}
                  margin={"0px"}
                  textOverflow={"ellipsis"}
                >
                  {obj.name}
                </Typography>
                <Typography
                  variant="h6"
                  fontWeight={"900"}
                  color={"#595959"}
                  fontSize={"14px"}
                  textOverflow={"ellipsis"}
                >
                   {obj.category && obj.category.length > 0
                    ? obj.category.join(", ").length > 35
                      ? obj.category.join(", ").slice(0, 25) + "..."
                      : obj.category.join(", ")
                    : "Not Specified"}{" "}
                </Typography>
                <Typography
                  variant="h6"
                  fontWeight={"500"}
                  color={"#595959"}
                  fontSize={"12px"}
                >
                  Exp. {obj.experience ? obj.experience : 0} Years |{" "}
                  {obj.language && obj.language.length > 0
                    ? obj.language.join(", ")
                    : "Any language"}
                </Typography>
              </Stack>
            </CardContent>
            <CardContent
              sx={{
                backgroundColor: "#FFE7F5",
                width: "23px",
                height: "1px",
                borderRadius: "10px",
              }}
            >
              <Stack direction={"row"}>
                <CardMedia
                  component="img"
                  alt=""
                  sx={{
                    width: "15.11px",
                    display: "block",
                    height: "14.37px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    position: "relative",
                    top: "-4px",
                    left: "-13px",
                  }}
                  src={starImage}
                />
                <Typography
                  variant="h6"
                  fontWeight={"700"}
                  fontSize={"18px"}
                  color={"#383838"}
                  position={"relative"}
                  top={"-14px"}
                  left={"-14px"}
                >
                  4.1
                </Typography>
              </Stack>
            </CardContent>
          </Stack>
          <Stack direction={"row"} justifyContent={"flex-end"}>
            <Button
              sx={{
                color: "#EB008B",
                border: "hidden",
                height: "40px",
                alignItems: "flex-end",
                "&:hover": {
                  backgroundColor: "white",
                },
                "@media (max-width:390px)": {
                  marginTop: "36px",
                },
              }}
            >
              <Typography
                variant="h6"
                fontWeight={"700"}
                color={"#EB008B"}
                paddingLeft={"5px"}
                textTransform={"none"}
                fontSize={"20px"}
                onClick={handleClick}
              >
                View Profile
              </Typography>
              <NavigateNextIcon />
            </Button>
          </Stack>
        </Card>
      </Stack>
    </Box>
  );
};

export default ExpertCard;