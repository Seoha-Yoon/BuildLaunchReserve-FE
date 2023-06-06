import { FC } from "react";
import { DialogContent as MuiDialogContent } from "@mui/material";
import { DialogContentProps } from "./DialogContent.type";

export const DialogContent: FC<DialogContentProps> = ({
  children,
  ...rest
}) => <MuiDialogContent {...rest}>{children}</MuiDialogContent>;

export default DialogContent;
