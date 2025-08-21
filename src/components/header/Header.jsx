import LoginIcon from "@mui/icons-material/Login";
import Person4Icon from "@mui/icons-material/Person4";
import { Stack, styled, useMediaQuery } from "@mui/material";
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { token, user } from "../../Api/apiConfigs";
import logo1 from "../../assets/degpeg1.png";
import logo2 from "../../assets/degpeg2.png";
import { roles } from "../../roles";
import Button from "../button/Button";
import HamburgerMenu from "./HamburgerMenu";
// import { user } from "../../Api/apiConfigs";

const Container = styled(Stack)(({ theme }) => ({
  maxWidth: "100%",
  height: "6rem",
  padding: ".5rem 3rem",
  background: "#FFE3F380",
  "& .links": {
    display: "flex",
  },
  [theme.breakpoints.down("sm")]: {
    "& .links": {
      display: "none",
    },
  },
  [theme.breakpoints.down("sm")]: {
    "& .logo": {
      width: "5rem",
    },
  },
}));

const StyledLink = styled(Link)(({ isactive }) => ({
  color: "#000",
  textDecoration: "none",
  fontWeight: Boolean(isactive) ? 600 : 400,
}));

const Header = () => {
  const isSmallScreen = useMediaQuery("(max-width:760px)");
  const menuItems = [
    { title: "Home", path: "/home", access: [] },
    { title: "About", path: "/about", access: [] },
    { title: "Features", path: "/features", access: [] },
    { title: "Contact", path: "/contact", access: [] },
  ];

  const loggedInUserMenuItems = [
    { title: "Find an Expert", path: "/expert-profile", access: [roles.user] },
    { title: "Payments", path: "/userWallet", access: [roles.user] },
    { title: "Profile", path: "/dashboard", access: [roles.expert] },
    { title: "Conversations", path: "/conversations", access: [roles.user, roles.expert] },
    { title: "Payments", path: "/expertWallet", access: [roles.expert] },
    { title: "Reviews", path: "/reviews", access: [roles.expert] },


  ];

  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("TOKEN");
    localStorage.removeItem("USER");
    window.location.reload();
    navigate("/");
  };


  return (
    <Container
      direction={"row"}
      justifyContent={"space-between"}
      alignItems={"center"}
    >
      <span
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img src={logo1} alt="Logo 1" className="logo" />
        <img src={logo2} alt="Logo 2" className="logo" />
      </span>
      {isSmallScreen ? (
        <HamburgerMenu
          menuItems={(token && token !== "" && loggedInUserMenuItems) || menuItems}
          token={token}
          location={location}
          navigate={navigate}
          handleLogout={handleLogout}
        />
      ) : (
        <Stack
          direction={"row"}
          alignItems={"center"}
          width={"30rem"}
          className="links"
          justifyContent={"space-between"}
        >
          {((token && token !== "" && loggedInUserMenuItems) || menuItems).map(
            (item) => {
              const active = item.path === location.pathname;
              const access = token && token !== "" ? item.access.includes(user?.type) : true;
              return (
                access && (
                  <StyledLink
                    key={item.title}
                    className="link"
                    to={item.path}
                    isactive={active.toString()}
                  >
                    {item.title}
                  </StyledLink>
                )
              );
            }
          )}
          {(!token || token === "" ? (
            <Stack direction={"row"} gap={1}>
              {location.pathname !== "/login" && (
                <Button variant="secondary" onClick={() => navigate("/login")}>
                  Login <LoginIcon fontSize="small" />
                </Button>
              )}
            </Stack>
          ) : (
            <Button variant="secondary" onClick={handleLogout}>
              Logout <Person4Icon fontSize="small" />
            </Button>
          ))}
        </Stack>
      )}
    </Container>
  );
};

export default Header;