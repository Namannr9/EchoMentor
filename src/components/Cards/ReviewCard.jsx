import {
  Box,
  Stack,
  Button,
  Typography,
  Card,
  CardContent,
} from "@mui/material";
import Rating from "@mui/material/Rating";

const ReviewCard=()=>{
    return (
      <Box
        sx={{
          maxWidth: "260px",
          minHeight: "115px",
          backgroundColor: "#F8F8F8",
          borderRadius:'10px',
          padding:'1.5rem'
        }}
      >
        <Stack direction={"row"} justifyContent={'space-between'}>
          <Typography
            fontWeight="700"
            fontSize="18px"
            color="#373737"
            lineHeight={"24.41px"}
          >
            Karan Khurana
          </Typography>
          
            <Rating name="read-only" value={3} readOnly />
          
        </Stack>
        <Box marginTop={'1rem'}>
          <Typography
            fontWeight="500"
            fontSize="14px"
            color="#373737"
            lineHeight={"16px"}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam
          </Typography>
        </Box>
      </Box>
    );
};

export default ReviewCard;