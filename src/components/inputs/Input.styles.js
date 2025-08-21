import { styled } from "@mui/material";

export const InputContainer = styled("div")(({theme})=>({
    display: "flex",
    flexDirection: "column",
    rowGap: "0.4rem",
}));

export const Label = styled("label")(({theme})=>({
    fontSize: "1rem",
    fontWeight: 600,
    color: theme.palette.text.tertiary,
}))

export const StyledInput = styled("input")(({theme})=>({
    outline: "none",
    border: "none",
    background: "#FFF",
    padding: '.5rem',
    borderRadius: '.35rem',
    fontSize: "0.9rem",
    color: theme.palette.text.tertiary,
    border: '2px solid #ECECEC',
}))
