import React from "react";
import { Snackbar, Alert } from "@mui/material";
import { AlertColor } from "@mui/material/Alert";
import { useToastStore } from "../../../zustand";

const Toast = () => {
  const { isOpen, message, severity, closeToast } = useToastStore();

  return (
    <Snackbar
      open={isOpen}
      autoHideDuration={3000}
      onClose={closeToast}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert
        onClose={closeToast}
        severity={severity as AlertColor}
        sx={{ width: "100%", justifyContent: "center", textAlign: "center" }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default Toast;
export { Toast };