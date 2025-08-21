import * as React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import loaderGif from "../../assets/loader.gif"

const Loader = () => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100vw",
        height: "70vh",
      }}
    >
      {//<CircularProgress color="secondary"/>
}
<img src={loaderGif} alt="Loading..." style={{
  width:"6rem",
  height:"6rem"
}}/>
    </Box>
  );
};
export default Loader;
