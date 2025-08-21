import { CircularProgress } from "@mui/material";
import Button from "./Button";

export default function LoadingButton({ children, isLoading, onClick }) {
  return (
    <Button
      variant="primry"
      style={{ fontSize: 18, fontWeight: 600, Padding: 2 }}
      onClick={onClick}
      disabled={isLoading}
    >
      <>
        {isLoading && <CircularProgress color="secondary" size={16} />}
        {children}
      </>
    </Button>
  );
}
