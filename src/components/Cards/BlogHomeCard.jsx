import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
  useMediaQuery,
  styled,
  CardMedia,
  CardActionArea,
} from "@mui/material";
import BlogImg from "../../assets/BlogImage.png";

const BlogHomeCard = () => {
  return (
    <Card sx={{ maxWidth: "416px", backgroundColor:'#FCFCFC', borderRadius:'20px' }}>
      <CardActionArea>
        <CardContent padding={'1rem'}>
          <CardMedia
            component="img"
            // height="140"
            image={BlogImg}
            alt="green iguana"
          />
        </CardContent>
        <CardContent sx={{padding:'1.5rem'}}>
          <Typography
            gutterBottom
            sx={{
              fontSize: "28px",
              fontWeight: "700",
              color: "#000000",
              lineHeight: "24px",
            }}
          >
            How can your Zodiac Sign help predict the future?{" "}
          </Typography>
          <Typography
            sx={{
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: "2",
              height: "3rem",
              fontSize: "20px",
              fontWeight: "500",
              color: "#000000",
              lineHeight: "22px",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus quam
            sed sequi laudantium quas incidunt, necessitatibus rem adipisci
            praesentium ipsum maxime consequuntur aperiam! Laborum, culpa quos
            minima, dolorum omnis placeat ipsum distinctio magnam eos repellat
            vel at? Placeat doloremque beatae deserunt necessitatibus autem
            possimus suscipit repellat earum vero hic natus et delectus,
            eligendi fugit, aut fugiat quo? Explicabo voluptates distinctio
            harum molestiae velit adipisci quos, perferendis amet culpa facere
            voluptatum, dolorum debitis architecto excepturi suscipit cum ut
            delectus at accusantium vero eaque, alias libero quisquam mollitia?
            Debitis reprehenderit illo quaerat sint velit aliquam voluptatibus
            maxime. Autem, deleniti! Eum, repellendus nobis.
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default BlogHomeCard;
