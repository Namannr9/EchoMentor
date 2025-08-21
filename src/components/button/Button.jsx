import { Button as MyButton, styled } from '@mui/material'
import React from 'react'

const StyledButton = styled(MyButton)(({ theme, variant }) => ({
  background:
    variant == "primary"
      ? theme.palette.primary.light
      : theme.palette.primary.secondary,
  color:
    variant == "primary"
      ? theme.palette.text.secondary
      : theme.palette.text.dark,
  textTransform: "none",
  borderRadius: "2rem",
  width: "max-content",
  ":hover": {
    background:
      variant == "primary"
        ? theme.palette.primary.light
        : theme.palette.primary.secondary,
  },
  display: "flex",
  alignItems: "center",
  columnGap: ".3rem",
}));

const Button = ({children, variant="primary", fullwidth=false, style, onClick, disabled=false}) => {
  return (
    <StyledButton variant={variant} fullWidth={fullwidth} sx={style} onClick={onClick} disabled={disabled}>{children}</StyledButton>
  )
}

export default Button