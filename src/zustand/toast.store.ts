import { create } from "zustand";
import { AlertColor } from "@mui/material/Alert";

interface ToastState {
  isOpen: boolean;
  message: string;
  severity: AlertColor;
  showToast: (message: string, severity?: AlertColor) => void;
  closeToast: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  isOpen: false,
  message: "",
  severity: "info",
  showToast: (message, severity = "info") => {
    set({ isOpen: true, message, severity });
  },
  closeToast: () => set({ isOpen: false }),
}));