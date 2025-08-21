import { createTheme } from "@mui/material";

const lightText = {
  primary: "#EB008B",
  secondary: "#FFFFFF",
  tertiary: "#565656",
  dark:"#000000",
  disabled: "",
};

const theme = createTheme({
  typography: {
    fontFamily: "Darker Grotesque",
  },
  palette: {
    mode: "light",
    text: lightText,
    primary: {
      light: "#EB008B",
      main: "#0d6efd",
      dark: "#383838",
      secondary: "#ffbce29e",
    },
    background: {
      paper: "#FFFFFF",
      primary: "#EB008B",
      default: "#383838",
    },
  },
  components: {},
});

export default theme;
