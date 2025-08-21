import { Button, styled } from '@mui/material'
export const ChatCallButton = styled(Button)(({ theme, isactive }) => ({
    backgroundColor: isactive ? "#000000" : "#FFFFFF",
    color: isactive ? "#FFFFFF" : "#000000",
    fontWeight: "700",
    fontSize: "24px",
    width: "204px",
    height: '49px',
    borderRadius: "12px",
    textTransform: 'none',
    '&:hover': {
        backgroundColor: isactive ? "#000000" : "#4a4a4a", 
        color: isactive ? "#FFFFFF" : "#E0E0E0",            
      },
      "@media (max-width:1100px)": {
                    fontSize:"18px"
                  },
  }));
  