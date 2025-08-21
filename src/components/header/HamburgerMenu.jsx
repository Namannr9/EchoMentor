import LoginIcon from "@mui/icons-material/Login";
import MenuIcon from "@mui/icons-material/Menu";
import Person4Icon from "@mui/icons-material/Person4";
import {
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  styled,
} from "@mui/material";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../button/Button";
import { user } from "../../Api/apiConfigs";

const StyledLink = styled(Link)(({ theme }) => ({
  textDecoration: "none",
  color: "#000",
  "&:hover": {
    fontWeight: "bold",
  },
}));

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  "& .MuiDrawer-paper": {
    width: "200px",
    background: "#ffe3f3e8",
  },
}));

const HamburgerMenu = ({
  menuItems,
  loggedInUserMenuItems,
  token,
  location,
  navigate,
  handleLogout,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setIsOpen(open);
  };

  const renderMenuItems = () => {
    return menuItems.map((item) => {
      const access = token !== "" ? item.access.includes(user?.type) : true;
      return (
        access && (
          <ListItem button key={item.title}>
            <ListItemText>
              <StyledLink to={item.path}>{item.title}</StyledLink>
            </ListItemText>
          </ListItem>
        )
      );
    });
  };

  const list = () => (
    <div
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
      style={{ padding: "1rem" }}
    >
      <List>
        {renderMenuItems()}
        {(Object.keys(token).length === 0 && (
          <ListItem>
            <Stack>
              <Button
                variant="contained"
                fullWidth
                onClick={() => navigate("/login")}
                style={{ marginBottom: "0.5rem" }}
              >
                Login <LoginIcon fontSize="small" />
              </Button>
            </Stack>
          </ListItem>
        )) || (
          <ListItem>
            <Button variant="contained" fullWidth onClick={handleLogout}>
              Logout <Person4Icon fontSize="small" />
            </Button>
          </ListItem>
        )}
      </List>
    </div>
  );

  return (
    <>
      <IconButton
        edge="start"
        color="inherit"
        aria-label="menu"
        onClick={toggleDrawer(true)}
      >
        <MenuIcon />
      </IconButton>
      <StyledDrawer anchor="left" open={isOpen} onClose={toggleDrawer(false)}>
        {list()}
      </StyledDrawer>
    </>
  );
};

export default HamburgerMenu;
