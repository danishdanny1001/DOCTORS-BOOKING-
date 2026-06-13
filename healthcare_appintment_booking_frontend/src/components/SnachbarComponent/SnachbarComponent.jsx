import { useDispatch, useSelector } from "react-redux";
import { Alert, Snackbar } from "@mui/material";
import { hideSnackbar } from "../../redux/snachbar/snachbarSlice";

const SnackbarComponent = () => {
  const dispatch = useDispatch();
  const { message, open, severity } = useSelector((state) => state.snackbar);

  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={() => dispatch(hideSnackbar())}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert
        onClose={() => dispatch(hideSnackbar())}
        severity={severity}
        variant="filled"
        sx={{
          width: "100%",
          bgcolor: severity === "success" ? "primary.main" : undefined,
          color: severity === "success" ? "primary.contrastText" : undefined,
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default SnackbarComponent;
