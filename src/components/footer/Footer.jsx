import { Box, Stack, styled } from "@mui/material";
import logo1 from "../../assets/degpeg1Ft.png";
import logo2 from "../../assets/degpeg2Ft.png";
import facebook from "../../assets/facebook.png";
import instagram from "../../assets/instagram.png";
import linkedin from "../../assets/linkedin.png";
import youtube from "../../assets/youtube.png";
import xTwitter from "../../assets/x.png";
import React from "react";
import { Link } from "react-router-dom";

const Container = styled(Box)(({ theme }) => ({
  background: theme.palette.background.default,
  maxWidth: "100%",
  minHeight: "18rem",
  padding: "2rem 5rem",
  "& .link": {
    color: "#FFF",
    textDecoration: "none",
    fontWeight: 500,
  },
  "& .link:focus": {
    fontWeight: 600,
  },
  [theme.breakpoints.down("sm")]: {
    "& .foot-stack": {
      flexDirection: 'column',
    },
    "& .links-stack": {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center', 
    },
  }
}));

const Footer = () => {
  return (
    <Container>
      <Stack direction={"row"} justifyContent={"space-between"} alignItems={"center"} gap={4} className="foot-stack">
        <Stack
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          spacing={1}
          maxWidth={200}
        >
          <img src={logo1} width={120} />
          <img src={logo2} width={130} />
          <Stack direction={"row"} spacing={2}>
            <Link>
              <img src={facebook} width={20} />
            </Link>
            <Link>
              <img src={instagram} width={20} />
            </Link>
            <Link>
              <img src={linkedin} width={20} />
            </Link>
            <Link>
              <img src={youtube} width={20} />
            </Link>
            <Link>
              <img src={xTwitter} width={20} />
            </Link>
          </Stack>
        </Stack>

        <Stack direction={"column"} gap={4} className="links-stack">
            <Link className="link">Careers</Link>
            <Link className="link">Terms & Conditions</Link>
            <Link className="link">Privacy Policy</Link>
        </Stack>
      </Stack>
    </Container>
  );
};

export default Footer;
